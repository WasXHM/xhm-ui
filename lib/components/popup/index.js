"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactDom = _interopRequireDefault(require("react-dom"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("../../utils");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const PopupPortalPropTypes = {
  id: _propTypes.default.string,
  handler: _propTypes.default.object,
  onMouseEnter: _propTypes.default.func,
  onMouseLeave: _propTypes.default.func,
  visible: _propTypes.default.bool,
  offset: _propTypes.default.object,
  children: _propTypes.default.node.isRequired,
  className: _propTypes.default.string,
  overlayClassName: _propTypes.default.string,
  overlayStyle: _propTypes.default.object
};
const EdgeRightOffset = 8; // 边缘偏移量

class PopupPortal extends _react.Component {
  constructor(props) {
    super(props);
  }
  componentDidUpdate() {
    this.adujstLayout();
  }
  componentDidMount() {
    this.adujstLayout();
    // setTimeout(() => { this.adujstLayout(); }, 1000);
  }
  adujstLayout() {
    let domInstance = document.getElementById(this.props.id);
    let handlerEle = this.props.handler;
    let offset = this.props.offset;
    if (this.props.visible) {
      if (domInstance && handlerEle) {
        const handlerRect = handlerEle.getBoundingClientRect();
        const _ref = offset || {},
          _ref$top = _ref.top,
          relativeOffsetTop = _ref$top === void 0 ? 2 : _ref$top,
          _ref$left = _ref.left,
          relativeOffsetLeft = _ref$left === void 0 ? 0 : _ref$left;
        // const top = handlerRect.bottom + relativeOffsetTop + 'px';
        // const left = handlerRect.left + relativeOffsetLeft + 'px';

        let docScrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        let docScrollLeft = document.documentElement.scrollLeft || document.body.scrollLeft;
        let topPix = handlerRect.bottom + docScrollTop + relativeOffsetTop;
        let leftPix = handlerRect.left + docScrollLeft + relativeOffsetLeft;
        let portalRect = domInstance.getBoundingClientRect();
        let portalRight = leftPix + portalRect.width;
        let containerRect = document.body.getBoundingClientRect();
        let containerRight = containerRect.right;
        if (portalRight > containerRight) {
          leftPix = handlerRect.left + relativeOffsetLeft - (portalRight - containerRight);
          leftPix = leftPix - EdgeRightOffset;
        }
        domInstance.style.top = topPix + 'px';
        domInstance.style.left = leftPix + 'px';
      }
    }
  }
  render() {
    let handlerEle = this.props.handler;
    if (!handlerEle) {
      return null;
    }
    let handlerRect = handlerEle.getBoundingClientRect();
    let relativeOffsetTop = (this.props.offset || {}).top || 2;
    let relativeOffsetLeft = (this.props.offset || {}).left || 0;
    let top = handlerRect.bottom + relativeOffsetTop + 'px';
    let left = handlerRect.left + relativeOffsetLeft + 'px';
    return /*#__PURE__*/_reactDom.default.createPortal(/*#__PURE__*/_react.default.createElement("div", {
      id: this.props.id,
      onMouseEnter: this.props.onMouseEnter,
      onMouseLeave: this.props.onMouseLeave,
      className: (0, _utils.classes)({
        'xhm-popup-portal': true,
        [this.props.overlayClassName]: !!this.props.overlayClassName
      }),
      style: Object.assign({}, {
        // position: 'absolute',
        top: top,
        left: left,
        display: this.props.visible ? 'block' : 'none'
      }, this.props.overlayStyle)
    }, this.props.children), document.body);
  }
}
PopupPortal.propTypes = PopupPortalPropTypes;
class Popup extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.visible = false;
    this.eleDomId = (0, _utils.makeRandomID)();
    this.triggerHanlderEnter = this.triggerHanlderEnter.bind(this);
    this.triggerHanlderLeave = this.triggerHanlderLeave.bind(this);
    this.triggerPopupEnter = this.triggerPopupEnter.bind(this);
    this.triggerPopupLeave = this.triggerPopupLeave.bind(this);
    this.enterPopup = false;
    this.enterHandler = false;
    this.holdDelayTime = this.props.panelHold ? 500 : 10;
  }
  triggerHanlderEnter() {
    this.enterHandler = true;
    setTimeout(() => {
      this.setState({
        visible: true
      });
    }, 10);
  }
  triggerHanlderLeave() {
    this.enterHandler = false;
    setTimeout(() => {
      if (!this.enterPopup && !this.enterHandler) {
        this.setState({
          visible: false
        });
      }
    }, this.holdDelayTime);
  }
  triggerPopupEnter() {
    // debugger
    if (this.props.panelHold) {
      this.enterPopup = true;
      this.setState({
        visible: true
      });
    }
  }
  triggerPopupLeave() {
    this.enterPopup = false;
    setTimeout(() => {
      if (!this.enterPopup && !this.enterHandler) {
        this.setState({
          visible: false
        });
      }
    }, this.holdDelayTime);
  }
  componentDidMount() {
    let currentEleDom = document.getElementById(this.eleDomId);
    if (!currentEleDom) {
      return;
    }
    let triggerEleDom = (0, _utils.getPreBrotherNode)(currentEleDom);
    this.triggerEleDom = triggerEleDom;
    if (this.triggerEleDom) {
      this.triggerEleDom.addEventListener('mouseenter', this.triggerHanlderEnter);
      this.triggerEleDom.addEventListener('mouseleave', this.triggerHanlderLeave);
    }
  }
  componentWillUnmount() {
    if (this.triggerEleDom) {
      this.triggerEleDom.removeEventListener('mouseenter', this.triggerHanlderEnter);
      this.triggerEleDom.removeEventListener('mouseleave', this.triggerHanlderLeave);
    }
  }
  render() {
    let children = this.props.children;
    if (this.portal || !this.portal && this.state.visible) {
      this.portal = /*#__PURE__*/_react.default.createElement(PopupPortal, {
        id: 'J_POPUPPORTAL_' + this.eleDomId,
        visible: this.state.visible,
        offset: this.props.offset,
        onMouseEnter: this.triggerPopupEnter,
        onMouseLeave: this.triggerPopupLeave,
        handler: this.triggerEleDom,
        overlayClassName: this.props.overlayClassName,
        overlayStyle: this.props.overlayStyle
      }, children);
    }
    return /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement("span", {
      id: this.eleDomId,
      style: {
        display: 'none'
      }
    }), this.portal);
  }
}
const propTypes = {
  panelHold: _propTypes.default.bool,
  offset: _propTypes.default.object,
  overlayClassName: _propTypes.default.string,
  overlayStyle: _propTypes.default.object,
  children: _propTypes.default.node.isRequired
};
Popup.propTypes = propTypes;
var _default = exports.default = Popup;
//# sourceMappingURL=index.js.map