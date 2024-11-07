"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const CreateDimmer = function () {
  let dimmer = document.createElement('DIV');
  dimmer.setAttribute('class', 'drop-dimmer');
  document.body.appendChild(dimmer);
  return dimmer;
};
const DeleteDimmer = function (dimmer) {
  dimmer && document.body.removeChild(dimmer);
};
const propTypes = {
  toggle: _propTypes.default.bool,
  clickOutsideHide: _propTypes.default.bool,
  onOpened: _propTypes.default.func,
  onClosed: _propTypes.default.func,
  onOutsideClick: _propTypes.default.func,
  onInsideClick: _propTypes.default.func,
  offset: _propTypes.default.object,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node])
};
class DropDown extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.toggle = !!this.props.toggle;
    this.state.clickOutsideHide = this.props.clickOutsideHide !== false;
    // this.state
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      // this.props.toggle = newProps.toggle;
      // this.state.toggle = newProps.toggle;

      this.setState({
        toggle: newProps.toggle
      }, () => this.toggleDimmer());
    }
  }
  render() {
    return this.state.toggle ? /*#__PURE__*/_react.default.createElement("div", {
      className: "dropdown-container dropdown-panel-container"
    }, this.props.children) : null;
  }
  toggleDimmer() {
    let toggle = !!this.state.toggle;
    if (toggle && !this.dimmerEle) {
      this.dimmerEle = CreateDimmer();
      this.state.clickOutsideHide && (this.dimmerEle.onclick = () => {
        // this.state.toggle = false;
        this.setState({
          toggle: false
        }, () => {
          this.toggleDimmer();
          this.props.onClosed && typeof this.props.onClosed === 'function' && this.props.onClosed();
        });
      });
    } else {
      if (!toggle) {
        this.dimmerEle && DeleteDimmer(this.dimmerEle);
        this.dimmerEle = null;
      }
    }
  }
  componentDidMount() {
    this.toggleDimmer();
  }
  componentWillUnmount() {
    this.dimmerEle && DeleteDimmer(this.dimmerEle);
  }
}
DropDown.propTypes = propTypes;
var _default = exports.default = DropDown;
//# sourceMappingURL=index_withDimmer.js.map