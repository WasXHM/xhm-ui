"use strict";

exports.__esModule = true;
exports.default = exports.RadioboxGroup = void 0;
var _react = _interopRequireWildcard(require("react"));
var _utils = require("./../../utils");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
/**
    PROPS:
    selected: 是否选中
    value: 选择值内容
    disabled: 不可用状态
    onChange: 点击选中回调
*/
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
      if (newProps.selected !== this.state.selected || newProps.disabled !== this.state.disabled) {
        this.state.selected = newProps.selected;
        this.state.disabled = newProps.disabled;
        this.setState({
          selected: this.state.selected,
          disabled: this.state.disabled
        });
      }
    }
  }
  onSelectValue() {
    !this.state.disabled && this.triggerOnSelect();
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
    console.log(iconClass);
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
  triggerOnSelect() {
    this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.props.value);
  }
}

/**
    PROPS:
    value: 选中的内容
    disabled: 不可用状态
    onChange: 改变选中回调
*/
class RadioboxGroup extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.value = this.props.value;
    this.state.disabled = this.props.disabled;
    this.updateSelectedValue = this.updateSelectedValue.bind(this);
    this.children = this.generateRadioboxes();
  }
  updateSelectedValue(value) {
    this.state.value = value;
    this.setState({
      value: this.state.value
    }, () => {
      this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.state.value);
      this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ == 'function' && this.props.__parentInjectChange__(this.state.value);
    });
  }
  generateRadioboxes() {
    let children = this.props.children || [];
    children = (0, _utils.extendNestedChildren)(children, childEle => childEle.type == Radiobox, (childEle, idx) => {
      let eleProps = Object.assign({}, childEle.props || {});
      let eleOnSelectChange = eleProps.onChange;
      eleProps.onChange = value => {
        eleOnSelectChange && typeof eleOnSelectChange == 'function' && eleOnSelectChange(value);
        this.updateSelectedValue(value);
      };
      eleProps.key = eleProps.key || idx;
      let wrapperedChildEle = /*#__PURE__*/_react.default.cloneElement(childEle, eleProps);
      return wrapperedChildEle;
    });
    return children;
  }
  updateRadioboxes() {
    let children = this.children || [];
    children = (0, _utils.extendNestedChildren)(children, childEle => childEle.type == Radiobox, (childEle, idx) => {
      let eleProps = Object.assign({}, childEle.props || {});
      eleProps.selected = this.state.value ? this.state.value == eleProps.value : eleProps.selected;
      eleProps.key = eleProps.key || idx;
      let wrapperedChildEle = /*#__PURE__*/_react.default.cloneElement(childEle, eleProps);
      return wrapperedChildEle;
    });
    this.children = children;
    return children;
  }
  render() {
    this.updateRadioboxes();
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-radiobox-group"
    }, this.children);
  }
}
exports.RadioboxGroup = RadioboxGroup;
var _default = exports.default = Radiobox;
//# sourceMappingURL=radiobox.js.map