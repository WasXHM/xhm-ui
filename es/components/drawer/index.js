import _defineProperty from "@babel/runtime/helpers/esm/defineProperty";
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
import React, { Component, useState, useEffect, useMemo } from 'react';
import ReactDom from 'react-dom';
import PropTypes from 'prop-types';
import Tw from './../translate';
import Button from './../button';
import { classes, makeRandomID, generateFixBodyDimmer, removeFixBodyDimmer } from './../../utils';
import Dialog from './../dialog/index_v2';
export default class Drawer extends Dialog {
  constructor(props) {
    super(props);
    this.state = this.state || {};
    this.state.buttonPosition = this.props.buttonPosition || 'bottom';
  }
  manageModelClasses() {
    let classMap = Dialog.prototype.manageModelClasses.call(this);
    return Object.assign({}, classMap, {
      'xhm-drawer-model': true,
      'dimmer-hide': this.props.withDimmer === false
    });
  }
  renderBody() {
    let buttonPosition = this.props.buttonPosition || 'bottom';
    return /*#__PURE__*/React.createElement("div", {
      className: classes({
        'xhm-drawer': true,
        'align-right': !this.props.align || this.props.align === 'right',
        [this.props.className]: true
      }),
      style: this.props.style
    }, (this.props.title || buttonPosition === 'top') && /*#__PURE__*/React.createElement("div", {
      className: "xhm-drawer-header"
    }, /*#__PURE__*/React.createElement("span", null, this.props.title), buttonPosition === 'top' && /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Button, {
      onClick: this.dialogCancel
    }, /*#__PURE__*/React.createElement(Tw, null, this.props.cancelText || 'CANCEL')), /*#__PURE__*/React.createElement(Button, {
      onClick: this.dialogConfirm,
      type: "primary",
      loading: this.state.startSubmitting,
      disabled: this.props.confirmEnable === false
    }, /*#__PURE__*/React.createElement(Tw, null, this.props.confirmText || 'CONFIRM')))), /*#__PURE__*/React.createElement("div", {
      className: "xhm-drawer-content"
    }, this.props.children), buttonPosition === 'bottom' && /*#__PURE__*/React.createElement("div", {
      className: classes({
        'xhm-drawer-footer': true,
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
}
Drawer.propTypes = _objectSpread(_objectSpread({}, Dialog.propTypes), {}, {
  buttonPosition: PropTypes.oneOf(['top', 'bottom']),
  withDimmer: PropTypes.bool,
  align: PropTypes.string,
  style: PropTypes.object,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string
});

//
// const propTypes = {
//     title: PropTypes.string,
//     toggle: PropTypes.bool,
//     parentAsContainer: PropTypes.bool,
//     clickOutsideHide: PropTypes.bool,
//     onOpened: PropTypes.func,
//     onClosed: PropTypes.func,
//     onConfirm: PropTypes.func,
//     children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node])
// };
//
//
//
// function Drawer (props) {
//     let [ toggle, setToggle ] = useState(props.toggle);
//
//     useEffect(function () {
//         !!props.toggle !== toggle && setToggle(!!props.toggle);
//     }, [ props.toggle ]);
//
//     let dimmerContainer = useMemo(function () {
//         let dimmerDom = generateFixBodyDimmer();
//         return dimmerDom;
//     }, []);
//
//     useEffect(function () {
//         return function () { removeFixBodyDimmer(dimmerContainer); }
//     }, []);
//
//     dimmerContainer.style.display = 'none';
//     if (toggle) {
//         dimmerContainer.style.display = 'block';
//         if (props.withDimmer) {
//             dimmerContainer.style.height = '100%';
//         }
//     }
//
//     return toggle && ReactDom.createPortal(<div>{props.children}</div>, dimmerContainer);
// }
//
// Drawer.propTypes = propTypes;

// export default Drawer;
//# sourceMappingURL=index.js.map