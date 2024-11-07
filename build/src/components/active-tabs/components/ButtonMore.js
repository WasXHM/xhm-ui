"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = ButtonMore;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _objectWithoutProperties2 = _interopRequireDefault(require("@babel/runtime/helpers/objectWithoutProperties"));
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _index_v = _interopRequireDefault(require("../../dropdown/index_v2"));
var _utils = require("../../../utils");
const _excluded = ["onSelect"];
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
  let {
    options,
    onSelect
  } = _ref;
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
  let {
      onSelect
    } = _ref2,
    props = (0, _objectWithoutProperties2.default)(_ref2, _excluded);
  const [visible, setVisible] = (0, _react.useState)(false);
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