"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = ButtonClose;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _index_v = _interopRequireDefault(require("../../dropdown/index_v2"));
const ButtonPropTypes = {
  onClose: _propTypes.default.func,
  id: _propTypes.default.oneOfType([_propTypes.default.string, _propTypes.default.number]).isRequired,
  closeActions: _propTypes.default.array
};

// 阻止事件冒泡
function stopPropagation(e) {
  e.stopPropagation();
  e.nativeEvent.stopImmediatePropagation();
}
const DropdownOverlay = _ref => {
  let tabId = _ref.id,
    closeActions = _ref.closeActions;
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "active-tabs-dropdown"
  }, /*#__PURE__*/_react.default.createElement("ul", {
    className: "active-tabs-dropdown-list"
  }, Array.isArray(closeActions) && closeActions.map((action, i) => {
    const show = action && typeof action.handler === 'function';
    return show && /*#__PURE__*/_react.default.createElement("li", {
      onClick: e => {
        stopPropagation(e);
        action.handler(tabId);
      },
      key: i,
      className: "item"
    }, action.label || action.name || action.title);
  })));
};
function ButtonClose(props) {
  const onClose = props.onClose,
    closeActions = props.closeActions,
    id = props.id;
  const handleClose = e => {
    stopPropagation(e);
    typeof onClose === 'function' && onClose(id);
  };
  return Array.isArray(closeActions) ? /*#__PURE__*/_react.default.createElement(_index_v.default, {
    menu: /*#__PURE__*/_react.default.createElement(DropdownOverlay, props),
    trigger: ['click']
  }, /*#__PURE__*/_react.default.createElement("button", {
    onClick: e => stopPropagation(e)
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "iconfont iconcancel"
  }))) : /*#__PURE__*/_react.default.createElement("button", {
    onClick: handleClose
  }, /*#__PURE__*/_react.default.createElement("i", {
    className: "iconfont iconcancel"
  }));
}
DropdownOverlay.propTypes = ButtonPropTypes;
ButtonClose.propTypes = ButtonPropTypes;
//# sourceMappingURL=ButtonClose.js.map