import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { classes } from './../../utils';
import Content from './components/Content';
import ButtonClose from './components/ButtonClose';
import ButtonMore from './components/ButtonMore';
import { TAB_WIDTH, NAV_ACTION_WIDTH } from './constant';
import { getNavStyle, getChildrenTabs } from './utils';
const tabItemStyle = {
  width: TAB_WIDTH
};
const navActionStyle = {
  width: NAV_ACTION_WIDTH
};
const propTypes = {
  active: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onClick: PropTypes.func,
  // 当前激活的选项卡不会展示关闭按钮
  onClose: PropTypes.func,
  // 如果 onAdd 返回了一个 tabId，则会作为 active tab id 更新
  onAdd: PropTypes.func,
  // 关闭按钮的功能菜单，设置 closeActions 后 onClose 无效
  // eg -> closeActions: [{ label, handler }]
  closeActions: PropTypes.array,
  // 切换 tab content 的时候是否保留组件
  keepAlive: PropTypes.bool,
  children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

// tab-nav 状态
const statusIconMap = {
  default: null,
  loading: /*#__PURE__*/React.createElement("i", {
    className: "iconfont iconloading"
  }),
  success: /*#__PURE__*/React.createElement("i", {
    className: "badge-icon success"
  }),
  error: /*#__PURE__*/React.createElement("i", {
    className: "badge-icon error"
  })
};
function ActiveTabs(_ref) {
  var _tabs$fold;
  let children = _ref.children,
    _ref$keepAlive = _ref.keepAlive,
    keepAlive = _ref$keepAlive === void 0 ? true : _ref$keepAlive,
    active = _ref.active,
    onAdd = _ref.onAdd,
    onClose = _ref.onClose,
    onClick = _ref.onClick,
    closeActions = _ref.closeActions;
  const navWrapperRef = useRef(null);
  const _useState = useState(active),
    activeId = _useState[0],
    setActiveId = _useState[1];
  // 记录所有的 tabs
  const _useState2 = useState([]),
    allTabs = _useState2[0],
    setAllTabs = _useState2[1];
  // 区分选项卡是否需要折叠
  const _useState3 = useState({
      show: allTabs,
      fold: []
    }),
    tabs = _useState3[0],
    setTabs = _useState3[1];
  // 下划线样式
  const _useState4 = useState({
      width: 0,
      left: 0
    }),
    underlineStyle = _useState4[0],
    setUnderlineStyle = _useState4[1];

  // 组件加载后，获取 active tab，并设置下划线样式
  const initUnderLine = function (newActiveId, list) {
    if (newActiveId === void 0) {
      newActiveId = activeId;
    }
    if (list === void 0) {
      list = tabs;
    }
    setTimeout(() => {
      let activeIndex = 0;
      for (let i = 0; i < list.show.length; i++) {
        const item = list.show[i];
        if ("" + item.tabId === "" + newActiveId) {
          activeIndex = i;
          break;
        }
      }
      const style = getNavStyle(activeIndex, navWrapperRef);
      setUnderlineStyle(style);
    }, 0);
  };

  // 收起超出父容器宽度的选项卡
  const splitTabs = function (list, newActiveId) {
    if (list === void 0) {
      list = allTabs;
    }
    if (newActiveId === void 0) {
      newActiveId = activeId;
    }
    const navElement = navWrapperRef.current.parentNode;
    const maxWidth = navElement.parentNode.clientWidth - NAV_ACTION_WIDTH;
    // 能正常展示的选项卡数量
    const max = Math.floor(maxWidth / TAB_WIDTH);
    const tempList = [];
    // 如果 active tab 处于 fold，则提到最前面
    list.forEach((x, i) => {
      const funcName = "" + x.tabId === "" + newActiveId && i >= max ? 'unshift' : 'push';
      tempList[funcName](x);
    });
    const res = {
      show: tempList.slice(0, max),
      fold: tempList.slice(max)
    };
    setTabs(res);
    return res;
  };

  /* 初始化选项卡
   * 1. 只保留 ActiveTab.Content 作为 children
   * 2. 收起超出宽度的选项卡
   * 3. 设置 active tab 下划线，如果 active tab 被收起，则提到最前面
   */
  const init = id => {
    var _list$;
    const list = getChildrenTabs(children);
    const newActiveId = id || activeId || ((_list$ = list[0]) === null || _list$ === void 0 ? void 0 : _list$.tabId);
    const newTabs = splitTabs(list, newActiveId);
    setActiveId(newActiveId);
    setAllTabs(list);
    initUnderLine(newActiveId, newTabs);
  };

  // 新增选项卡
  const handleAdd = () => {
    if (typeof onAdd === 'function') {
      const newActiveId = onAdd() || activeId;
      setActiveId(newActiveId);
    }
  };

  // 点击选项卡
  const handleTabClick = (index, id, el) => {
    if (id === activeId) return;
    const style = getNavStyle(index, navWrapperRef);
    setUnderlineStyle(style);
    setActiveId(id);
    typeof onClick === 'function' && onClick(id, el);
  };

  // 点击下拉 tab 时，将对应的 tab 提到最前面，并设置 active
  const handleDropdownSelect = v => {
    const temp = [];
    const newActiveId = v === null || v === void 0 ? void 0 : v.tabId;
    if (!newActiveId) return;
    allTabs.forEach(x => {
      const funcName = x.tabId === newActiveId ? 'unshift' : 'push';
      temp[funcName](x);
    });
    setAllTabs(temp);
    splitTabs(temp, newActiveId);
    setActiveId(newActiveId);
    initUnderLine(newActiveId);
    typeof onClick === 'function' && onClick(newActiveId, v);
  };
  useEffect(() => {
    init();
  }, [children]); // eslint-disable-line

  return /*#__PURE__*/React.createElement("div", {
    className: "xhm-active-tabs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "active-tabs-nav"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrapper",
    ref: navWrapperRef
  }, Array.isArray(tabs === null || tabs === void 0 ? void 0 : tabs.show) && tabs.show.map((x, i) => {
    const StatusIcon = statusIconMap[x.status];
    return /*#__PURE__*/React.createElement("div", {
      // className="item"
      // eslint-disable-next-line react/jsx-no-duplicate-props
      className: classes({
        item: true,
        active: activeId === x.tabId
      }),
      style: tabItemStyle,
      key: x.tabId,
      onClick: () => handleTabClick(i, x.tabId, x),
      "data-title": x.title
    }, /*#__PURE__*/React.createElement("span", {
      className: "title ellipsis"
    }, x.title), /*#__PURE__*/React.createElement("span", {
      className: "item-actions"
    }, activeId !== x.tabId && (onClose || closeActions) && /*#__PURE__*/React.createElement(ButtonClose, {
      id: x.tabId,
      onClose: onClose,
      closeActions: closeActions
    })), StatusIcon && /*#__PURE__*/React.createElement("span", {
      className: "status " + x.status
    }, StatusIcon));
  }), /*#__PURE__*/React.createElement("div", {
    className: "nav-underline",
    style: underlineStyle
  })), /*#__PURE__*/React.createElement("div", {
    className: "active-tabs-actions",
    style: navActionStyle
  }, typeof onAdd === 'function' && /*#__PURE__*/React.createElement("button", {
    className: "cricle-button",
    onClick: handleAdd
  }, /*#__PURE__*/React.createElement("i", {
    className: "icon-plus"
  }, "+")), tabs !== null && tabs !== void 0 && (_tabs$fold = tabs.fold) !== null && _tabs$fold !== void 0 && _tabs$fold.length ? /*#__PURE__*/React.createElement(ButtonMore, {
    options: tabs.fold,
    onSelect: handleDropdownSelect
  }) : null)), /*#__PURE__*/React.createElement("div", {
    className: "active-tabs-container"
  }, Array.isArray(allTabs) && allTabs.map(x => {
    const isHidden = activeId !== x.tabId;
    const TabComponent = /*#__PURE__*/React.createElement("div", {
      className: classes({
        wrapper: true,
        hidden: isHidden
      }),
      key: x.tabId
    }, x.component);
    // 如果 keepAlive 为 false，则只渲染 Active Content
    return keepAlive ? TabComponent : !isHidden && TabComponent;
  })));
}
ActiveTabs.propTypes = propTypes;
ActiveTabs.Content = Content;
export default ActiveTabs;
//# sourceMappingURL=index.js.map