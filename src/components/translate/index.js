// import { translate, getCurrentLang, setTranslateLang } from './../utils';
import React, { Component } from 'react';
import PropTypes from 'prop-types';

import translate from './../../core/translate';

import ObserverComponent from './../../core/observerComponent';

import { cloneExtendNestedChildren, updateExtendNestedChildren } from './../../utils';

export default class TransWrapper extends Component {
    constructor (props) {
        super(props);

        this.state = {
            currentLang: translate.getLang()
        };
    }

    componentDidMount () {
        this.langChangedFunc = (function () {
            this.setState({
                currentLang: translate.getLang()
            });
        }).bind(this);

        translate.bindChanged(this.langChangedFunc);
    }

    componentWillUnmount () {
        translate.unBindChanged(this.langChangedFunc);
    }

    translateChildren () {
        function dealWithChildEle(childEle) {
            if (typeof childEle === 'string') {
                return translate.get(childEle);
            } else {
                if (childEle.props && childEle.props.children) {
                    return React.cloneElement(
                        childEle,
                        Object.assign({}, childEle.props),
                        dealWithChildren(childEle.props.children)
                    );
                }
                return childEle;
            }
        }

        function dealWithChildren (children) {
            if (children) {
                if (Array.isArray(children)) {
                    return React.Children.map(children, (childEle, idx) => {
                        return childEle && dealWithChildEle(childEle);
                    });
                } else {
                    let childEle = children;
                    return (
                        childEle &&
                        dealWithChildEle(childEle)
                    );
                }
            }
        }

        return dealWithChildren(this.props.children);
    }

    render () {
        let children = this.translateChildren() || null;

        return children;
    }
}

TransWrapper.propTypes = {
    children: PropTypes.node
};
