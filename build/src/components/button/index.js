"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _objectWithoutPropertiesLoose2 = _interopRequireDefault(require("@babel/runtime/helpers/objectWithoutPropertiesLoose"));
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _classnames = _interopRequireDefault(require("classnames"));
require("./theme/default.scss");
const _excluded = ["type", "disabled", "loading", "size", "className", "onClick", "children", "icon"];
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const propTypes = {
  loading: _propTypes.default.bool,
  disabled: _propTypes.default.bool,
  onClick: _propTypes.default.func,
  type: _propTypes.default.string,
  size: _propTypes.default.string,
  style: _propTypes.default.objectOf(_propTypes.default.oneOfType([_propTypes.default.string, _propTypes.default.number])),
  children: _propTypes.default.node.isRequired,
  className: _propTypes.default.string,
  onSubmit: _propTypes.default.func,
  icon: _propTypes.default.string
};
const Button = props => {
  const type = props.type,
    disabled = props.disabled,
    isLoading = props.loading,
    size = props.size,
    className = props.className,
    onClick = props.onClick,
    children = props.children,
    icon = props.icon,
    reset = (0, _objectWithoutPropertiesLoose2.default)(props, _excluded);
  const _useState = (0, _react.useState)(false),
    stateLoading = _useState[0],
    setStateLoading = _useState[1];
  const loading = stateLoading || isLoading;
  const handleClick = (0, _react.useCallback)(e => {
    if (disabled || loading) {
      return;
    }
    if (!onClick || typeof onClick !== 'function') return;
    // TODO 感觉这段没必要写在这儿，直接写个 HOC 或者 hooks 封装一下就好
    const result = onClick(e);
    if (result && result instanceof Promise) {
      setStateLoading(true);
      result.finally(() => {
        setStateLoading(false);
      });
    }
    return result;
  }, [disabled, loading, onClick]);
  const classes = (0, _classnames.default)('xhm-btn', ['tiny', 'large'].includes(size) ? "size-" + size : null, ['primary', 'cancel', 'text'].includes(type) ? "type-" + type : null, {
    disabled,
    loading: stateLoading
  }, className);
  return /*#__PURE__*/_react.default.createElement("div", (0, _extends2.default)({}, reset, {
    className: classes,
    onClick: handleClick
  }), loading ? /*#__PURE__*/_react.default.createElement("div", {
    className: "iconfont cuicon-loadingOuter"
  }) : null, icon ? /*#__PURE__*/_react.default.createElement("span", {
    className: "xhm-btn-left-icon iconfont cuicon-" + icon
  }) : null, /*#__PURE__*/_react.default.createElement("span", {
    className: "label"
  }, children));
};
Button.propTypes = propTypes;
var _default = exports.default = Button;
//# sourceMappingURL=index.js.map