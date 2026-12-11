"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("./../../utils");
var _outsideClickContainer = require("./../../core/outsideClickContainer");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// import { AppendToBodyElementContainer } from './../../core/appendToBodyElementContainer';

const propTypes = {
  toggleMode: _propTypes.default.string,
  toggle: _propTypes.default.bool,
  onOpened: _propTypes.default.func,
  onClosed: _propTypes.default.func,
  onOutsideClick: _propTypes.default.func,
  onInsideClick: _propTypes.default.func,
  offset: _propTypes.default.object,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node, _propTypes.default.object])
};
class DropDown extends _react.Component {
  constructor(props) {
    super(props);
    this.eleDomId = (0, _utils.makeRandomID)();
    this.state = {};
    this.state.toggleMode = this.props.toggleMode === 'if' ? 'if' : 'show';
    this.state.toggle = !!this.props.toggle;
    // this.state.clickOutsideHide = this.props.clickOutsideHide !== false;

    this.close = this.close.bind(this);
    this.outsideClick = this.outsideClick.bind(this);
    this.insideClick = this.insideClick.bind(this);
  }
  close() {
    // this.state.toggle = false;
    // this.updateAbsPostion();
    // if (this.state.toggleMode == 'show') {
    //     var style = (inheritDomAttr(this.props) || {}).style || {};
    //     document.getElementById(this.eleDomId).style.display = 'none';
    //     this.props.onClosed && (typeof this.props.onClosed == 'function') && this.props.onClosed();
    //     return false;
    // }
    this.setState({
      toggle: false
    }, () => {
      this.updateAbsPostion();
      this.props.onClosed && typeof this.props.onClosed === 'function' && this.props.onClosed();
      // this.updateAbsPostion();
    });
  }
  open() {
    // this.state.toggle = true;
    // this.updateAbsPostion();
    // if (this.state.toggleMode == 'show') {
    //     var style = (inheritDomAttr(this.props) || {}).style || {};
    //     document.getElementById(this.eleDomId).style.display = (style.display && style.display !== 'none') ? style.display : 'block';
    //     this.props.onOpened && (typeof this.props.onOpened == 'function') && this.props.onOpened();
    //     this.updateAbsPostion();
    //     return true;
    // }
    this.setState({
      toggle: true
    }, () => {
      this.props.onOpened && typeof this.props.onOpened === 'function' && this.props.onOpened();
      this.updateAbsPostion();
    });
  }
  toggleDropdown(toggle) {
    if (toggle) {
      setTimeout(() => {
        this.open();
      }, 10);
    } else {
      // setTimeout(() => {
      this.close();
      // }, 10);
    }
  }
  outsideClick() {
    this.props.onOutsideClick && typeof this.props.onOutsideClick === 'function' && this.props.onOutsideClick(this);
  }
  insideClick() {
    this.props.onInsideClick && typeof this.props.onInsideClick === 'function' && this.props.onInsideClick(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps && this.state.toggle !== newProps.toggle) {
      this.updateAbsPostion(false);
      this.toggleDropdown(newProps.toggle);
    }
  }
  renderShowMode() {
    let style = ((0, _utils.inheritDomAttr)(this.props) || {}).style || {};
    let currentStyle = Object.assign({}, style);
    currentStyle.display = this.state.toggle ? currentStyle.display : 'none';
    return /*#__PURE__*/_react.default.createElement("div", {
      id: this.eleDomId,
      className: "dropdown-container dropdown-panel-container",
      style: currentStyle
    }, /*#__PURE__*/_react.default.createElement(_outsideClickContainer.OutsideClickContainer, {
      id: this.eleDomId + '_container',
      outsideClick: this.outsideClick,
      active: this.state.toggle
    }, this.props.children));
  }
  renderIfMode() {
    return this.state.toggle ? /*#__PURE__*/_react.default.createElement("div", (0, _extends2.default)({
      id: this.eleDomId,
      className: "dropdown-container dropdown-panel-container"
    }, (0, _utils.inheritDomAttr)(this.props)), /*#__PURE__*/_react.default.createElement(_outsideClickContainer.OutsideClickContainer, {
      id: this.eleDomId + '_container',
      outsideClick: this.outsideClick,
      active: this.state.toggle
    }, this.props.children)) : null;
  }
  render() {
    if (this.state.toggleMode === 'show') {
      return this.renderShowMode();
    }
    if (this.state.toggleMode === 'if') {
      return this.renderIfMode();
    }
  }
  componentDidMount() {
    this.updateAbsPostion();
  }
  updateAbsPostion(forceToggle) {
    let domEle = document.getElementById(this.eleDomId);
    let toggle = forceToggle !== null && forceToggle !== undefined ? forceToggle : this.state.toggle;
    if (toggle) {
      console.log(' --- OPEN --- ');
      (0, _utils.receiveDomFromBody)(domEle);
      setTimeout(() => {
        (0, _utils.sendDomToBody)(domEle, this.props.offset);
      }, 0);
    } else {
      console.log(' --- CLOSE --- ');
      (0, _utils.receiveDomFromBody)(domEle);
    }
  }
}
DropDown.propTypes = propTypes;
var _default = exports.default = DropDown;
//# sourceMappingURL=index.js.map