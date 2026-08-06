import React, { Component, Fragment } from 'react';
import PropTypes from 'prop-types';
import LoadingDimmer from './../loadingDimmer';
import Pagination from './../pagination';
import Empty from './../empty';
// import Utils from './../../utils';
// import AnyMap from './../../core/anyMap';
import { classes, translate, makeRandomID } from './../../utils';
// const { classes, translate, makeRandomID } = Utils;

import ColumnSizeManager from './columnSizeManager';

const propTypes = {
    dataSource: PropTypes.arrayOf(PropTypes.object),
    columns: PropTypes.arrayOf(PropTypes.object),
    rowSelection: PropTypes.object,
    loading: PropTypes.bool,
    pagination: PropTypes.object,
    expandRow: PropTypes.object,
    style: PropTypes.object,
    id: PropTypes.string,
    size: PropTypes.string,
    className: PropTypes.string,
    rowClassName: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
    rowStyle: PropTypes.oneOfType([PropTypes.object, PropTypes.func])
};

class Table extends Component {
    constructor(props) {
        super(props);
        this.domId = props.id || makeRandomID('CC_Table');
        this.CSManager = new ColumnSizeManager(this.domId, props.columns);

        window['TableCSManager'] = this.CSManager;

        this.state = {
            loading: !!props.loading,
            dataSource: props.dataSource,
            pagination: props.pagination,
            size: props.size,
            expandedRowIdxList:
                props.expandRow && props.expandRow.initExpandedIndexes
                    ? props.expandRow.initExpandedIndexes
                    : [],
            columnSizeMap: this.CSManager.getSizeMap()
        };

        this.adjustAfterRender = this.adjustAfterRender.bind(this);
        this.CSManager.bindEvent('adjust', this.adjustAfterRender);

        this.triggerBodyContainerScroll = this.triggerBodyContainerScroll.bind(this);
        this.windowResizeCallback = this.windowResizeCallback.bind(this);
    }

    /** RENDER METHODS **/

    renderHeaderCell(column) {
        return column.name || column.title;
    }

    renderOperations() { }

    renderCell(data, column, dataSource, cellIndex, rowIndex) {
        if (column.render && typeof column.render === 'function') {
            return column.render(data, rowIndex, cellIndex, dataSource);
        }
        if (column.data && typeof column.data === 'function') {
            return <span>{column.data(data, dataSource)}</span>;
        }
        if (column.computed && typeof column.computed === 'function') {
            return <span>{column.computed(data, dataSource)}</span>;
        }
        if (newProps.columns !== this.props.columns) {
            needRefresh = true;
        }
        if (column.key || column.dataKey || column.dataIndex) {
            return <span>{data[column.key || column.dataKey || column.dataIndex]}</span>;
        }
    }

    renderCellKey(data, column, idx) {
        let key = column.key || 'K_' + idx;
        return key;
    }

    renderPagination() {
        let pagination = this.props.pagination;
        if (!pagination) {
            return null;
        }

        return (
            <div className="xhm-table-pagination-wrapper">
                <Pagination {...pagination} />
            </div>
        );
    }

    /** END RENDER METHODS **/

    refreshState(newProps) {
        let needRefresh = false; let newState = {};
        if (!!newProps.loading !== this.state.loading) {
            // this.setState({ loading: !!newProps.loading });
            newState['loading'] = !!newProps.loading;
            needRefresh = true;
        }
        if (newProps.dataSource !== this.props.dataSource) {
            newState['dataSource'] = newProps.dataSource;
            needRefresh = true;
        }
        if (newProps.size !== this.state.size) {
            newState['size'] = newProps.size;
        }

        return needRefresh ? newState : null;
    }

    UNSAFE_componentWillReceiveProps(newProps, newState) {
        if (newProps) {
            let newState = this.refreshState(newProps);

            if (newState) {
                this.CSManager.update(newProps.columns);
                const columnSizeMap = this.CSManager.getSizeMap();
                this.setState(Object.assign({}, newState, { columnSizeMap }), () => {
                    this.updateColumnsSize();
                });
            }
        }
    }

