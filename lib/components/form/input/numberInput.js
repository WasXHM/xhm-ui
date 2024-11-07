"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _index = _interopRequireDefault(require("./index"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
class NumberInput extends _index.default {
  constructor(props) {
    super(props);
  }
  checkInvalid(value) {
    if (value && this.checkNumberPattern(value)) {
      return {
        invalid: true,
        invalidProp: 'pattern',
        invalidMsg: this.props.patternInvalidMsg || '请输入数字格式'
      };
    } else {
      return _index.default.prototype.checkInvalid.call(this, value);
    }
  }
  checkNumberPattern(value) {
    let invalid = false;
    let pattern = /^[0-9]*([\.][0-9]{1,})?$/;
    // debugger;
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
}
exports.default = NumberInput;
//# sourceMappingURL=numberInput.js.map