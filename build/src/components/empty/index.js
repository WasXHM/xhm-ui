"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("../../utils");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const propTypes = {
  icon: _propTypes.default.oneOfType([_propTypes.default.bool, _propTypes.default.string]),
  message: _propTypes.default.string,
  style: _propTypes.default.object
};
class Empty extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    const icon = this.props.icon;
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-empty-wrapper",
      style: this.props.style
    }, !!icon && /*#__PURE__*/_react.default.createElement("i", {
      className: (0, _utils.classes)({
        'iconfont': true,
        icon: typeof icon === 'string',
        'cuicon-a-enptystate': typeof icon === 'boolean'
      })
    }), /*#__PURE__*/_react.default.createElement("span", null, this.props.message || (0, _utils.translate)('NO_DATA')));
  }
}
Empty.propTypes = propTypes;
var _default = exports.default = Empty;
//# sourceMappingURL=index.js.map