    renderCellOperators(data, rowIdx, columnIdx) {
        if (columnIdx === 0) {
            if (this.props.expandRow) {
                let expanded = this.state.expandedRowIdxList.indexOf(rowIdx) > -1;

                let enabled = true;
                if (this.props.expandRow.enable && typeof this.props.expandRow.enable === 'function') {
                    enabled = this.props.expandRow.enable(data, rowIdx);
                }

                if (enabled === false) { return null; }

                return expanded ? (
                    <span
                        className="iconfont cuicon-expand"
                        onClick={() => { this.rowExpandToggle(rowIdx, false); }}
                        style={{ verticalAlign: 'middle', marginRight: '4px' }}
                    />
                ) : (
                    <span
                        className="iconfont cuicon-next"
                        onClick={() => { this.rowExpandToggle(rowIdx, true); }}
                        style={{ verticalAlign: 'middle', marginRight: '4px' }}
                    />
                );
            }
        }
    }

    rowExpandToggle(rowIdx, toggle) {
        let expandedRowIdxList = this.state.expandedRowIdxList;
        if (toggle) {
            expandedRowIdxList.avoidRepeatedPush(rowIdx);
        } else {
            expandedRowIdxList.remove(rowIdx);
        }

        this.setState({ expandedRowIdxList });
    }

    renderExpandRow(data, rowIdx) {
        let expanded = this.state.expandedRowIdxList.indexOf(rowIdx) > -1;

        if (expanded) {
            let expandRow = this.props.expandRow || {};
            let expandRowEle = null;
            if (expandRow.render && typeof expandRow.render === 'function') {
                expandRowEle = expandRow.render(data, rowIdx);
            }
            if (expandRow.data && typeof expandRow.data === 'function') {
                expandRowEle = <span>{expandRow.data(data, rowIdx)}</span>;
            }
            if (expandRow.dataIndex || expandRow.key) {
                expandRowEle = <span>{data[expandRow.dataIndex || expandRow.key]}</span>;
            }

            return expandRowEle ? (
                <div className="xhm-table-row xhm-table-expand-row">
                    <span className="xhm-table-cell">{expandRowEle}</span>
                </div>
            ) : null;
        }

        return null;
    }

    getColumnWidth (column, columnSizeMap) {
        return this.CSManager.getSize(column);
    }

    getColumnStyle (column, rowIdx) {
        let width = this.CSManager.getSize(column);
        let columnStyle = {
            width: width, 
        };

        let { left, right } = this.CSManager.getFixedPos(column);
        if (left) {
            columnStyle.left = left;
            // columnStyle.borderRightWidth = '1px';
        } else if (right) {
            columnStyle.right = right;
            // columnStyle.borderLeftWidth = '1px';
        }

        // let rowHeight = this.CSManager.getRowHeight(rowIdx);
        // rowHeight && (columnStyle.height = rowHeight + 'px');

        return Object.assign({}, columnStyle);
    }

    getCellFixSide (column) {
        let { left, right } = this.CSManager.getFixedPos(column);

        let side = '';
        if (left !== undefined && left !== null) {
            side = 'fix_at_left';
            if (this.state.isScrollLeaveLeft) {
                side += ' is_scroll_leave_left';
            }
        }
        if (right !== undefined && right !== null) {
            side = 'fix_at_right';
            if (this.state.isScrollLeaveRight) {
                side += ' is_scroll_leave_right';
            }
        }

        // left !== undefined && left !== null && (side = 'fix_at_left');
        // right !== undefined && right !== null && (side = 'fix_at_right');

        return side;
    }

    getRowHeight (rowIdx) {
        let height = this.CSManager.getRowHeight(rowIdx);
        if (height > 0) {
            height = height - 2;
        }
        return height + 'px';
    }

