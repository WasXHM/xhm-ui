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
    loading: <i className="iconfont iconloading" />,
    success: <i className="badge-icon success" />,
    error: <i className="badge-icon error" />
};

function ActiveTabs({ children, keepAlive = true, active, onAdd, onClose, onClick, closeActions }) {
    const navWrapperRef = useRef(null);
    const [activeId, setActiveId] = useState(active);
    // 记录所有的 tabs
    const [allTabs, setAllTabs] = useState([]);
    // 区分选项卡是否需要折叠
    const [tabs, setTabs] = useState({
        show: allTabs,
        fold: []
    });
    // 下划线样式
    const [underlineStyle, setUnderlineStyle] = useState({
        width: 0,
        left: 0
    });

    // 组件加载后，获取 active tab，并设置下划线样式
    const initUnderLine = (newActiveId = activeId, list = tabs) => {
        setTimeout(() => {
            let activeIndex = 0;
            for (let i = 0; i < list.show.length; i++) {
                const item = list.show[i];
                if (`${item.tabId}` === `${newActiveId}`) {
                    activeIndex = i;
                    break;
                }
            }
            const style = getNavStyle(activeIndex, navWrapperRef);
            setUnderlineStyle(style);
        }, 0);
    };

    // 收起超出父容器宽度的选项卡
    const splitTabs = (list = allTabs, newActiveId = activeId) => {
        const navElement = navWrapperRef.current.parentNode;
        const maxWidth = navElement.parentNode.clientWidth - NAV_ACTION_WIDTH;
        // 能正常展示的选项卡数量
        const max = Math.floor(maxWidth / TAB_WIDTH);

        const tempList = [];
        // 如果 active tab 处于 fold，则提到最前面
        list.forEach((x, i) => {
            const funcName = `${x.tabId}` === `${newActiveId}` && i >= max ? 'unshift' : 'push';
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
        const list = getChildrenTabs(children);
        const newActiveId = id || activeId || list[0]?.tabId;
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
        const newActiveId = v?.tabId;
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

    return (
        <div className="xhm-active-tabs">
            <div className="active-tabs-nav">
                <div className="wrapper" ref={navWrapperRef}>
                    {Array.isArray(tabs?.show) &&
                        tabs.show.map((x, i) => {
                            const StatusIcon = statusIconMap[x.status];
                            return (
                                <div
                                    // className="item"
                                    // eslint-disable-next-line react/jsx-no-duplicate-props
                                    className={classes({
                                        item: true,
                                        active: activeId === x.tabId
                                    })}
                                    style={tabItemStyle}
                                    key={x.tabId}
                                    onClick={() => handleTabClick(i, x.tabId, x)}
                                    data-title={x.title}
                                >
                                    <span className="title ellipsis">{x.title}</span>
                                    <span className="item-actions">
                                        {activeId !== x.tabId && (onClose || closeActions) && (
                                            <ButtonClose
                                                id={x.tabId}
                                                onClose={onClose}
                                                closeActions={closeActions}
                                            />
                                        )}
                                    </span>
                                    {StatusIcon && (
                                        <span className={`status ${x.status}`}>{StatusIcon}</span>
                                    )}
                                </div>
                            );
                        })}
                    <div className="nav-underline" style={underlineStyle} />
                </div>
                <div className="active-tabs-actions" style={navActionStyle}>
                    {typeof onAdd === 'function' && (
                        <button className="cricle-button" onClick={handleAdd}>
                            <i className="icon-plus">+</i>
                        </button>
                    )}
                    {tabs?.fold?.length ? (
                        <ButtonMore options={tabs.fold} onSelect={handleDropdownSelect} />
                    ) : null}
                </div>
            </div>
            <div className="active-tabs-container">
                {Array.isArray(allTabs) &&
                    allTabs.map(x => {
                        const isHidden = activeId !== x.tabId;
                        const TabComponent = (
                            <div
                                className={classes({
                                    wrapper: true,
                                    hidden: isHidden
                                })}
                                key={x.tabId}
                            >
                                {x.component}
                            </div>
                        );
                        // 如果 keepAlive 为 false，则只渲染 Active Content
                        return keepAlive ? TabComponent : !isHidden && TabComponent;
                    })}
            </div>
        </div>
    );
}

ActiveTabs.propTypes = propTypes;
ActiveTabs.Content = Content;

export default ActiveTabs;
