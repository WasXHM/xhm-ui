"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("../../utils");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
    return /*#__PURE__*/React.createElement("div", {
      className: "xhm-empty-wrapper",
      style: this.props.style
    }, !!icon && /*#__PURE__*/React.createElement("i", {
      className: (0, _utils.classes)({
        'iconfont': true,
        icon: typeof icon === 'string',
        'cuicon-a-enptystate': typeof icon === 'boolean'
      })
    }), /*#__PURE__*/React.createElement("span", null, this.props.message || (0, _utils.translate)('NO_DATA')));
  }
}
Empty.propTypes = propTypes;
var _default = exports.default = Empty;
//# sourceMappingURL=index.js.map