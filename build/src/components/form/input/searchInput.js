"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _utils = require("./../../../utils");
var _index = _interopRequireDefault(require("./index"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
class SearchInput extends _index.default {
  constructor(props) {
    super(props);
  }
  onChange(event) {
    this.state.value = event.target.value;
    let invalidInfo = this.checkInvalid();
    this.state = Object.assign(this.state, invalidInfo);
    this.setState(this.state, () => {
      if (this.props.debounce) {
        window.clearTimeout(this.debounceFlag);
        this.debounceFlag = window.setTimeout(() => {
          this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.state.value);
          this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ == 'function' && this.props.__parentInjectChange__(this.state.value);
        }, 400);
      } else {
        this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.state.value);
        this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ == 'function' && this.props.__parentInjectChange__(this.state.value);
      }
    });
  }
  classesMap() {
    let superMap = _index.default.prototype.classesMap.call(this);
    superMap['xhm-form-search-input-wrap'] = true;
    return superMap;
  }
  getDefaultPlaceHolder() {
    return (0, _utils.translate)('SEARCH');
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)(this.classesMap()),
      style: this.props.style
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "iconfont cuicon-search"
    }), this.renderInput(), this.renderInvalid());
  }
}
exports.default = SearchInput;
//# sourceMappingURL=searchInput.js.map