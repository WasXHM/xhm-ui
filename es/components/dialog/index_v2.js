import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
import _extends from "@babel/runtime/helpers/esm/extends";
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
import React, { Component, useState } from 'react';
import ReactDom from 'react-dom';
import PropTypes from 'prop-types';
import Tw from './../translate';
import Button from './../button';
import { classes } from './../../utils';
import modal from './../../core/modal';
const propTypes = {
  title: PropTypes.string,
  toggle: PropTypes.bool,
  onCancel: PropTypes.func,
  onClosed: PropTypes.func,
  onConfirm: PropTypes.func,
  confirmEnable: PropTypes.bool,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
  className: PropTypes.string
};
class Dialog extends Component {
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
        let zIndex = newProps.toggle && !this.state.zIndex ? modal.makeZIndex(this) : this.state.zIndex;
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
    return /*#__PURE__*/React.createElement("div", {
      className: classes({
        'xhm-dialog': true,
        [this.props.className]: true
      })
    }, this.props.title && /*#__PURE__*/React.createElement("div", {
      className: "xhm-dialog-header"
    }, /*#__PURE__*/React.createElement("span", null, this.props.title), /*#__PURE__*/React.createElement("span", {
      className: "xhm-dialog-header-close-icon iconfont cuicon-cancel",
      onClick: this.dialogCancel
    })), /*#__PURE__*/React.createElement("div", {
      className: "xhm-dialog-content"
    }, this.props.children), /*#__PURE__*/React.createElement("div", {
      className: classes({
        'xhm-dialog-footer': true,
        'with-header': this.props.title
      })
    }, /*#__PURE__*/React.createElement(Button, {
      onClick: this.dialogCancel
    }, /*#__PURE__*/React.createElement(Tw, null, this.props.cancelText || 'CANCEL')), /*#__PURE__*/React.createElement(Button, {
      onClick: this.dialogConfirm,
      type: "primary",
      loading: this.state.startSubmitting,
      disabled: this.props.confirmEnable === false
    }, /*#__PURE__*/React.createElement(Tw, null, this.props.confirmText || 'CONFIRM'))));
  }
  render() {
    // !this.state.toggle && modal.clearIndex(this);
    // debugger
    let modelContainer = /*#__PURE__*/React.createElement("div", {
      id: this.dialogModalContainerId,
      className: classes(this.manageModelClasses()),
      style: {
        zIndex: this.state.zIndex
      }
    }, this.state.toggle && this.renderBody());
    return /*#__PURE__*/ReactDom.createPortal(modelContainer, document.body);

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
export const useDialog = function (props) {
  let _useState = useState(props.toggle),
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
  let dialog = /*#__PURE__*/React.createElement(Dialog, _extends({}, props, {
    toggle: toggle,
    onClosed: close
  }), RenderContent && /*#__PURE__*/React.createElement(RenderContent, null));
  return [open, close, dialog];
  // return { open, close, dialog };
};
export const useConfirmDialog = function (props) {
  if (props === void 0) {
    props = {};
  }
  const _useState2 = useState(props),
    confirmData = _useState2[0],
    setConfirmData = _useState2[1];
  const title = confirmData.title,
    message = confirmData.message;
  const _useDialog = useDialog(_objectSpread(_objectSpread({}, confirmData), {}, {
      render: function () {
        return /*#__PURE__*/React.createElement("div", {
          className: "xhm-confirm-dialog-content"
        }, title && /*#__PURE__*/React.createElement("div", {
          className: "xhm-confirm-dialog-title"
        }, /*#__PURE__*/React.createElement("span", {
          className: "info-icon iconfont cuicon-info"
        }), title), message && /*#__PURE__*/React.createElement("div", {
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
export default Dialog;
//# sourceMappingURL=index_v2.js.map