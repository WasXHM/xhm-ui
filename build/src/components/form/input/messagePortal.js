"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactDom = _interopRequireDefault(require("react-dom"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("../../../utils");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const PopupPortalPropTypes = {
  handler: _propTypes.default.object,
  visible: _propTypes.default.bool,
  offset: _propTypes.default.object,
  children: _propTypes.default.node.isRequired,
  className: _propTypes.default.string
};
class MessagePortal extends _react.Component {
  constructor(props) {
    super(props);
    this.refreshIntervalFlag = null;
  }
  componentDidMount() {
    let portalEle = this.refs && this.refs.portalEle;
    let handlerEle = this.props.handler;

    // 歪门邪道
    // this.refreshIntervalFlag = setInterval(() => {
    //     if (handlerEle && portalEle) {
    //         let handlerRect = handlerEle.getBoundingClientRect();
    //
    //         let relativeOffsetTop = (this.props.offset || {}).top || 2;
    //         let relativeOffsetLeft = (this.props.offset || {}).left || 0;
    //
    //         let top = handlerRect.bottom + relativeOffsetTop + 'px';
    //         let left = handlerRect.left + relativeOffsetLeft + 'px';
    //
    //         if (portalEle.style.top === top && portalEle.style.left === left) {
    //             return;
    //         }
    //
    //         portalEle.style.top = top;
    //         portalEle.style.left = left;
    //     }
    // }, 100);
  }
  componentWillUnmount() {
    clearInterval(this.refreshIntervalFlag);
  }
  render() {
    let handlerEle = this.props.handler;
    let className = this.props.className || '';
    if (!handlerEle) {
      return null;
    }
    let handlerRect = handlerEle.getBoundingClientRect();
    let relativeOffsetTop = (this.props.offset || {}).top || 2;
    let relativeOffsetLeft = (this.props.offset || {}).left || 0;
    let top = handlerRect.bottom + relativeOffsetTop + 'px';
    let left = handlerRect.left + relativeOffsetLeft + 'px';
    return /*#__PURE__*/_reactDom.default.createPortal(/*#__PURE__*/_react.default.createElement("div", {
      ref: "portalEle",
      className: (0, _utils.classes)({
        [className]: true
      }),
      style: {
        position: 'absolute',
        top: top,
        left: left,
        display: this.props.visible ? 'block' : 'none'
      }
    }, this.props.children), document.body);
  }
}
exports.default = MessagePortal;
//# sourceMappingURL=messagePortal.js.map