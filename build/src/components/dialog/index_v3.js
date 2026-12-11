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
//hooks 改写 component 版本
const propTypes = {
  title: _propTypes.default.string,
  toggle: _propTypes.default.bool,
  onCancel: _propTypes.default.func,
  onClosed: _propTypes.default.func,
  onConfirm: _propTypes.default.func,
  confirmEnable: _propTypes.default.bool,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]),
  modelId: _propTypes.default.string,
  id: _propTypes.default.string,
  className: _propTypes.default.string,
  modelClassName: _propTypes.default.string,
  style: _propTypes.default.object,
  confirmText: _propTypes.default.string,
  cancelText: _propTypes.default.string,
  hideTitleBar: _propTypes.default.bool,
  hideBarLine: _propTypes.default.bool,
  hideFooter: _propTypes.default.bool
};
function getDialogModalContainerId() {
  let randomId = (Math.random() * 100).toFixed() + '_' + Date.now();
  return 'J_CC_Dialog_Model_' + randomId;
}
function getDialogId() {
  let randomId = (Math.random() * 100).toFixed() + '_' + Date.now();
  return 'J_CC_Dialog_' + randomId;
}
const Dialog = props => {
  let propsToggle = props.toggle,
    confirmEnable = props.confirmEnable,
    title = props.title,
    id = props.id,
    modelId = props.modelId,
    className = props.className,
    onCancel = props.onCancel,
    onConfirm = props.onConfirm,
    onClosed = props.onClosed,
    confirmText = props.confirmText,
    cancelText = props.cancelText,
    children = props.children,
    hideTitleBar = props.hideTitleBar,
    hideBarLine = props.hideBarLine,
    hideFooter = props.hideFooter;
  propsToggle = !!propsToggle;
  const _useState = (0, _react.useState)(() => modelId || getDialogModalContainerId()),
    dialogModalContainerId = _useState[0];
  const _useState2 = (0, _react.useState)(() => id || getDialogId()),
    dialogId = _useState2[0];
  const _useState3 = (0, _react.useState)(propsToggle),
    toggle = _useState3[0],
    setToggle = _useState3[1];
  const _useState4 = (0, _react.useState)(null),
    zIndex = _useState4[0],
    setZIndex = _useState4[1];
  const zIndexRef = (0, _react.useRef)(zIndex);
  zIndexRef.current = zIndex;
  const firstRenderedRef = (0, _react.useRef)(false);
  const onClosedRef = (0, _react.useRef)(onClosed);
  onClosedRef.current = onClosed;
  const _useState5 = (0, _react.useState)(false),
    startSubmitting = _useState5[0],
    setStartSubmitting = _useState5[1];
  const dialogCancel = (0, _react.useCallback)(() => {
    const resultPromise = Promise.resolve(onCancel && typeof onCancel === 'function' ? onCancel() : true);
    resultPromise.then(result => {
      if (result !== false) {
        setToggle(false);
        // onClosed && typeof onClosed === 'function' && onClosed();
      }
    });
  }, [onCancel]);
  const dialogConfirm = (0, _react.useCallback)(() => {
    if (!startSubmitting) {
      setStartSubmitting(true);
      const resultPromise = Promise.resolve(onConfirm && typeof onConfirm === 'function' ? onConfirm() : true);
      resultPromise.then(result => {
        if (result !== false) {
          setToggle(false);
          // onClosed && typeof onClosed === 'function' && onClosed();
        }
        setStartSubmitting(false);
      });
    }
  }, [onConfirm, startSubmitting]);
  (0, _react.useEffect)(() => {
    setToggle(propsToggle);
  }, [propsToggle]);
  (0, _react.useEffect)(() => {
    if (!zIndexRef.current && toggle) {
      setZIndex(_modal.default.makeZIndex(dialogModalContainerId));
    } else if (!toggle) {
      _modal.default.clearIndex(dialogModalContainerId);
      setZIndex(null);
    }
  }, [dialogModalContainerId, toggle]);
  (0, _react.useEffect)(() => {
    if (firstRenderedRef.current && !toggle) {
      const currentOnClosed = onClosedRef.current;
      currentOnClosed && typeof currentOnClosed === 'function' && currentOnClosed();
    }
    firstRenderedRef.current = true;
  }, [toggle]);
  const modelContainer = /*#__PURE__*/_react.default.createElement("div", {
    id: dialogModalContainerId,
    className: (0, _utils.classes)({
      'xhm-dialog-model': true,
      [props.modelClassName]: !!props.modelClassName,
      active: toggle
    }),
    style: {
      zIndex: zIndex
    }
  }, toggle && /*#__PURE__*/_react.default.createElement("div", {
    id: dialogId,
    className: (0, _utils.classes)({
      'xhm-dialog': true,
      [className]: !!className
    }),
    style: Object.assign({}, props.style, {})
  }, !hideTitleBar && props.title && /*#__PURE__*/_react.default.createElement("div", {
    className: (0, _utils.classes)({
      'xhm-dialog-header': true,
      'hide-bar-line': hideBarLine
    })
  }, /*#__PURE__*/_react.default.createElement("span", null, title), /*#__PURE__*/_react.default.createElement("span", {
    className: "xhm-dialog-header-close-icon iconfont cuicon-cancel",
    onClick: dialogCancel
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-dialog-content"
  }, children), !hideFooter && /*#__PURE__*/_react.default.createElement("div", {
    className: (0, _utils.classes)({
      'xhm-dialog-footer': true,
      'with-header': title,
      'hide-bar-line': hideBarLine
    })
  }, /*#__PURE__*/_react.default.createElement(_button.default, {
    onClick: dialogCancel
  }, /*#__PURE__*/_react.default.createElement(_translate.default, null, cancelText || 'CANCEL')), /*#__PURE__*/_react.default.createElement(_button.default, {
    onClick: dialogConfirm,
    type: "primary",
    loading: startSubmitting,
    disabled: confirmEnable === false
  }, /*#__PURE__*/_react.default.createElement(_translate.default, null, confirmText || 'CONFIRM')))));
  return /*#__PURE__*/_reactDom.default.createPortal(modelContainer, document.body);
};
Dialog.propTypes = propTypes;
const useDialog = function (props) {
  let _useState6 = (0, _react.useState)(props.toggle),
    toggle = _useState6[0],
    setToggle = _useState6[1];
  let open = function () {
    setToggle(true);
  };
  let close = function () {
    props.onClosed && typeof props.onClosed === 'function' && props.onClosed();
    setToggle(false);
  };
  let RenderContent = props && props.render;
  let renderContent = RenderContent ? typeof RenderContent === 'function' ? /*#__PURE__*/_react.default.createElement(RenderContent, null) : RenderContent : null;
  let dialog = /*#__PURE__*/_react.default.createElement(Dialog, (0, _extends2.default)({}, props, {
    toggle: toggle,
    onClosed: close
  }), renderContent);
  return [open, close, dialog];
  // return { open, close, dialog };
};
exports.useDialog = useDialog;
const useConfirmDialog = function (props) {
  if (props === void 0) {
    props = {};
  }
  const _useState7 = (0, _react.useState)(props),
    confirmData = _useState7[0],
    setConfirmData = _useState7[1];
  const title = confirmData.title,
    message = confirmData.message,
    cancelText = confirmData.cancelText,
    confirmText = confirmData.confirmText,
    icon = confirmData.icon,
    iconClassName = confirmData.iconClassName;
  let renderContent = confirmData.render || function () {
    let iconName = iconClassName || 'cuicon-Warning32';
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-confirm-dialog-content"
    }, title && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-confirm-dialog-title"
    }, icon ? icon : /*#__PURE__*/_react.default.createElement("span", {
      className: "info-icon iconfont " + iconName
    }), title), message && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-confirm-dialog-message"
    }, message));
  };
  const _useDialog = useDialog(_objectSpread(_objectSpread({
      cancelText,
      confirmText,
      hideTitleBar: true,
      hideBarLine: true,
      className: 'xhm-confirm-dialog'
    }, confirmData), {}, {
      render: renderContent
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
Dialog.confirm = function (props) {
  if (props === void 0) {
    props = {};
  }
  let newNode = document.createElement('DIV');
  document.body.appendChild(newNode);
  const promiseCallbackMap = {};
  const _props = props,
    title = _props.title,
    message = _props.message,
    cancelText = _props.cancelText,
    confirmText = _props.confirmText,
    icon = _props.icon,
    iconClassName = _props.iconClassName;
  const confirmProps = _objectSpread(_objectSpread({}, props), {}, {
    title,
    message,
    cancelText,
    confirmText,
    icon,
    iconClassName,
    toggle: true,
    onConfirm: function () {
      promiseCallbackMap['resolve'] && typeof promiseCallbackMap['resolve'] === 'function' && promiseCallbackMap['resolve']();
    },
    onCancel: function () {
      promiseCallbackMap['reject'] && typeof promiseCallbackMap['reject'] === 'function' && promiseCallbackMap['reject']();
    },
    onClosed: function () {
      document.body.removeChild(newNode);
    }
  });
  let iconName = iconClassName || 'cuicon-Warning32';
  let RenderContent = props && props.render;
  let renderContent = RenderContent ? typeof RenderContent === 'function' ? /*#__PURE__*/_react.default.createElement(RenderContent, null) : RenderContent : /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-confirm-dialog-content"
  }, title && /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-confirm-dialog-title"
  }, icon ? icon : /*#__PURE__*/_react.default.createElement("span", {
    className: "info-icon iconfont " + iconName
  }), title), message && /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-confirm-dialog-message"
  }, message));
  let dialog = /*#__PURE__*/_react.default.createElement(Dialog, (0, _extends2.default)({
    className: "xhm-confirm-dialog",
    hideTitleBar: true,
    hideBarLine: true
  }, confirmProps), renderContent);
  _reactDom.default.render(dialog, newNode);
  return new Promise(function (resolve, reject) {
    promiseCallbackMap['resolve'] = resolve;
    promiseCallbackMap['reject'] = reject;
  });
};
Dialog.alert = function (props) {
  let newNode = document.createElement('DIV');
  document.body.appendChild(newNode);
  const alertProps = _objectSpread(_objectSpread({
    style: {
      maxWidth: '90%'
    }
  }, props), {}, {
    toggle: true,
    onClosed: function () {
      document.body.removeChild(newNode);
    }
  });
  let RenderContent = props && props.render;
  let renderContent = RenderContent ? typeof RenderContent === 'function' ? /*#__PURE__*/_react.default.createElement(RenderContent, null) : RenderContent : /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-confirm-dialog-content"
  }, alertProps.message && /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-confirm-dialog-message"
  }, alertProps.message));
  let dialog = /*#__PURE__*/_react.default.createElement(Dialog, (0, _extends2.default)({
    className: "xhm-confirm-dialog",
    hideFooter: true
  }, alertProps), renderContent);
  _reactDom.default.render(dialog, newNode);
};
var _default = exports.default = Dialog;
//# sourceMappingURL=index_v3.js.map