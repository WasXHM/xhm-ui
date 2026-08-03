"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = TransferBox;
var _react = _interopRequireWildcard(require("react"));
var _utils = _interopRequireDefault(require("./../../utils"));
var _tooltip = _interopRequireDefault(require("./../tooltip"));
var _searchInput = _interopRequireDefault(require("./../form/input/searchInput"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const classes = _utils.default.classes;
const managerOptionDataList = _utils.default.managerOptionDataList;
function TransferBox(props) {
  let [value, setValue] = (0, _react.useState)(props.value);
  let [options, setOptions] = (0, _react.useState)(props.options || []);
  let [keyword, setKeyword] = (0, _react.useState)("");
  (0, _react.useEffect)(function () {
    props.value !== value && setValue(props.value);
    props.options !== options && setValue(props.options);
  }, [props.value, props.options]);
  (0, _react.useEffect)(function () {
    if (value !== props.value) {
      props.onChange && typeof props.onChange === 'function' && props.onChange(value);
    }
  }, [value]);
  let selectOption = function (opt) {
    let newValue = value || [];
    newValue.avoidRepeatedPush(opt.id);
    setValue([...newValue]);
  };
  let unSelectOption = function (opt) {
    let newValue = value || [];
    newValue.remove(opt.id);
    setValue([...newValue]);
  };
  let managedOptions = (0, _react.useMemo)(function () {
    return managerOptionDataList(options);
  }, [options]);
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-transfer-box",
    style: props.style
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-transfer-left"
  }, props.searchAble !== false && /*#__PURE__*/_react.default.createElement("div", {
    style: {
      margin: "8px"
    }
  }, /*#__PURE__*/_react.default.createElement(_searchInput.default, {
    style: {
      width: "100%"
    },
    value: keyword,
    onChange: setKeyword,
    placeholder: "\u641C\u7D22"
  })), /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-transfer-options-container"
  }, managedOptions.map(opt => /*#__PURE__*/_react.default.createElement(_react.Fragment, {
    key: opt.id
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: classes({
      "option-item hover-highlighter": true,
      "disabled": value && value.indexOf(opt.id) > -1
    }),
    style: {
      display: !keyword || opt.name.indexOf(keyword) > -1 ? 'block' : 'none'
    }
  }, opt.name, /*#__PURE__*/_react.default.createElement("span", {
    className: "iconfont cuicon-add_form operator-icon",
    onClick: function () {
      selectOption(opt);
    }
  })), /*#__PURE__*/_react.default.createElement(_tooltip.default, {
    mode: "auto"
  }, opt.name))))), /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-transfer-split"
  }), /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-transfer-right"
  }, /*#__PURE__*/_react.default.createElement("div", {
    style: {
      margin: "8px",
      color: "#919da3"
    }
  }, "\u5DF2\u9009\u5185\u5BB9"), /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-transfer-options-container"
  }, managedOptions.map(opt => /*#__PURE__*/_react.default.createElement(_react.Fragment, {
    key: opt.id
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "option-item hover-highlighter",
    style: {
      display: value && value.indexOf(opt.id) > -1 ? 'block' : 'none'
    }
  }, opt.name, /*#__PURE__*/_react.default.createElement("span", {
    className: "iconfont cuicon-remove_form operator-icon",
    onClick: function () {
      unSelectOption(opt);
    }
  })), /*#__PURE__*/_react.default.createElement(_tooltip.default, {
    mode: "auto"
  }, opt.name))))));
}
//# sourceMappingURL=index.js.map