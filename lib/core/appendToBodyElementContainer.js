"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.AppendToBodyElementContainer = exports.AppendToBodyElement = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireWildcard(require("react"));
var _utils = require("./../utils");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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