    getRowBackageGroundColor (rowIdx) {
        if (rowIdx === 'Header') {
            if (this.tableHeaderContainer) {
                let headerRow = this.tableHeaderContainer.getElementsByClassName('J_table_data_row')[0];
                let backgroundColor = window.getComputedStyle(headerRow).backgroundColor;
                if (backgroundColor !== 'rgba(0, 0, 0, 0)') {
                    return backgroundColor;
                }
            }
        }
        if (this.tableBodyContainer) {
            let cellRow = this.tableBodyContainer.getElementsByClassName('J_table_data_row')[0];
            if (cellRow) {
                let backgroundColor = window.getComputedStyle(cellRow).backgroundColor;
                if (backgroundColor !== 'rgba(0, 0, 0, 0)') {
                    return backgroundColor;
                }
            }
        }
    }

    renderRowClassName (data, rowIdx) {
        let rowClassName = 'xhm-table-row xhm-table-body-row J_table_data_row' + ' CCTableRow_' + rowIdx;
        if (this.props.rowClassName) {
            let customRowClassName = '';
            if (typeof this.props.rowClassName === 'string') {
                customRowClassName = this.props.rowClassName;
            } else if (typeof this.props.rowClassName === 'function') {
                customRowClassName = this.props.rowClassName.call(this, data, rowIdx);
            }
            rowClassName = classes({ [rowClassName]: true, [customRowClassName]: !!customRowClassName });
        }

        return rowClassName;
    }

    renderRowStyle (data, rowIdx) {
        let rowStyle = {};
        if (this.props.rowStyle) {
            let customRowStyle = {};
            if (typeof this.props.rowStyle === 'object') {
                customRowStyle = this.props.rowStyle;
            } else if (typeof this.props.rowStyle === 'function') {
                customRowStyle = this.props.rowStyle.call(this, data, rowIdx) || {};
            }
            rowStyle = Object.assign({}, rowStyle, customRowStyle);
        }

        let rowSize = this.CSManager.getRowWidth();
        rowStyle.width = rowSize;

        return rowStyle;
    }

