import React, { Component } from 'react';
import PropTypes from 'prop-types';
// import { makeRandomID } from './../../utils';

import Checkbox from './../form/checkbox/checkbox';
// import CheckboxGroup from './../form/checkbox/checkbox-group';
// import Radiobox, { RadioboxGroup } from './../form/radiobox';
import Pagination from './../pagination';

const propTypes = {
    dataSource: PropTypes.arrayOf(PropTypes.object),
    columns: PropTypes.arrayOf(PropTypes.object),
    rowSelection: PropTypes.arrayOf(PropTypes.object)
};

class Table extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.dataSource = this.dateSourceMaker();
        this.state.columns = this.columnsMaker();
        this.state.rowSelection = this.rowSelectionMaker();

        this.__checkboxAllToggle__ = this.__checkboxAllToggle__.bind(this);
        this.__checkChanged__ = this.__checkChanged__.bind(this);
    }

    dateSourceMaker() {
        let dataSource = this.props.dataSource || [];

        return dataSource;
    }

    columnsMaker() {
        let columns = this.props.columns || [];

        columns = this.calculateCellWidth(columns);

        return columns;
    }

    rowSelectionMaker() {
        let rowSelection = this.props.rowSelection || {};

        return rowSelection;
    }

    calculateCellWidth(columns) {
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
            for (let i = 0; i < columns.length; i++) {
                columns[i].percentWidth &&
                    (columns[i].percentWidth = (columns[i].percentWidth / setedWidth) * 100);
            }
        }

        if (notSetCount > 0) {
            let resetWidth = Math.max(0, 100 - setedWidth);
            for (let i = 0; i < columns.length; i++) {
                !columns[i].percentWidth && (columns[i].percentWidth = resetWidth / notSetCount);
            }
        }

        return columns;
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

    // **** 获取行元素选择唯一值标识 ****
    // 优先级由高往低依次为： getValue方法， data.id字段， data.value字段， data
    getSelectionDataValue(data) {
        let selection = this.state.rowSelection || {};
        let selectionData = selection.data;
        let value = null;
        if (selectionData && typeof selectionData === 'function') {
            value = selectionData(data);
            // } else if (column && column.key && data && typeof data === 'object') {
            //     value = data[column.key];
            // } else if (data && typeof data === 'object' && data.id !== null && data.id !== undefined) {
            //     value = data.id;
            // } else if (data && typeof data === 'object' && data.value !== null && data.value !== undefined) {
            //     value = data.value;
        } else if (selection.dataIndex || selection.key) {
            value = data[selection.dataIndex || selection.key];
        } else {
            value = data;
        }
        return value;
    }

    renderRowSelection(data, column, dataSource) {
        let selection = this.state.rowSelection || {};
        let type = selection.type;
        let onChange = selection.onChange;

        if (!type) {
            return null;
        }

        let value = this.getSelectionDataValue(data, column, dataSource);

        if (type === 'checkbox') {
            return <Checkbox value={value} onChange={onChange}></Checkbox>;
        }
        return null;
    }

    __checkboxAllToggle__(data) {
        console.log(data);

        let groupAllSelected = !!data;
        this.setState({ groupAllSelected: groupAllSelected });
    }

    __checkChanged__(value) {
        console.log(value);

        // debugger
        let allSelected;
        if (value.length < 4) {
            allSelected = false;
            this.setState({ allSelected: allSelected });
        } else {
            allSelected = false;
            this.setState({ allSelected: allSelected });
        }
    }

    renderHeaderRowSelection() {
        let selection = this.state.rowSelection || {};
        let type = selection.type;
        if (!type) {
            return null;
        }

        if (type === 'checkbox') {
            return (
                <Checkbox
                    onChange={this.__checkboxAllToggle__}
                    selected={this.state.allSelected}
                ></Checkbox>
            );
        }
        return null;
    }

    renderTableBody() {
        let columns = this.state.columns;
        let dataSource = this.state.dataSource;

        return (
            <div className="xhm-table-body">
                {!!dataSource.length && dataSource.map((data, rowIdx) => (
                    <div key={rowIdx} className="xhm-table-row">
                        {columns.map((column, idx) => (
                            <div
                                className="xhm-table-cell"
                                key={this.renderCellKey(data, column, idx)}
                                style={Object.assign({}, column.cellStyle, {
                                    width: column.percentWidth ? column.percentWidth + '%' : 'unset'
                                })}
                            >
                                {idx === 0 && this.renderRowSelection(data, column, dataSource)}
                                {this.renderCell(data, column, dataSource)}
                            </div>
                        ))}
                    </div>
                ))}
              {/*{*/}
                {/*!dataSource.length && <div className="xhm-tabel-empty">*/}
                  {/*暂无数据*/}
                {/*</div>*/}
              {/*}*/}
            </div>
        );
    }

    renderPagination() {
        // let pagination = this.props.pagination;
        // if (!pagination) { return null; }

        return <Pagination />;
    }

    render() {
        let columns = this.state.columns;
        let dataSource = this.state.dataSource;

        // let { header,  } = this.renderSelection();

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
                                {idx === 0 &&
                                    this.renderHeaderRowSelection(null, column, dataSource)}
                                {column.name || column.title}
                            </div>
                        ))}
                    </div>
                </div>
                {this.renderTableBody()}
                {this.renderPagination()}
            </div>
        );
    }
}

Table.propTypes = propTypes;

export default Table;
