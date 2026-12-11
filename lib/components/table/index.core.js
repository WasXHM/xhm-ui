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
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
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
  style: _propTypes.default.object,
  id: _propTypes.default.string,
  size: _propTypes.default.string,
  className: _propTypes.default.string,
  rowClassName: _propTypes.default.oneOfType([_propTypes.default.string, _propTypes.default.func]),
  rowStyle: _propTypes.default.oneOfType([_propTypes.default.object, _propTypes.default.func])
};
class Table extends _react.Component {
  constructor(props) {
    super(props);
    this.domId = props.id || (0, _utils.makeRandomID)('XHM_Table');
    this.CSManager = new _columnSizeManager.default(this.domId, props.columns);
    this.state = {
      loading: !!props.loading,
      dataSource: props.dataSource,
      pagination: props.pagination,
      size: props.size,
      expandedRowIdxList: props.expandRow && props.expandRow.initExpandedIndexes ? props.expandRow.initExpandedIndexes : [],
      columnSizeMap: this.CSManager.getSizeMap()
    };
    this.adjustAfterRender = this.adjustAfterRender.bind(this);
    this.CSManager.bindEvent('adjust', this.adjustAfterRender);
    this.triggerBodyContainerScroll = this.triggerBodyContainerScroll.bind(this);
    this.updateColumnsSize = this.updateColumnsSize.bind(this);
    this.scheduleColumnsSize = this.scheduleColumnsSize.bind(this);
    this.scheduleRowMetrics = this.scheduleRowMetrics.bind(this);
    this.refreshRowMetrics = this.refreshRowMetrics.bind(this);
    this.handleResizeObserved = this.handleResizeObserved.bind(this);
    this.handleContentChange = this.handleContentChange.bind(this);
    this.CSManager.bindEvent('resize', this.scheduleColumnsSize);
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
      needRefresh = true;
    }
    return needRefresh ? newState : null;
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      const columnsChanged = newProps.columns !== this.props.columns;
      const dataChanged = newProps.dataSource !== this.props.dataSource;
      const contentMetricsChanged = dataChanged || newProps.size !== this.props.size || newProps.rowSelection !== this.props.rowSelection || newProps.expandRow !== this.props.expandRow || newProps.className !== this.props.className || newProps.style !== this.props.style || newProps.rowStyle !== this.props.rowStyle;
      const nextState = this.refreshState(newProps) || {};
      if (columnsChanged) {
        this.CSManager.update(newProps.columns);
      } else if (contentMetricsChanged) {
        this.CSManager.invalidateMeasurements(false);
      }
      if (columnsChanged || contentMetricsChanged || Object.keys(nextState).length) {
        nextState.columnSizeMap = this.CSManager.getSizeMap();
        this.setState(nextState, () => {
          this.refreshDoms();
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
    let columnStyle = this.CSManager.getColumnStyle(column);
    let _this$CSManager$getFi = this.CSManager.getFixedPos(column),
      left = _this$CSManager$getFi.left,
      right = _this$CSManager$getFi.right;
    if (left !== undefined && left !== null) {
      columnStyle.left = left;
      columnStyle.right = 'auto';
      // columnStyle.borderRightWidth = '1px';
    } else if (right !== undefined && right !== null) {
      columnStyle.right = right;
      columnStyle.left = 'auto';
      // columnStyle.borderLeftWidth = '1px';
    }

    // let rowHeight = this.CSManager.getRowHeight(rowIdx);
    // rowHeight && (columnStyle.height = rowHeight + 'px');

    return Object.assign({}, columnStyle);
  }
  getCellStyle(column, rowIdx) {
    const cellStyle = Object.assign({}, column.cellStyle || {});
    delete cellStyle.width;
    delete cellStyle.minWidth;
    delete cellStyle.maxWidth;
    delete cellStyle.marginLeft;
    delete cellStyle.marginRight;
    return Object.assign({}, cellStyle, this.getColumnStyle(column, rowIdx));
  }
  getCellFixSide(column) {
    let _this$CSManager$getFi2 = this.CSManager.getFixedPos(column),
      left = _this$CSManager$getFi2.left,
      right = _this$CSManager$getFi2.right;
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
  getRowHeight(rowIdx) {
    let height = this.CSManager.getRowHeight(rowIdx);
    if (height > 0) {
      height = height - 2;
      return height + 'px';
    }
    return 'auto';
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
    let rowClassName = 'xhm-table-row xhm-table-body-row J_table_data_row' + ' CCTableRow_' + rowIdx;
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
      className: "xhm-table-rows-container",
      style: containerStyle
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "J_table_header xhm-table-header-container",
      style: {
        width: this.CSManager.getViewportWidth()
      }
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-table-row xhm-table-header-row J_table_data_row ' + ' CCTableRow_Header',
      style: rowStyle
    }, columns.map((column, idx) => /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-table-cell xhm-table-header' + (idx === 0 ? ' first-child' : '') + (this.CSManager.getFixedSide(column) ? ' fixed-cell' : ''),
      key: this.renderCellKey(null, column, idx),
      style: this.getCellStyle(column)
    }, this.CSManager.getFixedSide(column) && /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-table-cell-background ' + this.getCellFixSide(column),
      style: {
        height: this.getRowHeight('Header'),
        backgroundColor: this.getRowBackageGroundColor('Header')
      }
    }), this.renderHeaderCell(column, idx), this.renderOperations(column, idx))))), /*#__PURE__*/_react.default.createElement("div", {
      className: "J_table_body xhm-table-body custom-scroll-container"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-body-content",
      style: {
        width: rowSize,
        minWidth: '100%'
      }
    }, !!(dataSource !== null && dataSource !== void 0 && dataSource.length) && dataSource.map((data, rowIdx) => /*#__PURE__*/_react.default.createElement(_react.Fragment, {
      key: 'F_' + rowIdx
    }, /*#__PURE__*/_react.default.createElement("div", {
      key: 'ROW_' + rowIdx,
      className: this.renderRowClassName(data, rowIdx),
      style: this.renderRowStyle(data, rowIdx)
    }, columns.map((column, idx) => /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-table-cell J_table_data_cell ' + this.getCellMatrixId(rowIdx, idx) + (idx === 0 ? ' first-child' : '') + (this.CSManager.getFixedSide(column) ? ' fixed-cell' : ''),
      key: this.renderCellKey(data, column, idx),
      style: this.getCellStyle(column, idx)
    }, this.CSManager.getFixedSide(column) && /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-table-cell-background ' + this.getCellFixSide(column),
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
    }))), this.state.loading && /*#__PURE__*/_react.default.createElement(_loadingDimmer.default, null), !!(dataSource !== null && dataSource !== void 0 && dataSource.length) && this.renderPagination()));
  }
  adjustAfterRender() {
    if (!this.isTableMounted) {
      return;
    }
    const columnSizeMap = this.CSManager.getSizeMap();
    this.setState({
      columnSizeMap
    }, () => {
      this.refreshDoms();
      this.refreshRowMetrics();
    });
  }
  refreshRowMetrics() {
    if (!this.isTableMounted || !this.tableDom) {
      return;
    }
    const previousRows = this.CSManager.getRowSizeList() || [];
    const previousHeights = previousRows.map(row => row.rect && row.rect.height);
    this.CSManager.updateRowSizeList(this.rowDoms);
    const rowSizeList = this.CSManager.getRowSizeList();
    const nextHeights = rowSizeList.map(row => row.rect && row.rect.height);
    const _this$getScroll0State = this.getScroll0State(),
      isLeft = _this$getScroll0State.isLeft,
      isRight = _this$getScroll0State.isRight;
    const rowHeightChanged = previousHeights.length !== nextHeights.length || previousHeights.some((height, index) => height !== nextHeights[index]);
    const scrollStateChanged = this.state.isScrollLeaveLeft !== isLeft || this.state.isScrollLeaveRight !== isRight;
    if (rowHeightChanged || scrollStateChanged) {
      this.setState({
        rowSizeList,
        isScrollLeaveLeft: isLeft,
        isScrollLeaveRight: isRight
      });
    }
  }
  updateColumnsSize() {
    if (!this.isTableMounted || !this.tableDom || !this.tableBodyContainer) {
      return;
    }
    const bodyRect = this.tableBodyContainer.getBoundingClientRect();
    const containerWidth = this.tableBodyContainer.clientWidth || bodyRect.width || 0;
    this.lastObservedWidth = containerWidth;
    const changed = this.CSManager.adjustAfterRender(Array.from(this.cellDoms || []), {
      headerCells: Array.from(this.headerCellDoms || []),
      containerWidth
    });
    if (!changed) {
      this.refreshRowMetrics();
    }
  }
  scheduleColumnsSize() {
    if (!this.isTableMounted || this.measureFrame) {
      return;
    }
    this.measureFrame = window.requestAnimationFrame(() => {
      this.measureFrame = null;
      if (!this.isTableMounted) {
        return;
      }
      this.refreshDoms();
      this.updateColumnsSize();
    });
  }
  scheduleRowMetrics() {
    if (!this.isTableMounted || this.rowMetricFrame) {
      return;
    }
    this.rowMetricFrame = window.requestAnimationFrame(() => {
      this.rowMetricFrame = null;
      if (!this.isTableMounted) {
        return;
      }
      this.refreshDoms();
      this.refreshRowMetrics();
    });
  }
  handleResizeObserved(entries) {
    if (!this.isTableMounted) {
      return;
    }
    const entry = entries && entries[0];
    const observedWidth = entry && entry.contentRect && entry.contentRect.width;
    const width = this.tableBodyContainer.clientWidth || observedWidth || 0;
    if (Math.abs((this.lastObservedWidth || 0) - width) > 0.5) {
      this.scheduleColumnsSize();
    } else {
      this.scheduleRowMetrics();
    }
  }
  handleContentChange() {
    if (!this.isTableMounted) {
      return;
    }
    this.CSManager.invalidateMeasurements(false);
    this.scheduleColumnsSize();
  }
  triggerBodyContainerScroll(e) {
    if (!this.isTableMounted || !this.tableBodyContainer || !this.tableHeaderContainer) {
      return;
    }
    let bodyScrollLeft = this.tableBodyContainer.scrollLeft;
    this.tableHeaderContainer.scrollLeft = bodyScrollLeft || 0;
    let _this$getScroll0State2 = this.getScroll0State(),
      isLeft = _this$getScroll0State2.isLeft,
      isRight = _this$getScroll0State2.isRight;
    if (this.state.isScrollLeaveLeft !== isLeft || this.state.isScrollLeaveRight !== isRight) {
      this.setState({
        isScrollLeaveLeft: isLeft,
        isScrollLeaveRight: isRight
      });
    }
  }
  getScroll0State() {
    if (!this.tableBodyContainer) {
      return {
        isLeft: false,
        isRight: false
      };
    }
    let bodyScrollLeft = this.tableBodyContainer.scrollLeft;
    let isScrollLeaveLeft = bodyScrollLeft > 0;
    let isScrollLeaveRight = bodyScrollLeft + this.tableBodyContainer.clientWidth < this.tableBodyContainer.scrollWidth - 1;
    return {
      isLeft: isScrollLeaveLeft,
      isRight: isScrollLeaveRight
    };
  }
  bindBodyScroll() {
    if (this.tableBodyContainer) {
      this.tableBodyContainer.addEventListener('scroll', this.triggerBodyContainerScroll);
    }
  }
  componentDidMount() {
    this.isTableMounted = true;
    this.refreshDoms();
    this.bindBodyScroll();
    this.updateColumnsSize();
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(this.handleResizeObserved);
      this.resizeObserver.observe(this.tableBodyContainer);
    } else {
      this.CSManager.bindWindowResize();
    }
    if (typeof MutationObserver !== 'undefined') {
      this.contentObserver = new MutationObserver(this.handleContentChange);
      const contentObserverOptions = {
        childList: true,
        characterData: true,
        subtree: true
      };
      this.contentObserver.observe(this.tableHeaderContainer, contentObserverOptions);
      this.contentObserver.observe(this.tableBodyContainer, contentObserverOptions);
      this.contentObserver.observe(this.tableDom, {
        attributes: true,
        attributeFilter: ['class', 'style']
      });
    }
    this.tableDom.addEventListener('load', this.handleContentChange, true);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (this.isTableMounted) {
          this.handleContentChange();
        }
      });
    }
  }
  refreshDoms() {
    this.tableDom = document.getElementById(this.domId);
    if (!this.tableDom) {
      this.cellDoms = [];
      this.headerCellDoms = [];
      this.tableBodyContainer = null;
      this.tableHeaderContainer = null;
      this.rowDoms = [];
      return;
    }
    this.cellDoms = this.tableDom.getElementsByClassName('J_table_data_cell');
    this.headerCellDoms = this.tableDom.getElementsByClassName('xhm-table-header');
    this.tableBodyContainer = this.tableDom.getElementsByClassName('J_table_body')[0];
    this.tableHeaderContainer = this.tableDom.getElementsByClassName('J_table_header')[0];
    this.rowDoms = this.tableDom.getElementsByClassName('J_table_data_row');
  }
  componentWillUnmount() {
    this.isTableMounted = false;
    this.CSManager.unbindEvent('adjust', this.adjustAfterRender);
    this.CSManager.unbindEvent('resize', this.scheduleColumnsSize);
    this.CSManager.destroy();
    if (this.tableBodyContainer) {
      this.tableBodyContainer.removeEventListener('scroll', this.triggerBodyContainerScroll);
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    if (this.contentObserver) {
      this.contentObserver.disconnect();
    }
    if (this.tableDom) {
      this.tableDom.removeEventListener('load', this.handleContentChange, true);
    }
    if (this.measureFrame) {
      window.cancelAnimationFrame(this.measureFrame);
    }
    if (this.rowMetricFrame) {
      window.cancelAnimationFrame(this.rowMetricFrame);
    }
  }
  getCellMatrixId(rowIndex, cellIndex) {
    return 'CCTableCell_' + rowIndex + '_' + cellIndex;
  }
}
Table.propTypes = propTypes;
var _default = exports.default = Table;
//# sourceMappingURL=index.core.js.map