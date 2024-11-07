"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.getChildrenTabs = getChildrenTabs;
exports.getNavStyle = getNavStyle;
var _utils = require("./../../utils");
var _Content = _interopRequireDefault(require("./components/Content"));
// 根据容器宽度计算下划线的 width 和 left
function getNavStyle(i, ref) {
  var _ref$current;
  const index = Number(i) || 0;
  const childNodes = ref === null || ref === void 0 ? void 0 : (_ref$current = ref.current) === null || _ref$current === void 0 ? void 0 : _ref$current.childNodes;
  if (!childNodes) {
    return null;
  }
  const width = childNodes[index].clientWidth;
  let left = 0;
  // 计算左边导航的总宽度，设置为下划线的左移距离
  for (let i = 0; i < index; i++) {
    left += childNodes[i].clientWidth + 1;
  }
  return {
    width,
    left
  };
}

// 筛选出 ActiveTabs.Content
function getChildrenTabs(children) {
  const contents = (0, _utils.getMatchedChildren)(children, el => (el === null || el === void 0 ? void 0 : el.type) === _Content.default);
  return contents === null || contents === void 0 ? void 0 : contents.map(el => ({
    title: el.props.title,
    status: el.props.status || 'default',
    tabId: el.props.tabId,
    component: el
  }));
}
//# sourceMappingURL=utils.js.map