    render() {
        let columns = this.props.columns || [];
        let rowStyle = Object.assign({}, this.props.rowStyle || {});

        let containerStyle = {};

        let dataSource = this.state.dataSource;
        let rowSize = this.CSManager.getRowWidth();
        rowStyle.width = rowSize;

        return (
            <div id={this.domId} className={classes({ 'xhm-table custom-scroll-container': true, [this.props.className]: this.props.className, ['size-' + this.props.size]: !!this.props.size })} style={this.props.style}>
                <div className="xhm-table-rows-container" style={containerStyle}>
                    <div className="J_table_header xhm-table-header-container">
                        <div className={'xhm-table-row xhm-table-header-row J_table_data_row ' + ' CCTableRow_Header' } style={rowStyle}>
                            {columns.map((column, idx) => (
                                <div
                                    className={'xhm-table-cell xhm-table-header' + (idx === 0 ? ' first-child' : '') + ((column.fixed || column.fix) ? ' fixed-cell' : '')}
                                    key={this.renderCellKey(null, column, idx)}
                                    style={Object.assign({}, column.cellStyle, this.getColumnStyle(column))}
                                >
                                    { (column.fix || column.fixed) && <div className={'xhm-table-cell-background ' + this.getCellFixSide(column)} style={{ height: this.getRowHeight('Header'), backgroundColor: this.getRowBackageGroundColor('Header') }} /> }
                                    {this.renderHeaderCell(column, idx)}
                                    {this.renderOperations(column, idx)}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="J_table_body xhm-table-body custom-scroll-container">
                        {!!dataSource?.length && dataSource.map((data, rowIdx) => (
                            <Fragment key={'F_' + rowIdx}>
                                <div key={'ROW_' + rowIdx} className={this.renderRowClassName(data, rowIdx)} style={this.renderRowStyle(data, rowIdx)}>
                                    {columns.map((column, idx) => (
                                        <div
                                            className={'xhm-table-cell J_table_data_cell ' + this.getCellMatrixId(rowIdx, idx) + (idx === 0 ? ' first-child' : '') + ((column.fixed || column.fix) ? ' fixed-cell' : '')}
                                            key={this.renderCellKey(data, column, idx)}
                                            style={Object.assign({}, column.cellStyle, this.getColumnStyle(column, idx))}
                                        >
                                            { (column.fix || column.fixed) && <div className={'xhm-table-cell-background ' + this.getCellFixSide(column)} style={{ height: this.getRowHeight(rowIdx), backgroundColor: this.getRowBackageGroundColor() }} /> }
                                            {this.renderCellOperators(data, rowIdx, idx)}
                                            <span style={{ verticalAlign: 'middle' }}>
                                                {this.renderCell(data, column, dataSource, idx, rowIdx)}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                {this.props.expandRow && this.renderExpandRow(data, rowIdx)}
                            </Fragment>
                        ))}
                        {
                            !dataSource?.length && <Empty message={translate('NO_DATA_OR_NO_PRIVILEGES')} icon />
                        }
                    </div>
                    {this.state.loading && <LoadingDimmer />}
                    {!!dataSource?.length && this.renderPagination()}
                </div>
            </div>
        );
    }

    adjustAfterRender () {
        const columnSizeMap = this.CSManager.getSizeMap();
        let { isLeft, isRight } = this.getScroll0State();
        this.setState({ columnSizeMap, isScrollLeaveLeft: isLeft, isScrollLeaveRight: isRight }, () => {
            this.refreshDoms();
            this.CSManager.updateRowSizeList(this.rowDoms);
            this.adjustRowHeight();
        });
    }

    adjustRowHeight () {
        const rowSizeList = this.CSManager.getRowSizeList();
        this.setState({ rowSizeList });
    }

    updateColumnsSize () {
        this.CSManager.adjustAfterRender(Array.from(this.cellDoms));
    }

    triggerBodyContainerScroll (e) {
        let bodyScrollLeft = this.tableBodyContainer.scrollLeft;
        this.tableHeaderContainer.scrollLeft = bodyScrollLeft || 0;
        let { isLeft, isRight } = this.getScroll0State();

        if (this.state.isScrollLeaveLeft !== isLeft || this.state.isScrollLeaveRight !== isRight) {
            this.setState({ isScrollLeaveLeft: isLeft, isScrollLeaveRight: isRight });
        }
    }

    getScroll0State () {
        let bodyScrollLeft = this.tableBodyContainer.scrollLeft;
        let bodyRect = this.tableBodyContainer.getBoundingClientRect();
        let isScrollLeaveLeft = bodyScrollLeft > 0;
        let isScrollLeaveRight = !(this.tableBodyContainer.scrollWidth === (bodyScrollLeft + bodyRect.width));

        return { isLeft: isScrollLeaveLeft, isRight: isScrollLeaveRight };
    }

    bindBodyScroll () {
        this.tableBodyContainer.addEventListener('scroll', this.triggerBodyContainerScroll);
    }

    windowResizeCallback () {
        this.refreshDoms();
        this.CSManager.updateRowSizeList(this.rowDoms);
        this.adjustRowHeight();
    }

    componentDidMount () {
        this.refreshDoms();

        this.CSManager.adjustAfterRender(Array.from(this.cellDoms));
        this.bindBodyScroll();

        window.addEventListener('resize', this.windowResizeCallback);
    }

    refreshDoms () {
        this.tableDom = document.getElementById(this.domId);
        this.cellDoms = this.tableDom.getElementsByClassName('J_table_data_cell');
        this.tableBodyContainer = this.tableDom.getElementsByClassName('J_table_body')[0];
        this.tableHeaderContainer = this.tableDom.getElementsByClassName('J_table_header')[0];
        this.rowDoms = this.tableDom.getElementsByClassName('J_table_data_row');
    }

    componentWillUnmount () {
        this.CSManager.unbindEvent('adjust', this.adjustAfterRender);
        this.CSManager.destroy();
        window.removeEventListener('resize', this.windowResizeCallback);
    }

    getCellMatrixId (rowIndex, cellIndex) {
        return 'CCTableCell_' + rowIndex + '_' + cellIndex;
    }
}

Table.propTypes = propTypes;

export default Table;
