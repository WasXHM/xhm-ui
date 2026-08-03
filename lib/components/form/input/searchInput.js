"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _utils = require("./../../../utils");
var _index = _interopRequireDefault(require("./index"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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