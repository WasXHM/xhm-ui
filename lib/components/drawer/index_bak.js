"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _button = _interopRequireDefault(require("./../button"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const propTypes = {
  title: _propTypes.default.string,
  toggle: _propTypes.default.bool,
  parentAsContainer: _propTypes.default.bool,
  clickOutsideHide: _propTypes.default.bool,
  onOpened: _propTypes.default.func,
  onClosed: _propTypes.default.func,
  onConfirm: _propTypes.default.func,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node])
};
class Drawer extends _react.Component {
  constructor(props) {
    super(props);
    this.drawerModalContainerId = this.getDrawerModalContainerId();
    this.state = {
      toggle: this.props.toggle
    };
  }
  getDrawerModalContainerId() {
    let randomId = (Math.random() * 100).toFixed() + '_' + Date.now();
    return 'J_CC_Drawer_' + randomId;
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      this.setState({
        toggle: newProps.toggle
      });
    }
  }
  componentDidMount() {
    if (!this.props.parentAsContainer) {
      let modalDom = document.getElementById(this.drawerModalContainerId);
      document.body.appendChild(modalDom);
    }
  }
  componentWillUnmount() {
    if (!this.props.parentAsContainer) {
      let modalDom = document.getElementById(this.drawerModalContainerId);
      modalDom && document.body.removeChild(modalDom);
    }
  }
  triggerOnOpened() {
    let props = this.props || {};
    props.onOpened && typeof props.onOpened === 'function' && props.onOpened();
  }
  triggerOnClosed() {
    let props = this.props || {};
    props.onClosed && typeof props.onClosed === 'function' && props.onClosed();
  }
  triggerOnConfirm() {
    let props = this.props || {};
    props.onConfirm && typeof props.onConfirm === 'function' && props.onConfirm();
  }
  cancel() {
    this.setState({
      toggle: false
    });
    this.triggerOnClosed();
  }
  confirm() {
    this.setState({
      toggle: false
    });
    this.triggerOnConfirm();
    this.triggerOnClosed();
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      id: this.drawerModalContainerId,
      className: "xhm-drawer",
      style: {
        display: this.state.toggle ? 'block' : 'none'
      }
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "drawer-mask",
      onClick: () => {
        this.props.clickOutsideHide ? this.cancel() : '';
      }
    }), /*#__PURE__*/_react.default.createElement("div", {
      className: "drawer-wrap"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "drawer-header"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "drawer-title"
    }, this.props.title), /*#__PURE__*/_react.default.createElement("div", {
      className: "drawer-btn"
    }, /*#__PURE__*/_react.default.createElement(_button.default, {
      value: "\u53D6\u6D88",
      onClick: () => {
        this.cancel();
      }
    }), /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "primary",
      value: "\u786E\u5B9A",
      onClick: () => {
        this.confirm();
      }
    }))), /*#__PURE__*/_react.default.createElement("div", {
      className: "drawer-content"
    }, this.props.children)));
  }
}
Drawer.propTypes = propTypes;
var _default = exports.default = Drawer;
//# sourceMappingURL=index_bak.js.map