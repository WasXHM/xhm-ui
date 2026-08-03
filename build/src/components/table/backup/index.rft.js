"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _Generator = _interopRequireDefault(require("./../form/checkbox/Generator"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
// import { makeRandomID } from './../../utils';

const propTypes = {
  dataSource: _propTypes.default.arrayOf(_propTypes.default.object),
  columns: _propTypes.default.arrayOf(_propTypes.default.object),
  rowSelection: _propTypes.default.arrayOf(_propTypes.default.object)
};
class Table extends _react.Component {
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
        columns[j].percentWidth && (columns[j].percentWidth = columns[j].percentWidth / setedWidth * 100);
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
    } else if (data && typeof data === 'object' && data.value !== null && data.value !== undefined) {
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
      const {
        AllCheckbox,
        Checkbox
      } = (0, _Generator.default)(this.selectionDataSource);
      this.selectionComponents = {
        All: AllCheckbox,
        Selection: Checkbox
      };
    }
  }
  renderCell(data, column, dataSource) {
    if (column.render && typeof column.render === 'function') {
      return column.render(data, dataSource);
    }
    if (column.data && typeof column.data === 'function') {
      return /*#__PURE__*/_react.default.createElement("span", null, column.data(data, dataSource));
    }
    if (column.key) {
      return /*#__PURE__*/_react.default.createElement("span", null, data[column.key]);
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
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-header-container"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-row xhm-table-header-row"
    }, columns.map((column, idx) => /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-cell xhm-table-header",
      key: this.renderCellKey(null, column, idx),
      style: Object.assign({}, column.cellStyle, {
        width: column.percentWidth ? column.percentWidth + '%' : 'unset'
      })
    }, idx === 0 && SelectionAllComponent && /*#__PURE__*/_react.default.createElement(SelectionAllComponent, null), column.name || column.title)))), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-body"
    }, dataSource.map((data, rowIdx) => /*#__PURE__*/_react.default.createElement("div", {
      key: rowIdx,
      className: "xhm-table-row"
    }, columns.map((column, idx) => /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-cell",
      key: this.renderCellKey(data, column, idx),
      style: Object.assign({}, column.cellStyle, {
        width: column.percentWidth ? column.percentWidth + '%' : 'unset'
      })
    }, idx === 0 && SelectionComponent && /*#__PURE__*/_react.default.createElement(SelectionComponent, {
      value: this.selectionDataSource[idx].value
    }), this.renderCell(data, column, dataSource)))))));
  }
}
Table.propTypes = propTypes;
var _default = exports.default = Table; // (()=>{while(item.fileStatus != 10) return})();
//
// 等价于：
//
// function lzf () {
//     while(item.fileStatus != 10) {
//         return
//     }
// }
// lzf();
//# sourceMappingURL=index.rft.js.map