"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.OutsideClickContainer = exports.OutSideClickComponent = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("./../utils");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
function checkTargetInnerParent(target, parent) {
  let result = false;
  while (target && !result) {
    if (target === parent) {
      result = true;
    }
    target = target.parentNode;
  }
  return result;
}
const propTypes = {
  id: _propTypes.default.string,
  active: _propTypes.default.bool,
  outsideClick: _propTypes.default.func,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node])
};
class OutSideClickComponent extends _react.Component {
  constructor(props) {
    super(props);
    this.domRefId = this.props.id || (0, _utils.makeRandomID)();
  }
  componentDidMount() {
    this.outsideClickFunc = e => {
      // 用一个变量存储是为了在 Unmounted 的时候 unbind 这个event
      if (this.props.active) {
        // let containerEle = this.refs[this.domRefId || 'J_containerId'];
        let containerEle = document.getElementById(this.domRefId || 'J_containerId');
        let inner = checkTargetInnerParent(e.target, containerEle);

        // console.log("--- containerEle ---");
        // console.log(containerEle);
        // console.log("--- target ---");
        // console.log(e.target);
        // console.log('IS_INNER: ', inner);

        if (!inner) {
          this.props.outsideClick && typeof this.props.outsideClick === 'function' && this.props.outsideClick();
        }
      }
    };
    document.body.addEventListener('click', this.outsideClickFunc);
  }
  componentWillUnmount() {
    document.body.removeEventListener('click', this.outsideClickFunc);
  }

  // 适用的场景太局限了 - 每次的状态变化必然带来 render 重新执行， 必然带来子组件接受新的属性
  // shouldComponentUpdate () {
  //     return false;
  // }
}
exports.OutSideClickComponent = OutSideClickComponent;
OutSideClickComponent.propTypes = propTypes;
function OutsideClickCPMaker(PureComponent) {
  return class ExportComponent extends OutSideClickComponent {
    render() {
      return /*#__PURE__*/_react.default.createElement("div", (0, _extends2.default)({
        ref: this.domRefId || 'J_containerId'
      }, (0, _utils.inheritDomAttr)(this.props)), /*#__PURE__*/_react.default.createElement(PureComponent, this.props));
    }
  };
}
const OutsideClickContainer = exports.OutsideClickContainer = OutsideClickCPMaker(function (props) {
  return props && props.children;
});
var _default = exports.default = OutsideClickCPMaker;
//# sourceMappingURL=outsideClickContainer.js.map