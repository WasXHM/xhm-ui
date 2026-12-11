"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.ItemTriggerClickHandlerClass = void 0;
var _classnames = _interopRequireDefault(require("classnames"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _react = _interopRequireDefault(require("react"));
const ItemTriggerClickHandlerClass = exports.ItemTriggerClickHandlerClass = 'J_accordion_item_handler';
const propTypes = {
  title: _propTypes.default.node,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]).isRequired
};
function AccordionItem(props) {
  const title = props.title,
    children = props.children;
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-accordion-item"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: (0, _classnames.default)('xhm-accordion-item-title', ItemTriggerClickHandlerClass)
  }, title), /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-accordion-item-content"
  }, children));
}
AccordionItem.propTypes = propTypes;
var _default = exports.default = AccordionItem;
//# sourceMappingURL=AccordionItem.js.map