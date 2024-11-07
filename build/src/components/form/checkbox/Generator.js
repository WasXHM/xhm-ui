"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireWildcard(require("react"));
var _checkbox = _interopRequireDefault(require("./checkbox"));
var _anyMap = _interopRequireDefault(require("./../../../core/anyMap"));
var _observerService = _interopRequireDefault(require("./../../../core/observerService"));
var _observerComponent = _interopRequireDefault(require("./../../../core/observerComponent"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2.default)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const OPTION_SELECTED_CHANGED = 'OPTION_SELECTED_CHANGED';
const OPTION_ALL_SELECTED_CHANGED = 'OPTION_ALL_SELECTED_CHANGED';
class CheckboxCollectionService extends _observerService.default {
  constructor(options, value) {
    super();
    this.selectedValue = value || [];
    this.options = options || [];
    this.optionMap = new _anyMap.default();
    this.options.map(option => {
      option.selected = this.selectedValue.indexOf(option.value) > -1;
      this.optionMap.set(option.value, option);
    });
  }
  setValue(selectedValueList) {
    this.selectedValue = selectedValueList || [];
    this.options.map(option => {
      option.selected = this.selectedValue.indexOf(option.value) > -1;
      // this.triggerEvent(OPTION_SELECTED_CHANGED, option);
    });

    // this.triggerEvent(OPTION_ALL_SELECTED_CHANGED, this.getStatus().all);
  }
  selectOption(value, selected) {
    let option = this.optionMap.get(value);
    option.selected = selected;
    this.triggerEvent(OPTION_SELECTED_CHANGED, option);
  }
  selectAllOption(selected) {
    this.options.map(option => option.selected = selected);
    this.triggerEvent(OPTION_SELECTED_CHANGED);
    this.triggerEvent(OPTION_ALL_SELECTED_CHANGED, selected);
  }
  getStatus() {
    var _this$options;
    let allSelected = true,
      indeterminate = false;
    this.options.map(option => {
      allSelected = allSelected && option.selected;
      indeterminate = indeterminate || option.selected;
    });
    let allNotSeleted = !allSelected && !indeterminate; // 非全选 也 非半选 才代表 全未选中

    const isOptionsEmpty = !((_this$options = this.options) !== null && _this$options !== void 0 && _this$options.length);
    return {
      all: allSelected && !isOptionsEmpty,
      indeterminate: indeterminate && !isOptionsEmpty,
      allNot: allNotSeleted || isOptionsEmpty,
      selectedData: this.options.filter(option => option.selected).map(option => option.value)
    };
  }
  getOptionSelected(value) {
    let selectedData = this.getStatus().selectedData || [];
    return selectedData.indexOf(value) > -1;
  }
}
const CheckboxCollectionGenerator = function (options, value) {
  let observer = new CheckboxCollectionService(options, value);
  class ObserverAllCheckbox extends _observerComponent.default {
    constructor(props) {
      super(props);
      this.service = observer;

      // this.state = { selected: this.props.selected };
      this.state = {
        selected: this.service.getStatus().all
      };
      this.selectOption = this.selectOption.bind(this);
    }
    selectOption(selected) {
      this.state.selected = selected;
      this.service.selectAllOption(selected);
      this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(selected, null);
    }
    render() {
      let selected = this.service.getStatus().all;
      return /*#__PURE__*/_react.default.createElement(_checkbox.default, (0, _extends2.default)({}, this.props, {
        selected: selected,
        onChange: this.selectOption
      }));
    }
    componentDidMount() {
      // this.bindEvent(OPTION_SELECTED_CHANGED, value => {
      //     let status = this.service.getStatus();
      //     if (this.state.selected != status.all) {
      //         this.state.selected = status.all;
      //         this.setState({ selected: this.state.selected });
      //     }
      // });

      this.bindEvent(OPTION_SELECTED_CHANGED, () => {
        this.setState(_objectSpread({}, this.state));
      });
    }
  }
  class ObserverCheckbox extends _observerComponent.default {
    constructor(props) {
      super(props);
      this.service = observer;
      this.state = {
        // selected: this.service.getOptionSelected(this.props.value) //this.props.selected
      };
      this.selectOption = this.selectOption.bind(this);
    }
    selectOption(selected) {
      // this.state.selected = selected;
      this.service.selectOption(this.props.value, selected);
      this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(selected, this.props.value);
    }
    render() {
      let selected = this.service.getOptionSelected(this.props.value);
      return /*#__PURE__*/_react.default.createElement(_checkbox.default, (0, _extends2.default)({}, this.props, {
        selected: selected,
        onChange: this.selectOption
      }));
    }
    componentDidMount() {
      // this.bindEvent(OPTION_ALL_SELECTED_CHANGED, allSelected => {
      //     this.state.selected = allSelected;
      //     this.setState({ selected: this.state.selected });
      // });

      this.bindEvent(OPTION_SELECTED_CHANGED, () => {
        this.setState(_objectSpread({}, this.state));
      });

      // this.bindEvent(OPTION_SELECTED_CHANGED, () => {
      //     let selected = this.service.getOptionSelected(this.props.value);
      //     if (this.state.selected !== selected) {
      //         // this.setState({ selected: selected });
      //         this.selectOption(selected);
      //     }
      // });
    }
  }
  return {
    AllCheckbox: ObserverAllCheckbox,
    Checkbox: ObserverCheckbox,
    observer: observer
  };
};
var _default = exports.default = CheckboxCollectionGenerator;
//# sourceMappingURL=Generator.js.map