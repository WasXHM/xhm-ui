import React from 'react';

import Table from './filter';

import CheckboxGenerator from './../form/checkbox/Generator';

import {
    objectContentEqual, objectDeepContentEqual, classes, easyDeepClone as cloneDeep,
    translate, bindTranslateLangChange, unBindTranslateLangChange
} from './../../utils';

class SelectionTable extends Table {
    constructor(props) {
        super(props);

        this.state.dataSource = this.props.dataSource;
        this.state.rowSelection = this.props.rowSelection;
        this.initState();
        this._selectChanged_ = this._selectChanged_.bind(this);
        this.needRefresh = false;
        this.dataSourceChanged = false;
    }

    initState() {
        this.initSelection(this.state.dataSource, this.state.rowSelection);
    }

    // UNSAFE_componentWillReceiveProps (newProps) {
    //
    // }

    refreshState (newProps) {
        let newState = Table.prototype.refreshState.call(this, newProps);
        let needRefresh = !!newState;

        // newState = newState || {};
        this.dataSourceChanged = !!(newState && newState.dataSource);
        if (!objectDeepContentEqual(this.props.rowSelection, newProps.rowSelection)) {
            this.rowSelectionChanged = (newProps.rowSelection !== this.state.rowSelection) || (newProps.rowSelection.value !== this.state.rowSelection.value);
            if (this.rowSelectionChanged) {
                newState = newState || {};
                newState['rowSelection'] = newProps.rowSelection;
            }
        }

        return newState;
    }

    selectionIsEnable() {
        return !!this.state.rowSelection;
    }

    initSelection(dataSource, rowSelection) {
        if (!this.selectionIsEnable()) {
            return;
        }

        let selection = rowSelection;

        if (typeof selection !== 'object') {
            selection = {};
        }

        this.state.rowSelection = selection;

        let type = this.state.rowSelection.type;
        this.state.rowSelection.type = type !== 'radiobox' ? 'checkbox' : type;

        this.initSelectionData(dataSource);
        this.initSelectionComponents();

        this.needRefresh = false;
    }

    initSelectionData(dataSource) {
        if (!this.selectionIsEnable()) {
            return;
        }

        dataSource = dataSource || this.state.dataSource;

        this.selectionDataSource = dataSource.map(data => ({
            value: this.getSelectionDataValue(data),
            data: data
        }));
    }

    // **** 获取行元素选择唯一值标识 ****
    // 优先级由高往低依次为： selection.data方法， selection.dataIndex字段， selection.key字段， data
    getSelectionDataValue(data) {
        let selection = this.state.rowSelection || {};
        let selectionData = selection.data;
        let value = null;
        if (selectionData && typeof selectionData === 'function') {
            value = selectionData(data);
            // } else if (column && column.key && data && typeof data == 'object') {
            //     value = data[column.key];
            // } else if (data && typeof data == 'object' && data.id !== null && data.id !== undefined) {
            //     value = data.id;
            // } else if (data && typeof data == 'object' && data.value !== null && data.value !== undefined) {
            //     value = data.value;
        } else if (selection.dataIndex || selection.key) {
            value = data[selection.dataIndex || selection.key];
        } else {
            value = data;
        }
        return value;
    }

    initSelectionComponents() {
        if (!this.selectionIsEnable()) {
            return;
        }

        let selection = this.state.rowSelection;

        if (selection.type === 'checkbox') {
            const { AllCheckbox, Checkbox, observer } = CheckboxGenerator(this.selectionDataSource, selection.value);
            this.AllSelection = AllCheckbox;
            this.Selection = Checkbox;
            this.selectionObserver = observer;
        }
    }

    /** RENDER METHODS **/

    render () {
        if (this.dataSourceChanged) {
            this.initSelection(this.state.dataSource, this.state.rowSelection);
        } else if (this.rowSelectionChanged) {
            this.selectionObserver.setValue(this.state.rowSelection.value);
        }
        this.dataSourceChanged = false;
        this.rowSelectionChanged = false;

        return Table.prototype.render.call(this);
    }

    renderHeaderCell(column, idx) {
        // return column.name || column.title;
        let coreCell = Table.prototype.renderHeaderCell.call(this, column);
        let selection = this.state.rowSelection;

        let AllSelection = this.AllSelection;
        if (idx === 0 && AllSelection && (selection.bulk !== false)) {
            return <AllSelection onChange={this._selectChanged_}>{coreCell}</AllSelection>;
        }
        return coreCell;
    }

    renderCell(data, column, dataSource, cellIndex, rowIndex) {
        let coreCell = Table.prototype.renderCell.call(
            this,
            data,
            column,
            dataSource,
            cellIndex,
            rowIndex
        );

        let Selection = this.Selection;
        // debugger;
        if (cellIndex === 0 && Selection) {
            return (
                <Selection value={this.getSelectionDataValue(data)} onChange={this._selectChanged_} disabled={data.checkAble === false}>
                    {coreCell}
                </Selection>
            );
        }
        return coreCell;
    }

    /** END RENDER METHODS **/

    _selectChanged_() {
        let selectionStatus =
            this.selectionObserver &&
            this.selectionObserver.getStatus &&
            this.selectionObserver.getStatus();

        this.state.rowSelection.value = selectionStatus && selectionStatus.selectedData;

        let onChange = this.state.rowSelection && this.state.rowSelection.onChange;
        onChange &&
            typeof onChange === 'function' &&
            onChange(selectionStatus && selectionStatus.selectedData);
    }
}

export default SelectionTable;
