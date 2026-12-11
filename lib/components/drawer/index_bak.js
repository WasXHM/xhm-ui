"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _button = _interopRequireDefault(require("./../button"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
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