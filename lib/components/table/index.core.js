"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _loadingDimmer = _interopRequireDefault(require("./../loadingDimmer"));
var _pagination = _interopRequireDefault(require("./../pagination"));
var _empty = _interopRequireDefault(require("./../empty"));
var _utils = require("./../../utils");
var _columnSizeManager = _interopRequireDefault(require("./columnSizeManager"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
// import Utils from './../../utils';
// import AnyMap from './../../core/anyMap';

// const { classes, translate, makeRandomID } = Utils;

const propTypes = {
  dataSource: _propTypes.default.arrayOf(_propTypes.default.object),
  columns: _propTypes.default.arrayOf(_propTypes.default.object),
  rowSelection: _propTypes.default.object,
  loading: _propTypes.default.bool,
  pagination: _propTypes.default.object,
  expandRow: _propTypes.default.object,
  style: _propTypes.default.object
};
class Table extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.loading = !!props.loading;
    this.state.dataSource = props.dataSource;
    this.state.pagination = props.pagination;
    this.state.size = props.size;

    // this.status.columns = props.columns;
    this.state.expandedRowIdxList = props.expandRow && props.expandRow.initExpandedIndexes ? props.expandRow.initExpandedIndexes : []; // 默认展开的行下标

    this.domId = this.props.id || (0, _utils.makeRandomID)("CC_Table");
    this.CSManager = new _columnSizeManager.default(this.domId, this.props.columns);
    window['TableCSManager'] = this.CSManager;
    this.state.columnSizeMap = this.CSManager.getSizeMap();
    this.adjustAfterRender = this.adjustAfterRender.bind(this);
    this.CSManager.bindEvent('adjust', this.adjustAfterRender);
    this.triggerBodyContainerScroll = this.triggerBodyContainerScroll.bind(this);
    this.windowResizeCallback = this.windowResizeCallback.bind(this);
  }

  /** RENDER METHODS **/

  renderHeaderCell(column) {
    return column.name || column.title;
  }
  renderOperations() {}
  renderCell(data, column, dataSource, cellIndex, rowIndex) {
    if (column.render && typeof column.render === 'function') {
      return column.render(data, rowIndex, cellIndex, dataSource);
    }
    if (column.data && typeof column.data === 'function') {
      return /*#__PURE__*/_react.default.createElement("span", null, column.data(data, dataSource));
    }
    if (column.computed && typeof column.computed === 'function') {
      return /*#__PURE__*/_react.default.createElement("span", null, column.computed(data, dataSource));
    }
    if (newProps.columns !== this.props.columns) {
      needRefresh = true;
    }
    if (column.key || column.dataKey || column.dataIndex) {
      return /*#__PURE__*/_react.default.createElement("span", null, data[column.key || column.dataKey || column.dataIndex]);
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
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-pagination-wrapper"
    }, /*#__PURE__*/_react.default.createElement(_pagination.default, pagination));
  }

  /** END RENDER METHODS **/

  refreshState(newProps) {
    let needRefresh = false;
    let newState = {};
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
        this.state.columnSizeMap = this.CSManager.getSizeMap();
        this.setState(newState, () => {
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
        if (enabled === false) {
          return null;
        }
        return expanded ? /*#__PURE__*/_react.default.createElement("span", {
          className: "iconfont cuicon-expand",
          onClick: () => {
            this.rowExpandToggle(rowIdx, false);
          },
          style: {
            verticalAlign: 'middle',
            marginRight: '4px'
          }
        }) : /*#__PURE__*/_react.default.createElement("span", {
          className: "iconfont cuicon-next",
          onClick: () => {
            this.rowExpandToggle(rowIdx, true);
          },
          style: {
            verticalAlign: 'middle',
            marginRight: '4px'
          }
        });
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
    this.setState({
      expandedRowIdxList
    });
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
        expandRowEle = /*#__PURE__*/_react.default.createElement("span", null, expandRow.data(data, rowIdx));
      }
      if (expandRow.dataIndex || expandRow.key) {
        expandRowEle = /*#__PURE__*/_react.default.createElement("span", null, data[expandRow.dataIndex || expandRow.key]);
      }
      return expandRowEle ? /*#__PURE__*/_react.default.createElement("div", {
        className: "xhm-table-row xhm-table-expand-row"
      }, /*#__PURE__*/_react.default.createElement("span", {
        className: "xhm-table-cell"
      }, expandRowEle)) : null;
    }
    return null;
  }
  getColumnWidth(column, columnSizeMap) {
    return this.CSManager.getSize(column);
  }
  getColumnStyle(column, rowIdx) {
    let width = this.CSManager.getSize(column);
    let columnStyle = {
      width: width
    };
    let {
      left,
      right
    } = this.CSManager.getFixedPos(column);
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
  getCellFixSide(column) {
    let {
      left,
      right
    } = this.CSManager.getFixedPos(column);
    let side = "";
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
  getRowHeight(rowIdx) {
    let height = this.CSManager.getRowHeight(rowIdx);
    if (height > 0) {
      height = height - 2;
    }
    return height + 'px';
  }
  getRowBackageGroundColor(rowIdx) {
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
  renderRowClassName(data, rowIdx) {
    let rowClassName = "xhm-table-row xhm-table-body-row J_table_data_row" + " CCTableRow_" + rowIdx;
    if (this.props.rowClassName) {
      let customRowClassName = '';
      if (typeof this.props.rowClassName === 'string') {
        customRowClassName = this.props.rowClassName;
      } else if (typeof this.props.rowClassName === 'function') {
        customRowClassName = this.props.rowClassName.call(this, data, rowIdx);
      }
      rowClassName = (0, _utils.classes)({
        [rowClassName]: true,
        [customRowClassName]: !!customRowClassName
      });
    }
    return rowClassName;
  }
  renderRowStyle(data, rowIdx) {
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
    return /*#__PURE__*/_react.default.createElement("div", {
      id: this.domId,
      className: (0, _utils.classes)({
        'xhm-table custom-scroll-container': true,
        [this.props.className]: this.props.className,
        ['size-' + this.props.size]: !!this.props.size
      }),
      style: this.props.style
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-table-rows-container',
      style: containerStyle
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "J_table_header xhm-table-header-container"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-row xhm-table-header-row J_table_data_row " + " CCTableRow_Header",
      style: rowStyle
    }, columns.map((column, idx) => /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-cell xhm-table-header" + (idx == 0 ? ' first-child' : '') + (column.fixed || column.fix ? ' fixed-cell' : ''),
      key: this.renderCellKey(null, column, idx),
      style: Object.assign({}, column.cellStyle, this.getColumnStyle(column))
    }, (column.fix || column.fixed) && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-cell-background " + this.getCellFixSide(column),
      style: {
        height: this.getRowHeight('Header'),
        backgroundColor: this.getRowBackageGroundColor('Header')
      }
    }), this.renderHeaderCell(column, idx), this.renderOperations(column, idx))))), /*#__PURE__*/_react.default.createElement("div", {
      className: "J_table_body xhm-table-body custom-scroll-container"
    }, !!(dataSource !== null && dataSource !== void 0 && dataSource.length) && dataSource.map((data, rowIdx) => /*#__PURE__*/_react.default.createElement(_react.Fragment, {
      key: 'F_' + rowIdx
    }, /*#__PURE__*/_react.default.createElement("div", {
      key: 'ROW_' + rowIdx,
      className: this.renderRowClassName(data, rowIdx),
      style: this.renderRowStyle(data, rowIdx)
    }, columns.map((column, idx) => /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-cell J_table_data_cell " + this.getCellMatrixId(rowIdx, idx) + (idx == 0 ? ' first-child' : '') + (column.fixed || column.fix ? ' fixed-cell' : ''),
      key: this.renderCellKey(data, column, idx),
      style: Object.assign({}, column.cellStyle, this.getColumnStyle(column, idx))
    }, (column.fix || column.fixed) && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-cell-background " + this.getCellFixSide(column),
      style: {
        height: this.getRowHeight(rowIdx),
        backgroundColor: this.getRowBackageGroundColor()
      }
    }), this.renderCellOperators(data, rowIdx, idx), /*#__PURE__*/_react.default.createElement("span", {
      style: {
        verticalAlign: 'middle'
      }
    }, this.renderCell(data, column, dataSource, idx, rowIdx))))), this.props.expandRow && this.renderExpandRow(data, rowIdx))), !(dataSource !== null && dataSource !== void 0 && dataSource.length) && /*#__PURE__*/_react.default.createElement(_empty.default, {
      message: (0, _utils.translate)('NO_DATA_OR_NO_PRIVILEGES'),
      icon: true
    })), this.state.loading && /*#__PURE__*/_react.default.createElement(_loadingDimmer.default, null), !!(dataSource !== null && dataSource !== void 0 && dataSource.length) && this.renderPagination()));
  }
  adjustAfterRender() {
    this.state.columnSizeMap = this.CSManager.getSizeMap();
    let {
      isLeft,
      isRight
    } = this.getScroll0State();
    this.setState({
      columnSizeMap: this.state.columnSizeMap,
      isScrollLeaveLeft: isLeft,
      isScrollLeaveRight: isRight
    }, () => {
      this.refreshDoms();
      this.CSManager.updateRowSizeList(this.rowDoms);
      this.adjustRowHeight();
    });
  }
  adjustRowHeight() {
    this.state.rowSizeList = this.CSManager.getRowSizeList();
    this.setState({
      rowSizeList: this.state.rowSizeList
    });
  }
  updateColumnsSize() {
    this.CSManager.adjustAfterRender(Array.from(this.cellDoms));
  }
  triggerBodyContainerScroll(e) {
    let bodyScrollLeft = this.tableBodyContainer.scrollLeft;
    this.tableHeaderContainer.scrollLeft = bodyScrollLeft || 0;
    let {
      isLeft,
      isRight
    } = this.getScroll0State();
    if (this.state.isScrollLeaveLeft !== isLeft || this.state.isScrollLeaveRight !== isRight) {
      this.setState({
        isScrollLeaveLeft: isLeft,
        isScrollLeaveRight: isRight
      });
    }
  }
  getScroll0State() {
    let bodyScrollLeft = this.tableBodyContainer.scrollLeft;
    let bodyRect = this.tableBodyContainer.getBoundingClientRect();
    let isScrollLeaveLeft = bodyScrollLeft > 0;
    let isScrollLeaveRight = !(this.tableBodyContainer.scrollWidth == bodyScrollLeft + bodyRect.width);
    return {
      isLeft: isScrollLeaveLeft,
      isRight: isScrollLeaveRight
    };
  }
  bindBodyScroll() {
    this.tableBodyContainer.addEventListener('scroll', this.triggerBodyContainerScroll);
  }
  windowResizeCallback() {
    this.refreshDoms();
    this.CSManager.updateRowSizeList(this.rowDoms);
    this.adjustRowHeight();
  }
  componentDidMount() {
    this.refreshDoms();
    this.CSManager.adjustAfterRender(Array.from(this.cellDoms));
    this.bindBodyScroll();
    window.addEventListener('resize', this.windowResizeCallback);
  }
  refreshDoms() {
    this.tableDom = document.getElementById(this.domId);
    this.cellDoms = this.tableDom.getElementsByClassName('J_table_data_cell');
    this.tableBodyContainer = this.tableDom.getElementsByClassName('J_table_body')[0];
    this.tableHeaderContainer = this.tableDom.getElementsByClassName('J_table_header')[0];
    this.rowDoms = this.tableDom.getElementsByClassName('J_table_data_row');
  }
  componentWillUnmount() {
    this.CSManager.unbindEvent('adjust', this.adjustAfterRender);
    this.CSManager.destroy();
    window.removeEventListener('resize', this.windowResizeCallback);
  }
  getCellMatrixId(rowIndex, cellIndex) {
    return 'CCTableCell_' + rowIndex + '_' + cellIndex;
  }
}
Table.propTypes = propTypes;
var _default = exports.default = Table;
//# sourceMappingURL=index.core.js.map