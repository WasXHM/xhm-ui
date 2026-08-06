import React, { Component } from 'react';
import ReactDom from 'react-dom';
import PropTypes from 'prop-types';

import { classes, makeRandomID, getPreBrotherNode } from '../../utils';

const PopupPortalPropTypes = {
    id: PropTypes.string,
    handler: PropTypes.object,
    onMouseEnter: PropTypes.func,
    onMouseLeave: PropTypes.func,
    visible: PropTypes.bool,
    offset: PropTypes.object,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
    overlayClassName: PropTypes.string,
    overlayStyle: PropTypes.object
};

const EdgeRightOffset = 8; // 边缘偏移量

class PopupPortal extends Component {
    constructor(props) {
        super(props);
    }

    componentDidUpdate () {
        this.adujstLayout();
    }

    componentDidMount () {
        this.adujstLayout();
        // setTimeout(() => { this.adujstLayout(); }, 1000);
    }

    adujstLayout () {
        let domInstance = document.getElementById(this.props.id);
        let handlerEle = this.props.handler;
        let offset = this.props.offset;

        if (this.props.visible) {
            if (domInstance && handlerEle) {
                const handlerRect = handlerEle.getBoundingClientRect();
                const {
                  top: relativeOffsetTop = 2,
                  left: relativeOffsetLeft = 0
                } = offset || {};
                // const top = handlerRect.bottom + relativeOffsetTop + 'px';
                // const left = handlerRect.left + relativeOffsetLeft + 'px';

                let docScrollTop = document.documentElement.scrollTop || document.body.scrollTop;
                let docScrollLeft = document.documentElement.scrollLeft || document.body.scrollLeft;

                let topPix = handlerRect.bottom + docScrollTop + relativeOffsetTop;
                let leftPix = handlerRect.left + docScrollLeft + relativeOffsetLeft;

                let portalRect = domInstance.getBoundingClientRect();
                let portalRight = leftPix + portalRect.width;

                let containerRect = document.body.getBoundingClientRect();
                let containerRight = containerRect.right;

                if (portalRight > containerRight) {
                    leftPix = handlerRect.left + relativeOffsetLeft - (portalRight - containerRight);

                    leftPix = leftPix - EdgeRightOffset;
                }

                domInstance.style.top = topPix + 'px';
                domInstance.style.left = leftPix + 'px';
            }
        }
    }

    render() {
        let handlerEle = this.props.handler;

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
                id={this.props.id}
                onMouseEnter={this.props.onMouseEnter}
                onMouseLeave={this.props.onMouseLeave}
                className={classes({ 'xhm-popup-portal': true, [this.props.overlayClassName]: !!this.props.overlayClassName })}
                style={Object.assign({}, {
                    // position: 'absolute',
                    top: top,
                    left: left,
                    display: this.props.visible ? 'block' : 'none'
                }, this.props.overlayStyle)}
            >
                {this.props.children}
            </div>,
            document.body
        );
    }
}

PopupPortal.propTypes = PopupPortalPropTypes;

class Popup extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.visible = false;

        this.eleDomId = makeRandomID();

        this.triggerHanlderEnter = this.triggerHanlderEnter.bind(this);
        this.triggerHanlderLeave = this.triggerHanlderLeave.bind(this);

        this.triggerPopupEnter = this.triggerPopupEnter.bind(this);
        this.triggerPopupLeave = this.triggerPopupLeave.bind(this);

        this.enterPopup = false;
        this.enterHandler = false;

        this.holdDelayTime = this.props.panelHold ? 500 : 10;
    }

    triggerHanlderEnter() {
        this.enterHandler = true;
        setTimeout(() => {
            this.setState({ visible: true });
        }, 10);
    }

    triggerHanlderLeave() {
        this.enterHandler = false;
        setTimeout(() => {
            if (!this.enterPopup && !this.enterHandler) {
                this.setState({ visible: false });
            }
        }, this.holdDelayTime);
    }

    triggerPopupEnter() {
        // debugger
        if (this.props.panelHold) {
            this.enterPopup = true;
            this.setState({ visible: true });
        }
    }

    triggerPopupLeave() {
        this.enterPopup = false;

        setTimeout(() => {
            if (!this.enterPopup && !this.enterHandler) {
                this.setState({ visible: false });
            }
        }, this.holdDelayTime);
    }

    componentDidMount() {
        let currentEleDom = document.getElementById(this.eleDomId);
        if (!currentEleDom) { return; }

        let triggerEleDom = getPreBrotherNode(currentEleDom);

        this.triggerEleDom = triggerEleDom;

        if (this.triggerEleDom) {
            this.triggerEleDom.addEventListener('mouseenter', this.triggerHanlderEnter);
            this.triggerEleDom.addEventListener('mouseleave', this.triggerHanlderLeave);
        }
    }

    componentWillUnmount() {
        if (this.triggerEleDom) {
            this.triggerEleDom.removeEventListener('mouseenter', this.triggerHanlderEnter);
            this.triggerEleDom.removeEventListener('mouseleave', this.triggerHanlderLeave);
        }
    }

    render() {
        let children = this.props.children;

        if (this.portal || (!this.portal && this.state.visible)) {
            this.portal = (
                <PopupPortal
                    id={'J_POPUPPORTAL_' + this.eleDomId}
                    visible={this.state.visible}
                    offset={this.props.offset}
                    onMouseEnter={this.triggerPopupEnter}
                    onMouseLeave={this.triggerPopupLeave}
                    handler={this.triggerEleDom}
                    overlayClassName={this.props.overlayClassName}
                    overlayStyle={this.props.overlayStyle}
                >
                    {children}
                </PopupPortal>
            );
        }

        return (
            <>
                <span id={this.eleDomId} style={{ display: 'none' }} />
                {this.portal}
            </>
        );
    }
}

const propTypes = {
    panelHold: PropTypes.bool,
    offset: PropTypes.object,
    overlayClassName: PropTypes.string,
    overlayStyle: PropTypes.object,
    children: PropTypes.node.isRequired
};

Popup.propTypes = propTypes;

export default Popup;
