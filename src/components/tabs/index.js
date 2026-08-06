import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { classes, getMatchedChildren } from './../../utils';

const propTypes = {
    activeTabId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    onChange: PropTypes.func,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

class TabsRoot extends Component {
    constructor(props) {
        super(props);
        this.state = {
            activeTabId: this.props.activeTabId
        };
    }

    // manageTabInfos () {
    //     var contentedCpList = getMatchedChildren(this.props.children, childEle => childEle.type && childEle.type === TabContent);
    //
    // }

    tabsActive(e, activeId) {
        this.setState(
            {
                activeTabId: activeId
            },
            () => {
                this.triggerOnChange();
            }
        );
    }

    triggerOnChange() {
        this.props.onChange &&
            typeof this.props.onChange === 'function' &&
            this.props.onChange(this.state.activeTabId);
    }

    manageTabContentComponents() {
        let contentedCpList = getMatchedChildren(
            this.props.children,
            childEle => childEle.type && childEle.type === TabContent
        );

        let tabInfos = contentedCpList.map(cp => ({
            title: cp.props.title,
            id: cp.props.id,
            component: cp
        }));

        let activeTabId = this.state.activeTabId || (tabInfos && tabInfos[0] && tabInfos[0].id);

        return {
            titles: tabInfos.map(info => (
                <div
                    key={info.id}
                    className={classes({
                        'tabs-nav-title': true,
                        active: activeTabId === info.id
                    })}
                    onClick={e => this.tabsActive(e, info.id)}
                >
                    {info.title}
                </div>
            )),
            contents: tabInfos.map(info => (
                <div
                    key={info.id}
                    className={classes({
                        'tabs-content-wrapper': true,
                        active: activeTabId === info.id
                    })}
                >
                    {info.component}
                </div>
            ))
        };
    }

    render() {
        let { style, className } = this.props || {};
        let childrensCp = this.manageTabContentComponents();

        return (
            <div className={classes({ 'xhm-tabs': true, [className]: className })} style={style}>
                <div className="tabs-nav">{childrensCp.titles}</div>
                <div className="tabs-tab">{childrensCp.contents}</div>
            </div>
        );
    }
}

TabsRoot.propTypes = propTypes;

const contentPropTypes = {
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

class TabContent extends Component {
    constructor(props) {
        super(props);
    }
    render() {
        return <div className="tabs-content">{this.props.children}</div>;
    }
}
TabContent.propTypes = contentPropTypes;

TabsRoot.TabContent = TabContent;

const Tabs = TabsRoot;
export default Tabs;
