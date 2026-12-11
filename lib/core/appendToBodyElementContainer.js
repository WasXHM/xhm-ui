"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.AppendToBodyElementContainer = exports.AppendToBodyElement = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireWildcard(require("react"));
var _utils = require("./../utils");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// import { makeRandomID, getAbsolutePos, inheritDomAttr } from './../utils';

const AppendToBodyElement = function (PureComponent) {
  return class AppendToBodyElementComponent extends _react.Component {
    constructor(props) {
      super(props);
      this.J_containerId = (0, _utils.makeRandomID)();
    }
    render() {
      return /*#__PURE__*/_react.default.createElement("div", (0, _extends2.default)({
        id: this.J_containerId
      }, (0, _utils.inheritDomAttr)(this.props)), /*#__PURE__*/_react.default.createElement(PureComponent, this.props));
    }
    UNSAFE_componentWillReceiveProps(newProps) {
      console.log('--- newProps ---');
      console.log(newProps);
      this.removeFromBody();
      setTimeout(() => {
        this.appendToBody();
      }, 0);
    }
    componentDidMount() {
      this.appendToBody();
    }
    componentWillUnmount() {
      this.removeFromBody();
    }
    appendToBody() {
      // let domEle = document.getElementById(this.J_containerId);
      //
      // if (domEle) {
      //     this.originParentEle = domEle.parentNode;
      //     var offset = getAbsolutePos(domEle);
      //     domEle.style.top = offset.top + 'px';
      //     domEle.style.left = offset.left + 'px';
      //
      //     console.log("offset");
      //     console.log(offset)
      //
      //     document.body.appendChild(domEle);
      // }
    }

    // 销毁之前， 还得Append到原来的Dom父节点
    removeFromBody() {
      let domEle = document.getElementById(this.J_containerId);
      if (domEle) {
        domEle.style.top = '';
        domEle.style.left = '';
        this.originParentEle.appendChild(domEle);
      }
    }
  };
};
exports.AppendToBodyElement = AppendToBodyElement;
const AppendToBodyElementContainer = exports.AppendToBodyElementContainer = AppendToBodyElement(function (props) {
  return props && props.children;
});
//# sourceMappingURL=appendToBodyElementContainer.js.map