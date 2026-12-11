"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("./../../utils");
var _outsideClickContainer = require("./../../core/outsideClickContainer");
var _appendToBodyElementContainer = require("./../../core/appendToBodyElementContainer");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const propTypes = {
  toggle: _propTypes.default.bool,
  clickOutsideHide: _propTypes.default.bool,
  onOpened: _propTypes.default.func,
  onClosed: _propTypes.default.func,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node])
};
class DropDown extends _react.Component {
  constructor(props) {
    super(props);
    this.eleDomId = (0, _utils.makeRandomID)();
    this.state = {};
    this.state.toggle = !!this.props.toggle;
    this.state.clickOutsideHide = this.props.clickOutsideHide !== false;
    this.close = this.close.bind(this);
  }
  close() {
    // this.state.toggle = false;
    this.setState({
      toggle: false
    }, () => {
      this.props.onClosed && typeof this.props.onClosed === 'function' && this.props.onClosed();
    });
  }
  open() {
    // this.state.toggle = true;
    this.setState({
      toggle: true
    }, () => {
      this.props.onOpened && typeof this.props.onOpened === 'function' && this.props.onOpened();
    });
  }
  toggleDropdown(toggle) {
    if (toggle) {
      setTimeout(() => {
        this.open();
      }, 10);
    } else {
      this.close();
    }
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps && this.state.toggle !== newProps.toggle) {
      this.toggleDropdown(newProps.toggle);
    }
  }
  render() {
    return this.state.toggle ? /*#__PURE__*/_react.default.createElement(_appendToBodyElementContainer.AppendToBodyElementContainer, {
      className: "dropdown-container dropdown-panel-container"
    }, /*#__PURE__*/_react.default.createElement(_outsideClickContainer.OutsideClickContainer, {
      id: this.eleDomId,
      outsideClick: this.close
    }, this.props.children)) : null;
  }
}
DropDown.propTypes = propTypes;
var _default = exports.default = DropDown;
//# sourceMappingURL=index_withSelfToggle.js.map