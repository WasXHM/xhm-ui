"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = TransferBox;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = _interopRequireDefault(require("./../../utils"));
var _tooltip = _interopRequireDefault(require("./../tooltip"));
var _searchInput = _interopRequireDefault(require("./../form/input/searchInput"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const classes = _utils.default.classes;
const managerOptionDataList = _utils.default.managerOptionDataList;
function TransferBox(props) {
  const propsValue = props.value,
    propsOptions = props.options,
    onChange = props.onChange,
    style = props.style,
    searchAble = props.searchAble;
  let _useState = (0, _react.useState)(propsValue),
    value = _useState[0],
    setValue = _useState[1];
  let _useState2 = (0, _react.useState)(propsOptions || []),
    options = _useState2[0],
    setOptions = _useState2[1];
  let _useState3 = (0, _react.useState)(''),
    keyword = _useState3[0],
    setKeyword = _useState3[1];
  const valueRef = (0, _react.useRef)(value);
  valueRef.current = value;
  const optionsRef = (0, _react.useRef)(options);
  optionsRef.current = options;
  const propsValueRef = (0, _react.useRef)(propsValue);
  propsValueRef.current = propsValue;
  const onChangeRef = (0, _react.useRef)(onChange);
  onChangeRef.current = onChange;
  (0, _react.useEffect)(function () {
    propsValue !== valueRef.current && setValue(propsValue);
    propsOptions !== optionsRef.current && setOptions(propsOptions || []);
  }, [propsOptions, propsValue]);
  (0, _react.useEffect)(function () {
    if (value !== propsValueRef.current) {
      const currentOnChange = onChangeRef.current;
      currentOnChange && typeof currentOnChange === 'function' && currentOnChange(value);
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
    style: style
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-transfer-left"
  }, searchAble !== false && /*#__PURE__*/_react.default.createElement("div", {
    style: {
      margin: '8px'
    }
  }, /*#__PURE__*/_react.default.createElement(_searchInput.default, {
    style: {
      width: '100%'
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
      'option-item hover-highlighter': true,
      'disabled': value && value.indexOf(opt.id) > -1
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
      margin: '8px',
      color: '#919da3'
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
TransferBox.propTypes = {
  value: _propTypes.default.array,
  options: _propTypes.default.array,
  onChange: _propTypes.default.func,
  style: _propTypes.default.object,
  searchAble: _propTypes.default.bool
};
//# sourceMappingURL=index.js.map