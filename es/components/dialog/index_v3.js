import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
import _extends from "@babel/runtime/helpers/esm/extends";
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
import React, { useState, useCallback, useEffect, useRef } from 'react';
import ReactDom from 'react-dom';
import PropTypes from 'prop-types';
import Tw from './../translate';
import Button from './../button';
import { classes } from './../../utils';
import modal from './../../core/modal';

//hooks 改写 component 版本
const propTypes = {
  title: PropTypes.string,
  toggle: PropTypes.bool,
  onCancel: PropTypes.func,
  onClosed: PropTypes.func,
  onConfirm: PropTypes.func,
  confirmEnable: PropTypes.bool,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
  modelId: PropTypes.string,
  id: PropTypes.string,
  className: PropTypes.string,
  modelClassName: PropTypes.string,
  style: PropTypes.object,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
  hideTitleBar: PropTypes.bool,
  hideBarLine: PropTypes.bool,
  hideFooter: PropTypes.bool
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
  const _useState = useState(() => modelId || getDialogModalContainerId()),
    dialogModalContainerId = _useState[0];
  const _useState2 = useState(() => id || getDialogId()),
    dialogId = _useState2[0];
  const _useState3 = useState(propsToggle),
    toggle = _useState3[0],
    setToggle = _useState3[1];
  const _useState4 = useState(null),
    zIndex = _useState4[0],
    setZIndex = _useState4[1];
  const zIndexRef = useRef(zIndex);
  zIndexRef.current = zIndex;
  const firstRenderedRef = useRef(false);
  const onClosedRef = useRef(onClosed);
  onClosedRef.current = onClosed;
  const _useState5 = useState(false),
    startSubmitting = _useState5[0],
    setStartSubmitting = _useState5[1];
  const dialogCancel = useCallback(() => {
    const resultPromise = Promise.resolve(onCancel && typeof onCancel === 'function' ? onCancel() : true);
    resultPromise.then(result => {
      if (result !== false) {
        setToggle(false);
        // onClosed && typeof onClosed === 'function' && onClosed();
      }
    });
  }, [onCancel]);
  const dialogConfirm = useCallback(() => {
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
  useEffect(() => {
    setToggle(propsToggle);
  }, [propsToggle]);
  useEffect(() => {
    if (!zIndexRef.current && toggle) {
      setZIndex(modal.makeZIndex(dialogModalContainerId));
    } else if (!toggle) {
      modal.clearIndex(dialogModalContainerId);
      setZIndex(null);
    }
  }, [dialogModalContainerId, toggle]);
  useEffect(() => {
    if (firstRenderedRef.current && !toggle) {
      const currentOnClosed = onClosedRef.current;
      currentOnClosed && typeof currentOnClosed === 'function' && currentOnClosed();
    }
    firstRenderedRef.current = true;
  }, [toggle]);
  const modelContainer = /*#__PURE__*/React.createElement("div", {
    id: dialogModalContainerId,
    className: classes({
      'xhm-dialog-model': true,
      [props.modelClassName]: !!props.modelClassName,
      active: toggle
    }),
    style: {
      zIndex: zIndex
    }
  }, toggle && /*#__PURE__*/React.createElement("div", {
    id: dialogId,
    className: classes({
      'xhm-dialog': true,
      [className]: !!className
    }),
    style: Object.assign({}, props.style, {})
  }, !hideTitleBar && props.title && /*#__PURE__*/React.createElement("div", {
    className: classes({
      'xhm-dialog-header': true,
      'hide-bar-line': hideBarLine
    })
  }, /*#__PURE__*/React.createElement("span", null, title), /*#__PURE__*/React.createElement("span", {
    className: "xhm-dialog-header-close-icon iconfont cuicon-cancel",
    onClick: dialogCancel
  })), /*#__PURE__*/React.createElement("div", {
    className: "xhm-dialog-content"
  }, children), !hideFooter && /*#__PURE__*/React.createElement("div", {
    className: classes({
      'xhm-dialog-footer': true,
      'with-header': title,
      'hide-bar-line': hideBarLine
    })
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: dialogCancel
  }, /*#__PURE__*/React.createElement(Tw, null, cancelText || 'CANCEL')), /*#__PURE__*/React.createElement(Button, {
    onClick: dialogConfirm,
    type: "primary",
    loading: startSubmitting,
    disabled: confirmEnable === false
  }, /*#__PURE__*/React.createElement(Tw, null, confirmText || 'CONFIRM')))));
  return /*#__PURE__*/ReactDom.createPortal(modelContainer, document.body);
};
Dialog.propTypes = propTypes;
export const useDialog = function (props) {
  let _useState6 = useState(props.toggle),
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
  let renderContent = RenderContent ? typeof RenderContent === 'function' ? /*#__PURE__*/React.createElement(RenderContent, null) : RenderContent : null;
  let dialog = /*#__PURE__*/React.createElement(Dialog, _extends({}, props, {
    toggle: toggle,
    onClosed: close
  }), renderContent);
  return [open, close, dialog];
  // return { open, close, dialog };
};
export const useConfirmDialog = function (props) {
  if (props === void 0) {
    props = {};
  }
  const _useState7 = useState(props),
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
    return /*#__PURE__*/React.createElement("div", {
      className: "xhm-confirm-dialog-content"
    }, title && /*#__PURE__*/React.createElement("div", {
      className: "xhm-confirm-dialog-title"
    }, icon ? icon : /*#__PURE__*/React.createElement("span", {
      className: "info-icon iconfont " + iconName
    }), title), message && /*#__PURE__*/React.createElement("div", {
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
  let renderContent = RenderContent ? typeof RenderContent === 'function' ? /*#__PURE__*/React.createElement(RenderContent, null) : RenderContent : /*#__PURE__*/React.createElement("div", {
    className: "xhm-confirm-dialog-content"
  }, title && /*#__PURE__*/React.createElement("div", {
    className: "xhm-confirm-dialog-title"
  }, icon ? icon : /*#__PURE__*/React.createElement("span", {
    className: "info-icon iconfont " + iconName
  }), title), message && /*#__PURE__*/React.createElement("div", {
    className: "xhm-confirm-dialog-message"
  }, message));
  let dialog = /*#__PURE__*/React.createElement(Dialog, _extends({
    className: "xhm-confirm-dialog",
    hideTitleBar: true,
    hideBarLine: true
  }, confirmProps), renderContent);
  ReactDom.render(dialog, newNode);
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
  let renderContent = RenderContent ? typeof RenderContent === 'function' ? /*#__PURE__*/React.createElement(RenderContent, null) : RenderContent : /*#__PURE__*/React.createElement("div", {
    className: "xhm-confirm-dialog-content"
  }, alertProps.message && /*#__PURE__*/React.createElement("div", {
    className: "xhm-confirm-dialog-message"
  }, alertProps.message));
  let dialog = /*#__PURE__*/React.createElement(Dialog, _extends({
    className: "xhm-confirm-dialog",
    hideFooter: true
  }, alertProps), renderContent);
  ReactDom.render(dialog, newNode);
};
export default Dialog;
//# sourceMappingURL=index_v3.js.map