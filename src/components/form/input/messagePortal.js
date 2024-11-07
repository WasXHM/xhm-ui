import React, { Component } from 'react';
import ReactDom from 'react-dom';
import PropTypes from 'prop-types';

import { classes } from '../../../utils';

const PopupPortalPropTypes = {
    handler: PropTypes.object,
    visible: PropTypes.bool,
    offset: PropTypes.object,
    children: PropTypes.node.isRequired,
    className: PropTypes.string
};

export default class MessagePortal extends Component {
    constructor(props) {
        super(props);
        this.refreshIntervalFlag = null;
    }

    componentDidMount () {
        let portalEle = this.refs && this.refs.portalEle;
        let handlerEle = this.props.handler;

        // 歪门邪道
        // this.refreshIntervalFlag = setInterval(() => {
        //     if (handlerEle && portalEle) {
        //         let handlerRect = handlerEle.getBoundingClientRect();
        //
        //         let relativeOffsetTop = (this.props.offset || {}).top || 2;
        //         let relativeOffsetLeft = (this.props.offset || {}).left || 0;
        //
        //         let top = handlerRect.bottom + relativeOffsetTop + 'px';
        //         let left = handlerRect.left + relativeOffsetLeft + 'px';
        //
        //         if (portalEle.style.top === top && portalEle.style.left === left) {
        //             return;
        //         }
        //
        //         portalEle.style.top = top;
        //         portalEle.style.left = left;
        //     }
        // }, 100);
    }

    componentWillUnmount () {
        clearInterval(this.refreshIntervalFlag);
    }

    render() {
        let handlerEle = this.props.handler;
        let className = this.props.className || '';

        if (!handlerEle) {
            return null;
        }

        let handlerRect = handlerEle.getBoundingClientRect();

        let relativeOffsetTop = (this.props.offset || {}).top || 2;
        let relativeOffsetLeft = (this.props.offset || {}).left || 0;

        let top = handlerRect.bottom + relativeOffsetTop + 'px';
        let left = handlerRect.left + relativeOffsetLeft + 'px';

        return ReactDom.createPortal(
            <div
                ref="portalEle"
                className={classes({ [className]: true })}
                style={{
                    position: 'absolute',
                    top: top,
                    left: left,
                    display: this.props.visible ? 'block' : 'none'
                }}
            >
                {this.props.children}
            </div>,
            document.body
        );
    }
}
