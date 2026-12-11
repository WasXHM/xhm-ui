"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _react = _interopRequireWildcard(require("react"));
var _reactDom = _interopRequireDefault(require("react-dom"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _translate = _interopRequireDefault(require("./../translate"));
var _button = _interopRequireDefault(require("./../button"));
var _utils = require("./../../utils");
var _index_v = _interopRequireDefault(require("./../dialog/index_v2"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2.default)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
class Drawer extends _index_v.default {
  constructor(props) {
    super(props);
    this.state = this.state || {};
    this.state.buttonPosition = this.props.buttonPosition || 'bottom';
  }
  manageModelClasses() {
    let classMap = _index_v.default.prototype.manageModelClasses.call(this);
    return Object.assign({}, classMap, {
      'xhm-drawer-model': true,
      'dimmer-hide': this.props.withDimmer === false
    });
  }
  renderBody() {
    let buttonPosition = this.props.buttonPosition || 'bottom';
    return /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        'xhm-drawer': true,
        'align-right': !this.props.align || this.props.align === 'right',
        [this.props.className]: true
      }),
      style: this.props.style
    }, (this.props.title || buttonPosition === 'top') && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-drawer-header"
    }, /*#__PURE__*/_react.default.createElement("span", null, this.props.title), buttonPosition === 'top' && /*#__PURE__*/_react.default.createElement("span", null, /*#__PURE__*/_react.default.createElement(_button.default, {
      onClick: this.dialogCancel
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, this.props.cancelText || 'CANCEL')), /*#__PURE__*/_react.default.createElement(_button.default, {
      onClick: this.dialogConfirm,
      type: "primary",
      loading: this.state.startSubmitting,
      disabled: this.props.confirmEnable === false
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, this.props.confirmText || 'CONFIRM')))), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-drawer-content"
    }, this.props.children), buttonPosition === 'bottom' && /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        'xhm-drawer-footer': true,
        'with-header': this.props.title
      })
    }, /*#__PURE__*/_react.default.createElement(_button.default, {
      onClick: this.dialogCancel
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, this.props.cancelText || 'CANCEL')), /*#__PURE__*/_react.default.createElement(_button.default, {
      onClick: this.dialogConfirm,
      type: "primary",
      loading: this.state.startSubmitting,
      disabled: this.props.confirmEnable === false
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, this.props.confirmText || 'CONFIRM'))));
  }
}
exports.default = Drawer;
Drawer.propTypes = _objectSpread(_objectSpread({}, _index_v.default.propTypes), {}, {
  buttonPosition: _propTypes.default.oneOf(['top', 'bottom']),
  withDimmer: _propTypes.default.bool,
  align: _propTypes.default.string,
  style: _propTypes.default.object,
  confirmText: _propTypes.default.string,
  cancelText: _propTypes.default.string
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