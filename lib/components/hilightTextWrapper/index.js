"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = _interopRequireDefault(require("./../../utils"));
function HilightTextWrapper(props) {
  // 后续可支持渗透所有子元素文本
  let keyword = props.keyword;
  let childEle = props.children;
  let hilightStyle = props.hilightStyle || {
    fontWeight: 500,
    color: _utils.default.getThemeColors('primary-color')
  };
  if (childEle && typeof childEle === 'string' && keyword && childEle.indexOf(keyword) > -1) {
    let splitTxtPieces = childEle.split(keyword);
    let splitElements = [];
    for (let i = 0; i < splitTxtPieces.length; i++) {
      splitElements.push(splitTxtPieces[i]);
      i < splitTxtPieces.length - 1 && splitElements.push(/*#__PURE__*/_react.default.createElement("span", {
        style: hilightStyle
      }, keyword));
    }
    return splitElements;
  }
  return childEle;
}
HilightTextWrapper.propTypes = {
  keyword: _propTypes.default.string,
  hilightStyle: _propTypes.default.object,
  children: _propTypes.default.node
};
var _default = exports.default = HilightTextWrapper;
//# sourceMappingURL=index.js.map