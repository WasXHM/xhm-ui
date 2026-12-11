"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactDom = _interopRequireDefault(require("react-dom"));
var _propTypes = _interopRequireDefault(require("prop-types"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const MARK_COUNTS = 100;

/**
*** config 配置 全部非必填 ***
{
    content: 'XHM', // 文本内容
    fontSize: '16px', // 字体大小
    opacity: 0.5, // 透明度
    rotate: '-10', // 偏转角度
    color: '#ADADAD', // 字体颜色
    modalId: 'J_waterMarkModalByXHMAndDHL' // 浮层DomId
}
*/

/**
*** props 全部非必填 ***
{
    content: 'XHM', // 文本内容
    id: 'J_waterMarkModalByXHMAndDHL' // 浮层DomId
    rotate: '-10', // 偏转角度
    style: {
        fontSize: '16px', // 字体大小
        opacity: 0.5, // 透明度
        color: '#ADADAD', // 字体颜色
    }

}
*/

class WaterMark extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {
      content: props.content
    };
  }
  renderMarkContents() {
    let markContents = [];
    for (let i = 0; i < MARK_COUNTS; i++) {
      markContents.push(/*#__PURE__*/_react.default.createElement("span", {
        key: i,
        className: "water-mark-content"
      }, /*#__PURE__*/_react.default.createElement("span", {
        className: "water-mark-txt"
      }, this.state.content)));
    }
    return markContents;
  }
  render() {
    // let modelId = this.props.modelId || 'J_waterMarkModalByXHMAndDHL';
    let props = this.props || {};
    let style = props.styles || {};
    window.waterMark({
      content: props.content,
      modelId: props.id,
      rotate: props.rotate,
      fontSize: style.fontSize || props.fontSize,
      opacity: style.opacity || props.opacity,
      color: style.color || props.color
    });

    // if (!document.getElementById(modelId)) {
    //     return ReactDom.createPortal(
    //         <div id={modelId} className="water-mark-modal">{this.renderMarkContents()}</div>,
    //         document.body
    //     );
    // }
    return null;
  }
}
WaterMark.propTypes = {
  content: _propTypes.default.string
};
var _default = exports.default = WaterMark;
//# sourceMappingURL=index.js.map