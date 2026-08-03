import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import PropTypes from 'prop-types';

const NavSwitcher = function (props) {
    let dataSource = props.dataSource;
    let childrenFromProps = dataSource !== null && dataSource !== undefined;

    return childrenFromProps ? (
        <DTNav {...props}></DTNav> // 属性数据驱动
    ) : (
        <CPNav {...props}></CPNav>
    ); // 组件实例结构驱动
};
NavSwitcher.propTypes = {
    dataSource: PropTypes.arrayOf(PropTypes.object),
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node])
};

// Nav类 - 属性数据驱动
class DTNav extends Component {
    constructor(props) {
        super(props);

        this.state = {
            activeId: props.activeId
        };
        this.children = null;
        this.state.children = this.props.dataSource;
    }

    generateChildrenEles() {
        let childArr = this.state.children || [];
        return generateChildrenEles(childArr, {
            onNavItemClick: this.props.onItemClick
        });
    }

    render() {
        this.children = this.generateChildrenEles();

        return <div className="xhm-nav">{this.children}</div>;
    }
}

DTNav.propTypes = {
    activeId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    dataSource: PropTypes.arrayOf(PropTypes.object),
    onItemClick: PropTypes.func
};

const filterVaildChildrenEles = function (children, isItem, otherProps) {
    let childrenEles = children || [];
    !Array.isArray(childrenEles) && (childrenEles = [childrenEles]);

    let vaildChildrenEles = !isItem
        ? childrenEles.filter(childEle => childEle.type && childEle.type === ItemSwitcher)
        : childrenEles.filter(childEle => childEle.type && childEle.type === SubNav);

    vaildChildrenEles = !isItem
        ? vaildChildrenEles
        : vaildChildrenEles.length > 0
        ? [vaildChildrenEles[0]]
        : [];
    if (otherProps) {
        let newVaildChildrenEles = vaildChildrenEles.map((el, idx) =>
            React.cloneElement(
                el,
                Object.assign({ key: el.key || (el.props && el.props.id) || idx }, otherProps)
            )
        );
        return newVaildChildrenEles;
    }
    return vaildChildrenEles;
};

const generateChildrenEles = function (children, otherProps) {
    let childArr = children || [];
    return childArr.map((childData, idx) => (
        <ItemSwitcher
            key={idx}
            name={childData.name}
            isActive={childData.isActive}
            dataSource={childData.dataSource || childData.children}
            {...otherProps}
        ></ItemSwitcher>
    ));
};

// Nav类 - 组件实例结构驱动
const CPNav = function (props) {
    let children = filterVaildChildrenEles(props.children, false, {
        onNavItemClick: props.onItemClick,
        activeId: props.activeId
    });

    return <div className="xhm-nav">{children}</div>;
};

CPNav.propTypes = {
    activeId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    onItemClick: PropTypes.func,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

const ItemSwitcher = withRouter(function (props) {
    let dataSource = props.dataSource;
    let childrenFromProps = dataSource !== null && dataSource !== undefined;

    return childrenFromProps ? (
        <DTItem {...props}></DTItem> // 属性数据驱动
    ) : (
        <CPItem {...props}></CPItem>
    ); // 组件实例结构驱动
});

ItemSwitcher.propTypes = {
    dataSource: PropTypes.arrayOf(PropTypes.object),
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

export class DTItem extends Component {
    constructor(props) {
        super(props);

        this.state = {
            name: this.props.name,
            isActive: this.props.isActive,
            children: this.props.dataSource
        };
        this.children = null;
    }

    render() {
        this.children = generateChildrenEles(this.state.children, {
            onNavItemClick: this.props.onNavItemClick
        });

        return (
            <div className="xhm-nav-item">
                <div className={'xhm-nav-item-content' + (this.state.isActive ? ' active' : '')}>
                    <div className="xhm-nav-item-title">{this.state.name}</div>
                </div>
                <SubNav>{this.children}</SubNav>
            </div>
        );
    }
}

DTItem.propTypes = {
    name: PropTypes.string,
    isActive: PropTypes.bool,
    dataSource: PropTypes.arrayOf(PropTypes.object),
    onNavItemClick: PropTypes.func
};

const CPItem = function (props) {
    let children = filterVaildChildrenEles(props.children, true, {
        onNavItemClick: props.onNavItemClick,
        activeId: props.activeId
    });

    let clickFunc = function () {
        if (!props.disabled) {
            props.onItemClick && typeof props.onItemClick === 'function' && props.onItemClick();
            props.onNavItemClick &&
                typeof props.onNavItemClick === 'function' &&
                props.onNavItemClick(props);

            let hrefTarget = props.path || props.href;

            // hrefTarget && (window.location = hrefTarget);
            // hrefTarget && (window.history.go(hrefTarget))

            if (props.history && props.history.push) {
                hrefTarget && props.history.push(hrefTarget);
            } else {
                hrefTarget && window.history.pushState(null, null, hrefTarget);
            }
        }
    };

    let isActive = props.isActive || (props.activeId && props.activeId === props.id);

    return (
        <div className="xhm-nav-item">
            <div
                className={
                    'xhm-nav-item-content' +
                    (isActive ? ' active' : '') +
                    (props.disabled ? ' disabled' : '')
                }
                onClick={clickFunc}
            >
                <div className="xhm-nav-item-title">{props.name}</div>
            </div>
            {children}
        </div>
    );
};

CPItem.propTypes = {
    activeId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    name: PropTypes.string,
    path: PropTypes.string,
    href: PropTypes.string,
    history: PropTypes.object,
    disabled: PropTypes.bool,
    isActive: PropTypes.bool,
    onItemClick: PropTypes.func,
    onNavItemClick: PropTypes.func,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

NavSwitcher.Item = ItemSwitcher;

const SubNav = function (props) {
    let children = filterVaildChildrenEles(props.children, false, {
        onNavItemClick: props.onNavItemClick,
        activeId: props.activeId
    });

    return <div className="xhm-sub-nav-container">{children}</div>;
};

SubNav.propTypes = {
    activeId: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    onNavItemClick: PropTypes.func,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

NavSwitcher.SubNav = SubNav;

const Nav = withRouter(NavSwitcher);
export default Nav;
