"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _utils = require("./../../../utils");
var _messagePortal = _interopRequireDefault(require("./messagePortal"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const EnterCharCode = 13;
class Input extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.value = this.props.value;
    this.state.require = this.props.require;
    this.state.disabled = !!this.props.disabled;
    this.state.readonly = !!this.props.readonly;
    this.state.invalid = false;
    this.state.invalidProp = null;
    this.state.invalidMsg = null;
    this.onChange = this.onChange.bind(this);
    this.triggerKeyPress = this.triggerKeyPress.bind(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      if ((0, _utils.notNU)(newProps.value) && newProps.value !== this.state.value) {
        this.updateState(newProps.value, true);
      }
      if ((0, _utils.notNU)(newProps.disabled) && typeof newProps.disabled === 'boolean' && newProps.disabled !== this.state.disabled) {
        this.setState({
          disabled: !!newProps.disabled
        });
      }
    }
  }
  onChange(event) {
    if (this.state.disabled) {
      return;
    }
    this.updateState(event.target.value);
  }
  checkInvalid(value) {
    // value = value;

    let invalid = false,
      invalidProp = '',
      invalidMsg = '';
    if (this.checkRequire(value)) {
      invalid = true;
      invalidProp = 'require';
      invalidMsg = this.props.invalidMsg || 'Should Not Be Empty !!';
    } else if (this.checkMinLength(value)) {
      invalid = true;
      invalidProp = 'minLength';
      invalidMsg = "\u957F\u5EA6\u4E0D\u5F97\u5C0F\u4E8E" + this.props.minLength + "\u4E2A\u5B57\u7B26";
    } else if (this.checkMaxLength(value)) {
      invalid = true;
      invalidProp = 'maxLength';
      invalidMsg = "\u957F\u5EA6\u4E0D\u5F97\u8D85\u8FC7" + this.props.maxLength + "\u4E2A\u5B57\u7B26";
    } else if (this.checkPattern(value)) {
      invalid = true;
      invalidProp = 'pattern';
      invalidMsg = this.props.patternInvalidMsg || '格式不符合';
    }
    let invalidInfo = {
      invalid,
      invalidProp,
      invalidMsg
    };
    return invalidInfo;
  }
  updateState(value, fromProps) {
    let require = !!this.state.require;
    let invalidInfo = this.checkInvalid(value);
    let invalid = invalidInfo.invalid;
    let invalidProp = invalidInfo.invalidProp;
    let invalidMsg = invalidInfo.invalidMsg;

    // console.log(value)
    // console.log(invalidInfo)

    this.setState({
      value,
      invalid,
      invalidProp,
      invalidMsg
    }, !fromProps ? () => {
      this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.state.value, invalidInfo);
      this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ == 'function' && this.props.__parentInjectChange__(this.state.value, invalidInfo);
    } : null);
  }
  getInvalidInfo() {
    let _this$state = this.state,
      invalid = _this$state.invalid,
      invalidProp = _this$state.invalidProp,
      invalidMsg = _this$state.invalidMsg;
    if ((0, _utils.notNU)(this.props.invalid)) {
      invalid = !!this.props.invalid;
      invalidProp = '';
      if ((0, _utils.notNU)(this.props.invalidMsg)) {
        invalidMsg = this.props.invalidMsg;
      }
    }
    return {
      invalid,
      invalidProp,
      invalidMsg
    };
  }
  checkPattern(value) {
    let invalid = false;
    let pattern = this.props.pattern;
    if (pattern) {
      if (typeof pattern === 'string') {
        //     debugger
        pattern = new RegExp(pattern);
      }
      // debugger
      let matched = pattern.test(value);
      invalid = !matched;
    }
    return invalid;
  }
  checkMaxLength(value) {
    let invalid = false;
    let maxLength = parseInt(this.props.maxLength);
    if (!Number.isNaN(maxLength)) {
      return value.length > maxLength;
    }
    return false;
  }
  checkMinLength(value) {
    let invalid = false;
    let minLength = parseInt(this.props.minLength);
    if (!Number.isNaN(minLength)) {
      return value.length < minLength;
    }
    return false;
  }
  checkRequire(value) {
    if (this.props.require) {
      return !value;
    }
    return false;
  }
  classesMap() {
    let invalidInfo = this.getInvalidInfo();
    let classNameMap = {
      'xhm-form-input-wrap': true,
      invalid: invalidInfo.invalid,
      focus: this.state.focus,
      disabled: this.state.disabled,
      [this.props.size]: true
    };
    this.props.className && (classNameMap[this.props.className] = true);
    return classNameMap;
  }
  getDefaultPlaceHolder() {
    return '';
  }
  renderInput() {
    return /*#__PURE__*/_react.default.createElement("input", {
      ref: "iptEle",
      type: this.props.type || 'text',
      required: typeof this.props.required === "boolean" ? this.props.required : true,
      placeholder: this.props.placeholder || this.getDefaultPlaceHolder(),
      disabled: this.state.disabled,
      readOnly: this.state.readonly,
      value: this.state.value || '',
      onChange: this.onChange,
      onFocus: e => {
        e.persist && typeof e.persist === 'function' && e.persist();
        this.setState({
          focus: true
        }, () => this.triggerOriginEvent('onFocus', e));
      },
      onBlur: e => {
        e.persist && typeof e.persist === 'function' && e.persist();
        this.setState({
          focus: false
        }, () => this.triggerOriginEvent('onBlur', e));
      },
      onKeyPress: this.triggerKeyPress
    });
  }
  renderInvalid() {
    let invalidInfo = this.getInvalidInfo();
    return invalidInfo.invalid && invalidInfo.invalidMsg && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-invalid-msg"
    }, invalidInfo.invalidMsg);
    // return invalidInfo.invalid && invalidInfo.invalidMsg && <MessagePortal
    //     handler={this.iptEle}
    //     visible={true}
    //     className="xhm-popup-invalid-msg"
    // >{invalidInfo.invalidMsg}</MessagePortal>;
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)(this.classesMap()),
      style: this.props.style
    }, this.renderInput(), this.renderInvalid());
  }
  componentDidMount() {
    // console.log(this.refs.iptEle)
    this.iptEle = this.refs && this.refs.iptEle;
    if (this.props.autoFocus) {
      this.iptEle.focus && this.iptEle.focus();
    }
  }
  triggerKeyPress(e) {
    // console.log(this.state.value);
    // // debugger
    this.triggerOriginEvent('onKeyPress', e);
    if (e.charCode === EnterCharCode) {
      this.props.onEnter && typeof this.props.onEnter === 'function' && this.props.onEnter(this.state.value || '');
    }
  }
  triggerOriginEvent(eventKey, e) {
    // debugger
    this.props[eventKey] && typeof this.props[eventKey] === 'function' && this.props[eventKey](e);
  }
}
exports.default = Input;
//# sourceMappingURL=index.js.map