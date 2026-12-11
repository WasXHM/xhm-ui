"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.useDialog = exports.useConfirmDialog = exports.default = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _button = _interopRequireDefault(require("./../button"));
var _utils = require("./../../utils");
var _modal = _interopRequireDefault(require("./../../core/modal"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const propTypes = {
  title: _propTypes.default.string,
  toggle: _propTypes.default.bool,
  onCancel: _propTypes.default.func,
  onClosed: _propTypes.default.func,
  onConfirm: _propTypes.default.func,
  confirmEnable: _propTypes.default.bool,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]),
  className: _propTypes.default.string
};
class Dialog extends _react.Component {
  constructor(props) {
    super(props);
    this.dialogModalContainerId = this.getDialogModalContainerId();
    this.state = {
      title: this.props.title,
      toggle: !!this.props.toggle,
      startSubmitting: false
    };
    this.dialogCancel = this.dialogCancel.bind(this);
    this.dialogConfirm = this.dialogConfirm.bind(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      if (newProps.toggle !== this.state.toggle) {
        // this.state.toggle = newProps.toggle;
        this.setState({
          toggle: newProps.toggle
        });
      }
    }
  }
  componentDidMount() {
    let modalDom = document.getElementById(this.dialogModalContainerId);

    // console.log(modalDom);

    document.body.appendChild(modalDom);
  }
  componentWillUnmount() {
    let modalDom = document.getElementById(this.dialogModalContainerId);
    modalDom && document.body.removeChild(modalDom);
  }
  dialogCancel() {
    let resultPromise = Promise.resolve(this.props.onCancel && typeof this.props.onCancel === 'function' ? this.props.onCancel() : true);
    resultPromise.then(result => {
      if (result !== false) {
        // this.state.toggle = false;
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
      // this.state.startSubmitting = true;
      return this.setState({
        startSubmitting: true
      }, () => {
        let resultPromise = Promise.resolve(this.props.onConfirm && typeof this.props.onConfirm === 'function' ? this.props.onConfirm() : true);
        resultPromise.then(result => {
          if (result !== false) {
            // this.state.toggle = false;
            // this.state.startSubmitting = false;
            this.setState({
              toggle: false,
              startSubmitting: false
            }, () => {
              this.props.onClosed && typeof this.props.onClosed === 'function' && this.props.onClosed();
            });
          }
        });
      });
    }
  }
  render() {
    !this.state.toggle && _modal.default.clearIndex(this);
    return /*#__PURE__*/_react.default.createElement("div", {
      id: this.dialogModalContainerId,
      className: (0, _utils.classes)({
        'xhm-dialog-model': true,
        active: this.state.toggle
      }),
      style: {
        zIndex: this.state.toggle && _modal.default.makeZIndex(this)
      }
    }, this.state.toggle && /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        'xhm-dialog': true,
        [this.props.className]: true
      })
    }, this.state.title && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-dialog-header"
    }, /*#__PURE__*/_react.default.createElement("span", null, this.state.title), /*#__PURE__*/_react.default.createElement("span", {
      className: "xhm-dialog-header-close-icon iconfont cuicon-cancel",
      onClick: this.dialogCancel
    })), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-dialog-content"
    }, this.props.children), /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        'xhm-dialog-footer': true,
        'with-header': this.state.title
      })
    }, /*#__PURE__*/_react.default.createElement(_button.default, {
      onClick: this.dialogCancel
    }, "\u53D6\u6D88"), /*#__PURE__*/_react.default.createElement(_button.default, {
      onClick: this.dialogConfirm,
      type: "primary",
      loading: this.state.startSubmitting,
      disabled: this.props.confirmEnable === false
    }, "\u786E\u8BA4"))));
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
  let _useState = (0, _react.useState)(false),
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
  let dialog = /*#__PURE__*/_react.default.createElement(Dialog, (0, _extends2.default)({
    toggle: toggle
  }, props, {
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
  let _useState2 = (0, _react.useState)({}),
    confirmData = _useState2[0],
    setConfirmData = _useState2[1];
  let defaultTitle = props.title;
  let defaultMessage = props.message || '';
  let defaultOnConfirm = props.onConfirm;
  let title = confirmData.title || defaultTitle;
  let message = confirmData.message || defaultMessage;
  let onConfirm = confirmData.onConfirm || defaultOnConfirm;
  let _useDialog = useDialog({
      onConfirm: onConfirm,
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
    }),
    open = _useDialog[0],
    close = _useDialog[1],
    confirmDialog = _useDialog[2];
  let confirmOpen = function (data) {
    data && setConfirmData(data);
    return open();
  };
  return [confirmOpen, close, confirmDialog];
};
exports.useConfirmDialog = useConfirmDialog;
var _default = exports.default = Dialog;
//# sourceMappingURL=index.js.map