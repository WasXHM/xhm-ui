"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _reactDom = _interopRequireDefault(require("react-dom"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _translate = _interopRequireDefault(require("./../translate"));
var _button = _interopRequireDefault(require("./../button"));
var _utils = require("./../../utils");
var _index_v = _interopRequireDefault(require("./../dialog/index_v2"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
    }, (this.props.title || buttonPosition == 'top') && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-drawer-header"
    }, /*#__PURE__*/_react.default.createElement("span", null, this.props.title), buttonPosition == 'top' && /*#__PURE__*/_react.default.createElement("span", null, /*#__PURE__*/_react.default.createElement(_button.default, {
      onClick: this.dialogCancel
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, this.props.cancelText || 'CANCEL')), /*#__PURE__*/_react.default.createElement(_button.default, {
      onClick: this.dialogConfirm,
      type: "primary",
      loading: this.state.startSubmitting,
      disabled: this.props.confirmEnable === false
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, this.props.confirmText || 'CONFIRM')))), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-drawer-content"
    }, this.props.children), buttonPosition == 'bottom' && /*#__PURE__*/_react.default.createElement("div", {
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
exports.default = Drawer;
//# sourceMappingURL=index.js.map