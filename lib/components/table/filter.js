"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _button = _interopRequireDefault(require("./../button"));
var _index_v = _interopRequireDefault(require("./../dropdown/index_v2"));
var _superSelect = _interopRequireDefault(require("./../select/super-select"));
var _tree = _interopRequireWildcard(require("./../tree"));
var _dateRangePicker = _interopRequireWildcard(require("./../date-range-picker"));
var _utils = require("./../../utils");
var _sort = _interopRequireDefault(require("./sort"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
class Table extends _sort.default {
  constructor(props) {
    super(props);
  }

  /** RENDER METHODS **/

  renderOperations(column, idx) {
    return [_sort.default.prototype.renderOperations.call(this, column, idx), this.renderFilter(column, idx)];
  }
  renderFilter(column, idx) {
    let filter = column.filter;
    if (filter && filter.enable !== false) {
      let triggerFilterChange = function (value) {
        // debugger;
        filter.value = value;
        filter.onChange && typeof filter.onChange === 'function' && filter.onChange(filter.value);
      };
      return /*#__PURE__*/_react.default.createElement(ColumnFilter, {
        key: idx,
        type: filter.type,
        search: filter.search,
        bulk: filter.bulk,
        value: filter.value,
        dataSource: filter.dataSource,
        render: filter.render,
        onChange: triggerFilterChange
      });
    }
    return null;
  }
}
const propTypes = {
  value: _propTypes.default.any,
  dataSource: _propTypes.default.arrayOf(_propTypes.default.object),
  onChange: _propTypes.default.func,
  rowSelection: _propTypes.default.arrayOf(_propTypes.default.object),
  type: _propTypes.default.string,
  render: _propTypes.default.func,
  search: _propTypes.default.bool,
  bulk: _propTypes.default.bool
};
class ColumnFilter extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {
      dropToggle: false,
      value: this.props.value,
      search: this.props.search,
      bulk: this.props.bulk
    };
    this.openToggle = this.toggleDrop.bind(this, true);
    this.closeToggle = this.toggleDrop.bind(this, false);
    this.valueChanged = this.valueChanged.bind(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      if (newProps.value !== this.state.value) {
        this.setState({
          value: newProps.value
        });
      }
    }
  }
  toggleDrop(toggle) {
    if (toggle !== this.state.dropToggle) {
      this.setState({
        dropToggle: toggle
      });
    }
  }
  valueChanged(value) {
    this.setState({
      value: value
    }, () => {
      this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(this.state.value);
    });
  }
  filterComponentSwitcher() {
    if (this.props.render && typeof this.props.render === 'function') {
      return this.props.render;
    }
    if (this.props.dataSource) {
      return DataSourceFilterComponent;
    }
    if (this.props.type === 'date-range') {
      // TODO: DateRange FilterComponent
      return DateRangeFilterComponent;
      // return null;
    }
  }
  render() {
    let dataSource = this.props.dataSource;
    let ColumnFilterComponent = this.filterComponentSwitcher();
    let isActive = Array.isArray(this.state.value) ? this.state.value.length > 0 : !!this.state.value;
    return /*#__PURE__*/_react.default.createElement("span", {
      className: (0, _utils.classes)({
        'xhm-column-filter-container': true,
        active: isActive
      }),
      onClick: this.setDirection
    }, ColumnFilterComponent ? /*#__PURE__*/_react.default.createElement(_index_v.default, {
      trigger: ['click'],
      visible: this.state.dropToggle,
      onClosed: this.closeToggle,
      onVisibleChange: visible => this.setState({
        dropToggle: visible
      }),
      withArrow: true,
      offset: {
        left: -13
      }
    }, /*#__PURE__*/_react.default.createElement("i", {
      className: "iconfont cuicon-filter1 filter",
      onClick: this.openToggle
    }), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-column-filter-popup-container popup-container",
      style: {
        padding: this.props.type === 'date-range' ? '0 1px' : '0 4px'
      }
    }, /*#__PURE__*/_react.default.createElement(ColumnFilterComponent, {
      search: this.state.search,
      bulk: this.state.bulk,
      value: this.state.value,
      dataSource: dataSource,
      close: this.closeToggle,
      onChange: this.valueChanged
    }))) : null);
  }
}
ColumnFilter.propTypes = propTypes;
const dataSourceFilterComponentPropTypes = {
  search: _propTypes.default.bool,
  bulk: _propTypes.default.bool,
  value: _propTypes.default.any,
  dataSource: _propTypes.default.arrayOf(_propTypes.default.object),
  onChange: _propTypes.default.func,
  close: _propTypes.default.func
};
class DataSourceFilterComponent extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedValue: [].concat(this.props.value || []),
      search: this.props.search,
      bulk: this.props.bulk
    };
    this.selectData = this.selectData.bind(this);
    this.submit = this.submit.bind(this);
    this.cancel = this.cancel.bind(this);
  }
  selectData(value, checked) {
    let selectedValue = this.state.selectedValue;
    if (checked) {
      selectedValue.avoidRepeatedPush(value);
    } else {
      selectedValue.remove(value);
    }
    this.setState({
      selectedValue: selectedValue
    });
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      if (!Array.prototype.contentEqual(newProps.value, this.state.selectedValue)) {
        this.setState({
          selectedValue: newProps.value
        });
      }
    }
  }
  submit() {
    let selectedValue = this.state.selectedValue && this.state.selectedValue.length > 0 ? this.state.selectedValue : null;
    this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(selectedValue);
    this.props.close && typeof this.props.close === 'function' && this.props.close();
  }
  cancel() {
    this.props.close && typeof this.props.close === 'function' && this.props.close();
  }
  render() {
    let dataSource = this.props.dataSource || [];
    return /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-filter-selector"
    }, false && dataSource.map(data => /*#__PURE__*/_react.default.createElement("div", {
      key: data.name
    }, /*#__PURE__*/_react.default.createElement(_superSelect.default.Option, {
      value: data.value,
      multi: true,
      visible: true,
      selected: !!(this.state.selectedValue.indexOf(data.value) > -1),
      onCheckChanged: checked => this.selectData(data.value, checked)
    }, data.name))), /*#__PURE__*/_react.default.createElement(_tree.CheckableTree, {
      bulk: this.state.bulk,
      search: this.state.search,
      list: dataSource.map(data => ({
        id: data.value,
        name: data.name
      })),
      checkedIds: this.state.selectedValue,
      onCheckChanged: checkedIds => this.setState({
        selectedValue: checkedIds
      })
    })), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-filter-btn-container"
    }, /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "cancel",
      size: "tiny",
      onClick: this.cancel
    }, "\u53D6\u6D88"), /*#__PURE__*/_react.default.createElement(_button.default, {
      size: "tiny",
      onClick: this.submit
    }, "\u786E\u5B9A")));
  }
}
DataSourceFilterComponent.propTypes = dataSourceFilterComponentPropTypes;
class DateRangeFilterComponent extends _react.Component {
  constructor(props) {
    super(props);
    this.submit = this.submit.bind(this);
  }
  submit(value) {
    console.log('SUBMIT VALUE', value);
    this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(value);
    this.props.close && typeof this.props.close === 'function' && this.props.close();
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-table-filter-date-range-pick"
    }, /*#__PURE__*/_react.default.createElement(_dateRangePicker.DateRangePickerWithHoldPanel, {
      calendarVisible: true,
      value: this.props.value,
      onChange: this.submit
    }));
  }
}
DateRangeFilterComponent.propTypes = {
  value: _propTypes.default.any,
  onChange: _propTypes.default.func,
  close: _propTypes.default.func
};
var _default = exports.default = Table;
//# sourceMappingURL=filter.js.map