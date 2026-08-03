import React, { Component, useState, useEffect, useMemo, Fragment } from 'react';
import Utils from './../../utils';
import Tooltip from './../tooltip';
import SearchInput from './../form/input/searchInput';
const classes = Utils.classes;
const managerOptionDataList = Utils.managerOptionDataList;
export default function TransferBox(props) {
  let [value, setValue] = useState(props.value);
  let [options, setOptions] = useState(props.options || []);
  let [keyword, setKeyword] = useState("");
  useEffect(function () {
    props.value !== value && setValue(props.value);
    props.options !== options && setValue(props.options);
  }, [props.value, props.options]);
  useEffect(function () {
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
  let managedOptions = useMemo(function () {
    return managerOptionDataList(options);
  }, [options]);
  return /*#__PURE__*/React.createElement("div", {
    className: "xhm-transfer-box",
    style: props.style
  }, /*#__PURE__*/React.createElement("div", {
    className: "xhm-transfer-left"
  }, props.searchAble !== false && /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "8px"
    }
  }, /*#__PURE__*/React.createElement(SearchInput, {
    style: {
      width: "100%"
    },
    value: keyword,
    onChange: setKeyword,
    placeholder: "\u641C\u7D22"
  })), /*#__PURE__*/React.createElement("div", {
    className: "xhm-transfer-options-container"
  }, managedOptions.map(opt => /*#__PURE__*/React.createElement(Fragment, {
    key: opt.id
  }, /*#__PURE__*/React.createElement("div", {
    className: classes({
      "option-item hover-highlighter": true,
      "disabled": value && value.indexOf(opt.id) > -1
    }),
    style: {
      display: !keyword || opt.name.indexOf(keyword) > -1 ? 'block' : 'none'
    }
  }, opt.name, /*#__PURE__*/React.createElement("span", {
    className: "iconfont cuicon-add_form operator-icon",
    onClick: function () {
      selectOption(opt);
    }
  })), /*#__PURE__*/React.createElement(Tooltip, {
    mode: "auto"
  }, opt.name))))), /*#__PURE__*/React.createElement("div", {
    className: "xhm-transfer-split"
  }), /*#__PURE__*/React.createElement("div", {
    className: "xhm-transfer-right"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "8px",
      color: "#919da3"
    }
  }, "\u5DF2\u9009\u5185\u5BB9"), /*#__PURE__*/React.createElement("div", {
    className: "xhm-transfer-options-container"
  }, managedOptions.map(opt => /*#__PURE__*/React.createElement(Fragment, {
    key: opt.id
  }, /*#__PURE__*/React.createElement("div", {
    className: "option-item hover-highlighter",
    style: {
      display: value && value.indexOf(opt.id) > -1 ? 'block' : 'none'
    }
  }, opt.name, /*#__PURE__*/React.createElement("span", {
    className: "iconfont cuicon-remove_form operator-icon",
    onClick: function () {
      unSelectOption(opt);
    }
  })), /*#__PURE__*/React.createElement(Tooltip, {
    mode: "auto"
  }, opt.name))))));
}
//# sourceMappingURL=index.js.map