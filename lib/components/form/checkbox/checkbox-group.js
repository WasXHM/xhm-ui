"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.CheckboxGroup_DT = exports.CheckboxGroup_CP = void 0;
var _react = _interopRequireWildcard(require("react"));
var _anyMap = _interopRequireDefault(require("./../../../core/anyMap"));
var _utils = require("./../../../utils");
var _checkbox = _interopRequireDefault(require("./checkbox"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
// 属性数据驱动
class CheckboxGroup_DT extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.options = this.props.options || [];
    this.state.value = this.props.value || [];
    this.state.disabled = this.props.disabled;

    // this.generateOptions();

    this.checkDataStructure();
    this.manageOptionStatus();
  }
  checkDataStructure() {
    let options = this.state.options;
    let optionItem = options[0];
    let defaultGetters = (0, _utils.dataStructorGettterParse)(optionItem);
    this.valueGetter = this.props.valueGetter || defaultGetters.valueGetter;
    this.labelGetter = this.props.labelGetter || defaultGetters.labelGetter;
    this.disabledGetter = this.props.disabledGetter || defaultGetters.disabledGetter || function () {
      return false;
    };
  }
  manageOptionStatus() {
    let selectedValues = this.state.value || [];
    this.optionStatusList = this.state.options.map(option => {
      let value = this.valueGetter(option);
      let label = this.labelGetter(option);
      let LabelCp = option.Label;
      let WrapperCp = option.Wrapper;
      let disabled = this.disabledGetter(option);
      let selected = selectedValues.indexOf(value) > -1;
      let onChange = selected => this.toggleOptionSelected(value, selected);
      return {
        value,
        label,
        LabelCp,
        WrapperCp,
        disabled,
        selected,
        onChange
      };
    });
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      let newValue = newProps.value;
      if (!(0, _utils.arrayContentEqual)(this.state.value, newValue)) {
        console.log('---- UPDATE VALUE ----');
        this.state.value = newValue;
        let selectedValues = this.state.value || [];
        this.optionStatusList.map(option => option.selected = selectedValues.indexOf(option.value) > -1);
      }
    }
  }
  toggleOptionSelected(value, selected) {
    let selectedOptionStatus = this.optionStatusList.find(option => option.value == value);
    selectedOptionStatus.selected = selected;
    let selectedValues = this.optionStatusList.filter(option => option.selected).map(option => option.value);
    this.state.value = selectedValues;
    this.triggerOnChange();
  }
  triggerOnChange() {
    this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.state.value);
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-checkbox-group"
    }, this.optionStatusList.map((option, idx) => {
      let LabelCp = option.LabelCp,
        WrapperCp = option.WrapperCp;
      let component = /*#__PURE__*/_react.default.createElement(_checkbox.default, {
        key: option.value,
        selected: option.selected,
        value: option.value,
        disabled: option.disabled,
        onChange: option.onChange
      }, LabelCp ? /*#__PURE__*/_react.default.createElement(LabelCp, null) : option.label);
      return WrapperCp ? /*#__PURE__*/_react.default.createElement(WrapperCp, {
        key: option.value,
        component: component
      }) : component;
    }));
  }
}
exports.CheckboxGroup_DT = CheckboxGroup_DT;
class CheckboxGroup_CP extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    // console.log(this);

    this.childInstanceList = [];
    this.childInstanceMap = new _anyMap.default();

    // this.props.__injectInstance__ && this.props.__injectInstance__()
  }
  __parentInjectChange__() {
    this.state.value = [];
    // this.childInstanceMap
    let values = this.childInstanceMap.getKeys();
    this.state.value = values.filter(value => !!this.childInstanceMap.get(value).state.selected);
    // console.log(this.state.value);

    this.triggerOnChange();
    this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ == 'function' && this.props.__parentInjectChange__(this.state.value);
  }
  injectCheckboxChildren(children) {
    // var childInstanceInject = childInstance => this.childInstanceList.push(childInstance);

    let injectedCheckboxChildren = (0, _utils.updateExtendNestedChildren)(children, childEle => childEle.type == _checkbox.default, (childEle, idx) => {
      return {
        __injectInstance__: instance => {
          this.childInstanceMap.set(childEle.props.value, instance);
        },
        selected: this.props.value && this.props.value.indexOf(childEle.props.value) > -1,
        __parentInjectChange__: () => this.__parentInjectChange__()
      };
    });
    return injectedCheckboxChildren;
  }
  triggerOnChange() {
    this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.state.value);
  }
  render() {
    // var children = this.props.children;
    // console.log(this.props.children);

    let children = this.injectCheckboxChildren(this.props.children);
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-checkbox-group"
    }, children);
  }
}
exports.CheckboxGroup_CP = CheckboxGroup_CP;
const CheckboxGroup = function (props) {
  // TODO Switcher
  if (props.options && props.options.length > 0) {
    return /*#__PURE__*/_react.default.createElement(CheckboxGroup_DT, props);
  }
  return /*#__PURE__*/_react.default.createElement(CheckboxGroup_CP, props);
};
var _default = exports.default = CheckboxGroup;
//# sourceMappingURL=checkbox-group.js.map