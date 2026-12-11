import _extends from "@babel/runtime/helpers/esm/extends";
import _objectWithoutPropertiesLoose from "@babel/runtime/helpers/esm/objectWithoutPropertiesLoose";
const _excluded = ["onSelect"];
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import DropDown from '../../dropdown/index_v2';
import { classes } from '../../../utils';
const ButtonPropTypes = {
  onSelect: PropTypes.func,
  options: PropTypes.array // eg: [{name, value}]
};

// 阻止事件冒泡
function stopPropagation(e) {
  e.stopPropagation();
  e.nativeEvent.stopImmediatePropagation();
}
const DropdownOverlay = _ref => {
  let options = _ref.options,
    onSelect = _ref.onSelect;
  return /*#__PURE__*/React.createElement("div", {
    className: "active-tabs-dropdown button-more-dropdown"
  }, /*#__PURE__*/React.createElement("ul", {
    className: "active-tabs-dropdown-list"
  }, Array.isArray(options) && options.map((item, i) => {
    const title = item.name || item.label || item.title;
    return /*#__PURE__*/React.createElement("li", {
      title: title,
      onClick: e => onSelect(e, item),
      key: i,
      className: "item"
    }, title);
  })));
};
export default function ButtonMore(_ref2) {
  var _props$options;
  let onSelect = _ref2.onSelect,
    props = _objectWithoutPropertiesLoose(_ref2, _excluded);
  const _useState = useState(false),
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
  return count && /*#__PURE__*/React.createElement(DropDown, {
    menu: /*#__PURE__*/React.createElement(DropdownOverlay, _extends({}, props, {
      onSelect: handleSelect
    })),
    onOpenChange: setVisible,
    open: visible,
    trigger: ['click']
  }, /*#__PURE__*/React.createElement("button", {
    className: classes({
      visible,
      'text-button': true
    })
  }, /*#__PURE__*/React.createElement("span", {
    className: "text"
  }, count), /*#__PURE__*/React.createElement("span", {
    className: "icon"
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconfont iconsortdown"
  }))));
}
DropdownOverlay.propTypes = ButtonPropTypes;
ButtonMore.propTypes = ButtonPropTypes;
//# sourceMappingURL=ButtonMore.js.map