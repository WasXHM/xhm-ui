import React, { Component } from 'react';
import PropTypes from 'prop-types';
// import { makeRandomID } from './../../utils';
import CheckboxGenerator from './../form/checkbox/Generator';

const propTypes = {
    dataSource: PropTypes.arrayOf(PropTypes.object),
    columns: PropTypes.arrayOf(PropTypes.object),
    rowSelection: PropTypes.arrayOf(PropTypes.object)
};

class Table extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.dataSource = props.dataSource;
        this.state.columns = props.columns;
        this.state.rowSelection = this.props.rowSelection || {};

        this.calculateCellWidth();
        this.initSelection();
    }

    initState() {
        // this.state = {};
        // this.state.dataSource = props.dataSource;
        // this.state.columns = props.columns;
        // this.state.rowSelection = this.props.rowSelection || {};
        //
        // this.calculateCellWidth();
        // this.initSelection();
    }

    selectionIsEnable() {
        let type = this.state.rowSelection.type;
        return type === 'checkbox' || type === 'radiobox';
    }

    calculateCellWidth() {
        let columns = this.props.columns;

        let setedWidth = 0,
            notSetCount = 0;
        for (let i = 0; i < columns.length; i++) {
            if (columns[i].percentWidth) {
                setedWidth = setedWidth + parseInt(columns[i].percentWidth);
            } else {
                notSetCount = notSetCount + 1;
            }
        }

        if (setedWidth > 100) {
            for (let j = 0; j < columns.length; j++) {
                columns[j].percentWidth &&
                    (columns[j].percentWidth = (columns[j].percentWidth / setedWidth) * 100);
            }
        }

        if (notSetCount > 0) {
            let resetWidth = Math.max(0, 100 - setedWidth);
            for (let k = 0; k < columns.length; k++) {
                !columns[k].percentWidth && (columns[k].percentWidth = resetWidth / notSetCount);
            }
        }

        return columns;
    }

    // **** 获取行元素选择唯一值标识 ****
    // 优先级由高往低依次为： getValue方法， data.id字段， data.value字段， data
    getSelectionDataValue(data) {
        let selection = this.state.rowSelection || {};
        let getValue = selection.getValue;
        let value = null;
        if (getValue && typeof getValue === 'function') {
            value = getValue(data);
            // } else if (column && column.key && data && typeof data === 'object') {
            //     value = data[column.key];
        } else if (data && typeof data === 'object' && data.id !== null && data.id !== undefined) {
            value = data.id;
        } else if (
            data &&
            typeof data === 'object' &&
            data.value !== null &&
            data.value !== undefined
        ) {
            value = data.value;
        } else {
            value = data;
        }
        return value;
    }

    initSelection() {
        this.initSelectionData();
        this.initSelectionComponents();
    }

    initSelectionData() {
        if (!this.selectionIsEnable()) {
            return null;
        }

        let dataSource = this.state.dataSource;

        let selectionDataSource = dataSource.map(data => ({
            value: this.getSelectionDataValue(data),
            data: data
        }));

        this.selectionDataSource = selectionDataSource;
    }

    initSelectionComponents() {
        let rowSelection = this.props.rowSelection || {};
        if (rowSelection.type === 'checkbox') {
            // this.selectionCps = {}
            const { AllCheckbox, Checkbox } = CheckboxGenerator(this.selectionDataSource);
            this.selectionComponents = { All: AllCheckbox, Selection: Checkbox };
        }
    }

    renderCell(data, column, dataSource) {
        if (column.render && typeof column.render === 'function') {
            return column.render(data, dataSource);
        }
        if (column.data && typeof column.data === 'function') {
            return <span>{column.data(data, dataSource)}</span>;
        }
        if (column.key) {
            return <span>{data[column.key]}</span>;
        }
    }

    renderCellKey(data, column, idx) {
        let key = column.key || 'K_' + idx;
        return key;
    }

    render() {
        let columns = this.state.columns;
        let dataSource = this.state.dataSource;

        let SelectionAllComponent = this.selectionComponents && this.selectionComponents.All;
        let SelectionComponent = this.selectionComponents && this.selectionComponents.Selection;

        return (
            <div className="xhm-table">
                <div className="xhm-table-header-container">
                    <div className="xhm-table-row xhm-table-header-row">
                        {columns.map((column, idx) => (
                            <div
                                className="xhm-table-cell xhm-table-header"
                                key={this.renderCellKey(null, column, idx)}
                                style={Object.assign({}, column.cellStyle, {
                                    width: column.percentWidth ? column.percentWidth + '%' : 'unset'
                                })}
                            >
                                {idx === 0 && SelectionAllComponent && (
                                    <SelectionAllComponent></SelectionAllComponent>
                                )}
                                {column.name || column.title}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="xhm-table-body">
                    {dataSource.map((data, rowIdx) => (
                        <div key={rowIdx} className="xhm-table-row">
                            {columns.map((column, idx) => (
                                <div
                                    className="xhm-table-cell"
                                    key={this.renderCellKey(data, column, idx)}
                                    style={Object.assign({}, column.cellStyle, {
                                        width: column.percentWidth
                                            ? column.percentWidth + '%'
                                            : 'unset'
                                    })}
                                >
                                    {idx === 0 && SelectionComponent && (
                                        <SelectionComponent
                                            value={this.selectionDataSource[idx].value}
                                        ></SelectionComponent>
                                    )}
                                    {this.renderCell(data, column, dataSource)}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

Table.propTypes = propTypes;

export default Table;

// (()=>{while(item.fileStatus != 10) return})();
//
// 等价于：
//
// function lzf () {
//     while(item.fileStatus != 10) {
//         return
//     }
// }
// lzf();
