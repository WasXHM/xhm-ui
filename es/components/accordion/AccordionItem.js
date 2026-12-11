import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';
export const ItemTriggerClickHandlerClass = 'J_accordion_item_handler';
const propTypes = {
  title: PropTypes.node,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};
function AccordionItem(props) {
  const title = props.title,
    children = props.children;
  return /*#__PURE__*/React.createElement("div", {
    className: "xhm-accordion-item"
  }, /*#__PURE__*/React.createElement("div", {
    className: classNames('xhm-accordion-item-title', ItemTriggerClickHandlerClass)
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "xhm-accordion-item-content"
  }, children));
}
AccordionItem.propTypes = propTypes;
export default AccordionItem;
//# sourceMappingURL=AccordionItem.js.map