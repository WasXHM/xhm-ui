import React, { Component } from 'react';
import PropTypes from 'prop-types';
// export const ThemeRoller =
// import roller from './../assets/theme/roller';
import ThemeRollerStylesMap from './../assets/theme/default/rollerMap';
import DynamicCSSGenerater from './dynamicCSSGenerater';

import ObserverService from './../core/observerService';

const THEMECHANGED = 'THENECHANGED';

class ThemeRoller extends ObserverService {
    constructor () {
        super();
        this.init();
    }

    init () {
        this.ccAntDynamicCSSGenerater = new DynamicCSSGenerater('CCANT_THEME', ThemeRollerStylesMap);

        this.customThemeDynamicCSSGenerater = new DynamicCSSGenerater('CUSTOM_APP_THEME', {});
    }

    deploy (config, customRollerStylesMap) {
        this.ccAntDynamicCSSGenerater.deploy(config);

        this.customThemeDynamicCSSGenerater.deploy(config, customRollerStylesMap);

        this.config = this.customThemeDynamicCSSGenerater.config;

        this.triggerEvent(THEMECHANGED);
    }

    addCssRule (cssName, styles) {
        return this.customThemeDynamicCSSGenerater.append(cssName, styles);
    }

    getConfig (key) {
        if (key !== undefined && key !== null) {
            return this.config && this.config[key];
        }
        return this.config;
    }
}

const themeRoller = new ThemeRoller();

export const ThemeRollerContainer = function (PureComponent) {
    return class ThemeRollerComponent extends Component {
        constructor (props) {
            super(props);

            this.state = { currentTheme: themeRoller.getConfig() };

            this.themeChangeCallback = (function () {
                this.setState({ currentTheme: themeRoller.getConfig() });
            }).bind(this);
            themeRoller.bindEvent(THEMECHANGED, this.themeChangeCallback);
        }

        componentWillUnmount () {
            themeRoller.unbindEvent(THEMECHANGED, this.themeChangeCallback);
        }

        render () {
            return <PureComponent {...this.props}/>;
        }
    };
};

// export const ThemeRollerWrapper = ThemeRollerContainer(function (props) { return <>{props.children}</>; });

export class ThemeRollerWrapper extends Component {
    constructor (props) {
        super(props);

        this.state = { currentTheme: themeRoller.getConfig(), forceUpdateFlag: false };

        this.themeChangeCallback = (function () {
            this.setState({ currentTheme: themeRoller.getConfig(), forceUpdateFlag: true });
            setTimeout(() => this.setState({ forceUpdateFlag: false }), 1);
        }).bind(this);
        themeRoller.bindEvent(THEMECHANGED, this.themeChangeCallback);
    }
    
    componentWillUnmount () {
        themeRoller.unbindEvent(THEMECHANGED, this.themeChangeCallback);
    }

    render () {
        return React.Children.map(this.props.children, (childEle, idx) => {
            return childEle && React.cloneElement(
                childEle,
                childEle.props
            );
        });
    }
}

ThemeRollerWrapper.propTypes = {
    children: PropTypes.node
};

export default themeRoller;
