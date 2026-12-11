"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _utils = require("./../../../utils");
var _index = _interopRequireDefault(require("./index"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
class Textarea extends _index.default {
  classesMap() {
    let classNameMap = {
      'xhm-form-input-wrap': true,
      'xhm-form-textarea-wrap': true,
      invalid: this.state.invalid,
      focus: this.state.focus
    };
    this.props.className && (classNameMap[this.props.className] = true);
    return classNameMap;
  }
  renderCount() {
    if (this.props.maxLength > 0) {
      let currentNum = this.state.value ? this.state.value.length : 0;
      return /*#__PURE__*/_react.default.createElement("span", {
        className: "xhm-form-text-count"
      }, currentNum, "/", this.props.maxLength);
    }
    return null;
  }
  renderInput() {
    return /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement("textarea", {
      className: "custom-scroll-container",
      ref: "iptEle",
      required: true,
      placeholder: this.props.placeholder || this.getDefaultPlaceHolder(),
      defaultValue: this.state.value || '',
      onChange: this.onChange,
      onFocus: e => this.setState({
        focus: true
      }, () => this.triggerOriginEvent('onFocus', e)),
      onBlur: e => this.setState({
        focus: false
      }, () => this.triggerOriginEvent('onBlur', e))
    }), this.renderCount());
  }
}
exports.default = Textarea;
//# sourceMappingURL=textarea.js.map