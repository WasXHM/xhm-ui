import Utils from './../../utils';
function HilightTextWrapper(props) {
  // 后续可支持渗透所有子元素文本
  let keyword = props.keyword;
  let childEle = props.children;
  let hilightStyle = props.hilightStyle || {
    fontWeight: 500,
    color: Utils.getThemeColors('primary-color')
  };
  if (childEle && typeof childEle === 'string' && keyword && childEle.indexOf(keyword) > -1) {
    let splitTxtPieces = childEle.split(keyword);
    let splitElements = [];
    for (let i = 0; i < splitTxtPieces.length; i++) {
      splitElements.push(splitTxtPieces[i]);
      i < splitTxtPieces.length - 1 && splitElements.push(/*#__PURE__*/React.createElement("span", {
        style: hilightStyle
      }, keyword));
    }
    return splitElements;
  }
  return childEle;
}
export default HilightTextWrapper;
//# sourceMappingURL=index.js.map