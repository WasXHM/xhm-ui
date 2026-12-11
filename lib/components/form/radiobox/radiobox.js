"use strict";

exports.__esModule = true;
exports.default = exports.RadioboxGroup = void 0;
var _react = _interopRequireWildcard(require("react"));
var _utils = require("./../../../utils");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
class Radiobox extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.selected = !!props.selected;
    this.state.disabled = !!props.disabled;
    this.onSelectValue = this.onSelectValue.bind(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      if ((0, _utils.notNU)(newProps.selected) && newProps.selected !== this.state.selected || (0, _utils.notNU)(newProps.disabled) && newProps.disabled !== this.state.disabled) {
        this.setState({
          selected: newProps.selected,
          disabled: newProps.disabled
        });
      }
    }
  }
  onSelectValue() {
    if (this.state.disabled) {
      return;
    }
    if (this.state.selected) {
      return;
    }
    this.setState({
      selected: true
    }, this.triggerOnSelect);
  }
  triggerOnSelect() {
    this.props.onSelect && typeof this.props.onSelect == 'function' && this.props.onSelect();
    this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ == 'function' && this.props.__parentInjectChange__(true);
  }
  render() {
    let iconClass = '';
    let _this$state = this.state,
      selected = _this$state.selected,
      disabled = _this$state.disabled;
    if (selected) {
      // 选中 - 可选
      iconClass = 'cuicon-selected1';
    } else if (!selected) {
      // 未选中 - 可选
      iconClass = 'cuicon-unselected1';
    }
    disabled && (iconClass = iconClass + ' disabled');
    // console.log(iconClass);

    return /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        'xhm-radiobox': true,
        selected: selected,
        disabled: disabled
      }),
      onClick: this.onSelectValue
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: 'iconfont radio-icon ' + iconClass
    }), /*#__PURE__*/_react.default.createElement("span", {
      className: "xhm-radio-label-content"
    }, this.props.children));
  }
}
class RadioboxGroup extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.value = this.props.value;
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    // console.log('---- UPDATE VALUE ----');
    if (newProps) {
      // console.log('---- UPDATE VALUE ----');
      let newValue = newProps.value;
      if (this.state.value !== newValue) {
        // console.log('---- UPDATE VALUE ----');
        // this.state.value = newValue;
        // let selectedValues = this.state.value || [];
        // this.optionStatusList.map(
        //     option => (option.selected = selectedValues.indexOf(option.value) > -1)
        // );
        this.state.value = newValue;
      }
    }
  }
  __parentInjectChange__(value) {
    // debugger
    this.setState({
      value: value
    }, () => {
      this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ === 'function' && this.props.__parentInjectChange__(this.state.value);
      this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(this.state.value);
    });
  }
  injectRadioboxChildren() {
    let children = this.props.children;
    let injectedChildren = (0, _utils.updateExtendNestedChildren)(children, childEle => childEle.type == Radiobox, (childEle, idx) => {
      return {
        // __injectInstance__: instance => {
        //     this.childInstanceMap.set(childEle.props.value, instance);
        // },
        selected: this.state.value !== undefined && this.state.value !== null && this.state.value === childEle.props.value,
        __parentInjectChange__: value => this.__parentInjectChange__(childEle.props.value)
      };
    });
    return injectedChildren;
  }
  render() {
    let children = this.injectRadioboxChildren();
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-radiobox-group",
      style: this.props.style
    }, children);
  }
}
exports.RadioboxGroup = RadioboxGroup;
var _default = exports.default = Radiobox;
//# sourceMappingURL=radiobox.js.map