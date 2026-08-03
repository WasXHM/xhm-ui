"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _checkbox = _interopRequireDefault(require("./../form/checkbox/checkbox"));
var _pagination = _interopRequireDefault(require("./../pagination"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
// import { makeRandomID } from './../../utils';

// import CheckboxGroup from './../form/checkbox/checkbox-group';
// import Radiobox, { RadioboxGroup } from './../form/radiobox';

const propTypes = {
  dataSource: _propTypes.default.arrayOf(_propTypes.default.object),
  columns: _propTypes.default.arrayOf(_propTypes.default.object),
  rowSelection: _propTypes.default.arrayOf(_propTypes.default.object)
};
class Table extends _react.Component {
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
        columns[i].percentWidth && (columns[i].percentWidth = columns[i].percentWidth / setedWidth * 100);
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
      return /*#__PURE__*/_react.default.createElement(_checkbox.default, {
        value: value,
        onChange: onChange
      });
    }
    return null;
  }
  __checkboxAllToggle__(data) {
    console.log(data);
    let groupAllSelected = !!data;
    this.setState({
      groupAllSelected: groupAllSelected
    });
  }
  __checkChanged__(value) {
    console.log(value);

    // debugger
    let allSelected;
    if (value.length < 4) {
      allSelected = false;
      this.setState({
        allSelected: allSelected
      });
    } else {
      allSelected = false;
      this.setState({
        allSelected: allSelected
      });
    }
  }
  renderHeaderRowSelection() {
    let selection = this.state.rowSelection || {};
    let type = selection.type;
    if (!type) {
      return null;
    }
    if (type === 'checkbox') {
      return /*#__PURE__*/_react.default.createElement(_checkbox.default, {
        onChange: this.__checkboxAllToggle__,
        selected: this.state.allSelected
      });
    }
    return null;
  }
  renderTableBody() {
    let columns = this.state.columns;
    let dataSource = this.state.dataSource;
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-body"
    }, !!dataSource.length && dataSource.map((data, rowIdx) => /*#__PURE__*/_react.default.createElement("div", {
      key: rowIdx,
      className: "xhm-table-row"
    }, columns.map((column, idx) => /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-cell",
      key: this.renderCellKey(data, column, idx),
      style: Object.assign({}, column.cellStyle, {
        width: column.percentWidth ? column.percentWidth + '%' : 'unset'
      })
    }, idx === 0 && this.renderRowSelection(data, column, dataSource), this.renderCell(data, column, dataSource))))));
  }
  renderPagination() {
    // let pagination = this.props.pagination;
    // if (!pagination) { return null; }

    return /*#__PURE__*/_react.default.createElement(_pagination.default, null);
  }
  render() {
    let columns = this.state.columns;
    let dataSource = this.state.dataSource;

    // let { header,  } = this.renderSelection();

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
    }, idx === 0 && this.renderHeaderRowSelection(null, column, dataSource), column.name || column.title)))), this.renderTableBody(), this.renderPagination());
  }
}
Table.propTypes = propTypes;
var _default = exports.default = Table;
//# sourceMappingURL=index.js.map