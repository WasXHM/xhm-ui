"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = ButtonMore;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _objectWithoutPropertiesLoose2 = _interopRequireDefault(require("@babel/runtime/helpers/objectWithoutPropertiesLoose"));
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _index_v = _interopRequireDefault(require("../../dropdown/index_v2"));
var _utils = require("../../../utils");
const _excluded = ["onSelect"];
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const ButtonPropTypes = {
  onSelect: _propTypes.default.func,
  options: _propTypes.default.array // eg: [{name, value}]
};

// 阻止事件冒泡
function stopPropagation(e) {
  e.stopPropagation();
  e.nativeEvent.stopImmediatePropagation();
}
const DropdownOverlay = _ref => {
  let options = _ref.options,
    onSelect = _ref.onSelect;
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "active-tabs-dropdown button-more-dropdown"
  }, /*#__PURE__*/_react.default.createElement("ul", {
    className: "active-tabs-dropdown-list"
  }, Array.isArray(options) && options.map((item, i) => {
    const title = item.name || item.label || item.title;
    return /*#__PURE__*/_react.default.createElement("li", {
      title: title,
      onClick: e => onSelect(e, item),
      key: i,
      className: "item"
    }, title);
  })));
};
function ButtonMore(_ref2) {
  var _props$options;
  let onSelect = _ref2.onSelect,
    props = (0, _objectWithoutPropertiesLoose2.default)(_ref2, _excluded);
  const _useState = (0, _react.useState)(false),
    visible = _useState[0],
    setVisible = _useState[1];
  const count = (_props$options = props.options) === null || _props$options === void 0 ? void 0 : _props$options.length;
  const handleSelect = function (e) {
    stopPropagation(e);
    setVisible(!visible);
    for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      args[_key - 1] = arguments[_key];
    }
    typeof onSelect === 'function' && onSelect(...args);
  };
  return count && /*#__PURE__*/_react.default.createElement(_index_v.default, {
    menu: /*#__PURE__*/_react.default.createElement(DropdownOverlay, (0, _extends2.default)({}, props, {
      onSelect: handleSelect
    })),
    onOpenChange: setVisible,
    open: visible,
    trigger: ['click']
  }, /*#__PURE__*/_react.default.createElement("button", {
    className: (0, _utils.classes)({
      visible,
      'text-button': true
    })
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "text"
  }, count), /*#__PURE__*/_react.default.createElement("span", {
    className: "icon"
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "iconfont iconsortdown"
  }))));
}
DropdownOverlay.propTypes = ButtonPropTypes;
ButtonMore.propTypes = ButtonPropTypes;
//# sourceMappingURL=ButtonMore.js.map