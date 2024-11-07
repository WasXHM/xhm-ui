"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactDom = _interopRequireDefault(require("react-dom"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("./../../utils");
var _modal = _interopRequireDefault(require("./../../core/modal"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
/**
    PROPS ----
    toggle:
    mode: 'display' // 'display'模式 - 组件重新渲染; 'visibility'模式 - CSS可见切换
*/
class Modal extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.mode = this.props.mode || 'display';
  }
  render() {
    if (!this.props.toggle && this.props.mode !== 'visibility') {
      this.modelWrapper = null;
    }
    if (this.props.toggle || this.modelWrapper) {
      this.modelWrapper = /*#__PURE__*/_react.default.createElement("div", {
        className: (0, _utils.classes)({
          'model-dimmer-wrapper': true,
          'visibility-hide': !this.props.toggle && this.props.mode === 'visibility'
        }),
        style: {
          zIndex: _modal.default.makeZIndex(this)
        }
      }, /*#__PURE__*/_react.default.createElement("div", {
        className: "model-container"
      }, this.props.children));
    }
    return this.modelWrapper ? /*#__PURE__*/_reactDom.default.createPortal(this.modelWrapper, document.body) : null;
  }
}
Modal.propTypes = {
  toggle: _propTypes.default.bool,
  mode: _propTypes.default.string,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node])
};
var _default = exports.default = Modal;
//# sourceMappingURL=index.js.map