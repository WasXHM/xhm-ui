"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.useDialog = exports.useConfirmDialog = exports.default = void 0;
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireWildcard(require("react"));
var _reactDom = _interopRequireDefault(require("react-dom"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _translate = _interopRequireDefault(require("./../translate"));
var _button = _interopRequireDefault(require("./../button"));
var _utils = require("./../../utils");
var _modal = _interopRequireDefault(require("./../../core/modal"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2.default)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const propTypes = {
  title: _propTypes.default.string,
  toggle: _propTypes.default.bool,
  onCancel: _propTypes.default.func,
  onClosed: _propTypes.default.func,
  onConfirm: _propTypes.default.func,
  confirmEnable: _propTypes.default.bool,
  confirmText: _propTypes.default.string,
  cancelText: _propTypes.default.string,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]),
  className: _propTypes.default.string
};
class Dialog extends _react.Component {
  constructor(props) {
    super(props);
    this.dialogModalContainerId = this.getDialogModalContainerId();
    this.state = {
      toggle: !!this.props.toggle,
      startSubmitting: false,
      zIndex: null
    };
    this.dialogCancel = this.dialogCancel.bind(this);
    this.dialogConfirm = this.dialogConfirm.bind(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      if (newProps.toggle !== this.state.toggle) {
        let zIndex = newProps.toggle && !this.state.zIndex ? _modal.default.makeZIndex(this) : this.state.zIndex;
        this.setState({
          toggle: newProps.toggle,
          zIndex: zIndex
        });
      }
    }
  }
  dialogCancel() {
    let resultPromise = Promise.resolve(this.props.onCancel && typeof this.props.onCancel === 'function' ? this.props.onCancel() : true);
    resultPromise.then(result => {
      if (result !== false) {
        this.setState({
          toggle: false
        }, () => {
          this.props.onClosed && typeof this.props.onClosed === 'function' && this.props.onClosed();
        });
      }
    });
  }
  dialogConfirm() {
    if (!this.state.startSubmitting) {
      return this.setState({
        startSubmitting: true
      }, () => {
        let resultPromise = Promise.resolve(this.props.onConfirm && typeof this.props.onConfirm === 'function' ? this.props.onConfirm() : true);
        console.log('resultPromise', resultPromise);
        resultPromise.then(result => {
          console.log('result', result);
          if (result !== false) {
            return this.setState({
              toggle: false,
              startSubmitting: false
            }, () => {
              this.props.onClosed && typeof this.props.onClosed === 'function' && this.props.onClosed();
            });
          }
          return this.setState({
            startSubmitting: false
          });
        });
      });
    }
  }

  // renderModelContainer () {
  //     return (
  //         <div
  //             id={this.dialogModalContainerId}
  //             className={classes({ 'xhm-dialog-model': true, active: this.state.toggle })}
  //             style={{ zIndex: this.state.toggle && modal.makeZIndex(this) }}
  //         >
  //         </div>
  //     )
  // }

  manageModelClasses() {
    return {
      'xhm-dialog-model': true,
      active: this.state.toggle
    };
  }
  // manageClasses () {
  //
  // }

  renderBody() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        'xhm-dialog': true,
        [this.props.className]: true
      })
    }, this.props.title && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-dialog-header"
    }, /*#__PURE__*/_react.default.createElement("span", null, this.props.title), /*#__PURE__*/_react.default.createElement("span", {
      className: "xhm-dialog-header-close-icon iconfont cuicon-cancel",
      onClick: this.dialogCancel
    })), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-dialog-content"
    }, this.props.children), /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        'xhm-dialog-footer': true,
        'with-header': this.props.title
      })
    }, /*#__PURE__*/_react.default.createElement(_button.default, {
      onClick: this.dialogCancel
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, this.props.cancelText || 'CANCEL')), /*#__PURE__*/_react.default.createElement(_button.default, {
      onClick: this.dialogConfirm,
      type: "primary",
      loading: this.state.startSubmitting,
      disabled: this.props.confirmEnable === false
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, this.props.confirmText || 'CONFIRM'))));
  }
  render() {
    // !this.state.toggle && modal.clearIndex(this);
    // debugger
    let modelContainer = /*#__PURE__*/_react.default.createElement("div", {
      id: this.dialogModalContainerId,
      className: (0, _utils.classes)(this.manageModelClasses()),
      style: {
        zIndex: this.state.zIndex
      }
    }, this.state.toggle && this.renderBody());
    return /*#__PURE__*/_reactDom.default.createPortal(modelContainer, document.body);

    // return (
    //
    // );
  }
  //
  // <span className="xhm-dialog-cancel-btn" onClick={this.dialogCancel}>
  //   取消
  // </span>
  // <span className="xhm-dialog-confirm-btn" onClick={this.dialogConfirm}>
  //   {this.state.startSubmitting ? 'Submiting...' : '确认'}
  // </span>

  getDialogModalContainerId() {
    let randomId = (Math.random() * 100).toFixed() + '_' + Date.now();
    return 'J_CC_Dialog_' + randomId;
  }
}
Dialog.propTypes = propTypes;
const useDialog = function (props) {
  let _useState = (0, _react.useState)(props.toggle),
    toggle = _useState[0],
    setToggle = _useState[1];
  let open = function () {
    setToggle(true);
  };
  let close = function () {
    props.onClosed && typeof props.onClosed === 'function' && props.onClosed();
    setToggle(false);
  };
  let RenderContent = props && props.render;
  let dialog = /*#__PURE__*/_react.default.createElement(Dialog, (0, _extends2.default)({}, props, {
    toggle: toggle,
    onClosed: close
  }), RenderContent && /*#__PURE__*/_react.default.createElement(RenderContent, null));
  return [open, close, dialog];
  // return { open, close, dialog };
};
exports.useDialog = useDialog;
const useConfirmDialog = function (props) {
  if (props === void 0) {
    props = {};
  }
  const _useState2 = (0, _react.useState)(props),
    confirmData = _useState2[0],
    setConfirmData = _useState2[1];
  const title = confirmData.title,
    message = confirmData.message;
  const _useDialog = useDialog(_objectSpread(_objectSpread({}, confirmData), {}, {
      render: function () {
        return /*#__PURE__*/_react.default.createElement("div", {
          className: "xhm-confirm-dialog-content"
        }, title && /*#__PURE__*/_react.default.createElement("div", {
          className: "xhm-confirm-dialog-title"
        }, /*#__PURE__*/_react.default.createElement("span", {
          className: "info-icon iconfont cuicon-info"
        }), title), message && /*#__PURE__*/_react.default.createElement("div", {
          className: "xhm-confirm-dialog-message"
        }, message));
      }
    })),
    open = _useDialog[0],
    close = _useDialog[1],
    confirmDialog = _useDialog[2];
  const confirmOpen = function (data) {
    data && setConfirmData(data);
    return open();
  };
  return [confirmOpen, close, confirmDialog];
};
exports.useConfirmDialog = useConfirmDialog;
var _default = exports.default = Dialog;
//# sourceMappingURL=index_v2.js.map