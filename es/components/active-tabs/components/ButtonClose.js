import React from 'react';
import PropTypes from 'prop-types';
import DropDown from '../../dropdown/index_v2';
const ButtonPropTypes = {
  onClose: PropTypes.func,
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  closeActions: PropTypes.array
};

// 阻止事件冒泡
function stopPropagation(e) {
  e.stopPropagation();
  e.nativeEvent.stopImmediatePropagation();
}
const DropdownOverlay = _ref => {
  let tabId = _ref.id,
    closeActions = _ref.closeActions;
  return /*#__PURE__*/React.createElement("div", {
    className: "active-tabs-dropdown"
  }, /*#__PURE__*/React.createElement("ul", {
    className: "active-tabs-dropdown-list"
  }, Array.isArray(closeActions) && closeActions.map((action, i) => {
    const show = action && typeof action.handler === 'function';
    return show && /*#__PURE__*/React.createElement("li", {
      onClick: e => {
        stopPropagation(e);
        action.handler(tabId);
      },
      key: i,
      className: "item"
    }, action.label || action.name || action.title);
  })));
};
export default function ButtonClose(props) {
  const onClose = props.onClose,
    closeActions = props.closeActions,
    id = props.id;
  const handleClose = e => {
    stopPropagation(e);
    typeof onClose === 'function' && onClose(id);
  };
  return Array.isArray(closeActions) ? /*#__PURE__*/React.createElement(DropDown, {
    menu: /*#__PURE__*/React.createElement(DropdownOverlay, props),
    trigger: ['click']
  }, /*#__PURE__*/React.createElement("button", {
    onClick: e => stopPropagation(e)
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconfont iconcancel"
  }))) : /*#__PURE__*/React.createElement("button", {
    onClick: handleClose
  }, /*#__PURE__*/React.createElement("i", {
    className: "iconfont iconcancel"
  }));
}
DropdownOverlay.propTypes = ButtonPropTypes;
ButtonClose.propTypes = ButtonPropTypes;
//# sourceMappingURL=ButtonClose.js.map