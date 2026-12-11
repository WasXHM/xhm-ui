"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("../../../utils");
var _constant = require("../constant");
const contentPropTypes = {
  tabId: _propTypes.default.oneOfType([_propTypes.default.string, _propTypes.default.number]).isRequired,
  title: _propTypes.default.oneOfType([_propTypes.default.string, _propTypes.default.number]),
  className: _propTypes.default.oneOfType([_propTypes.default.string]),
  status: _propTypes.default.oneOf(_constant.statusEnum),
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]).isRequired
};
const Content = _ref => {
  let children = _ref.children,
    className = _ref.className;
  return /*#__PURE__*/_react.default.createElement("div", {
    className: (0, _utils.classes)({
      'xhm-active-tabs-content': true,
      className
    })
  }, children);
};
Content.propTypes = contentPropTypes;
var _default = exports.default = Content;
//# sourceMappingURL=Content.js.map