"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _objectWithoutProperties2 = _interopRequireDefault(require("@babel/runtime/helpers/objectWithoutProperties"));
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("./../../utils");
const _excluded = ["className", "children", "onDelete"];
const Piece = function (props) {
  const {
      className,
      children,
      onDelete
    } = props,
    reset = (0, _objectWithoutProperties2.default)(props, _excluded);
  return /*#__PURE__*/_react.default.createElement("span", (0, _extends2.default)({
    className: (0, _utils.classes)({
      [className]: true,
      'cc-piece': true
    })
  }, reset), children, onDelete && /*#__PURE__*/_react.default.createElement("span", {
    className: "cc-piece-delete",
    onClick: onDelete
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "iconfont cuicon-cancel"
  })));
};
Piece.propTypes = {
  className: _propTypes.default.string,
  onDelete: _propTypes.default.func,
  children: _propTypes.default.node.isRequired
};
var _default = exports.default = Piece;
//# sourceMappingURL=index.js.map