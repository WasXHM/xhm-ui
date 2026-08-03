"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _utils = require("./../../../utils");
var _index = _interopRequireDefault(require("./index"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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