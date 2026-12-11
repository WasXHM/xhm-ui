"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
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
        className: "xhm-step " + (index + 1 === this.state.currentStepId ? 'current' : '') + " " + (index + 1 < this.state.currentStepId ? 'finished' : '') + " " + (index + 1 > this.state.currentStepId ? 'behind' : '')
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