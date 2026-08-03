"use strict";

exports.__esModule = true;
exports.default = exports.RadioboxGroup = void 0;
var _react = _interopRequireWildcard(require("react"));
var _utils = require("./../../../utils");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
    let {
      selected,
      disabled
    } = this.state;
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