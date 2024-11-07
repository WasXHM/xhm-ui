"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("./../../utils");
var _outsideClickContainer = require("./../../core/outsideClickContainer");
var _appendToBodyElementContainer = require("./../../core/appendToBodyElementContainer");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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