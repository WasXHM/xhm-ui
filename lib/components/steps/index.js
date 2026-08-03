"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const propTypes = {
  currentStepId: _propTypes.default.number,
  stepDataList: _propTypes.default.arrayOf(_propTypes.default.object)
};
class Steps extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.arrowFlag = '999999';
    this.state.arrowLengthPer = 4;
    this.state.currentStepId = this.props.currentStepId;
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      this.setState({
        currentStepId: newProps.currentStepId
      });
    }
  }
  widthCalculter() {
    let length = this.props.stepDataList.length;
    return (100 - (length - 1) * this.state.arrowLengthPer) / length;
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-steps"
    }, this.props.stepDataList.map((item, index) => {
      return /*#__PURE__*/_react.default.createElement("div", {
        key: index,
        className: (index !== this.state.arrowFlag ? 'xhm-step-wrap' : '') + (index === this.state.arrowFlag ? 'xhm-step-arrow' : ''),
        style: {
          width: index !== this.state.arrowFlag ? this.widthCalculter() + '%' : this.state.arrowLengthPer + '%'
        }
      }, /*#__PURE__*/_react.default.createElement("div", {
        className: `xhm-step ${index + 1 === this.state.currentStepId ? 'current' : ''} ${index + 1 < this.state.currentStepId ? 'finished' : ''} ${index + 1 > this.state.currentStepId ? 'behind' : ''}`
      }, index + 1 < this.state.currentStepId ? /*#__PURE__*/_react.default.createElement("span", {
        className: "xhm-step-num"
      }, ' ', /*#__PURE__*/_react.default.createElement("i", {
        className: "iconfont cuicon-Submission"
      })) : /*#__PURE__*/_react.default.createElement("span", {
        className: "xhm-step-num"
      }, index + 1), /*#__PURE__*/_react.default.createElement("span", {
        className: "xhm-step-name"
      }, item.name)));
    }));
  }
}
Steps.propTypes = propTypes;
var _default = exports.default = Steps;
//# sourceMappingURL=index.js.map