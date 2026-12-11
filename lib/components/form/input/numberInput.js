"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _index = _interopRequireDefault(require("./index"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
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