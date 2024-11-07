import React, { Component } from 'react';
import ReactDom from 'react-dom';

import { classes, makeRandomID, generateFixBodyDimmer, removeFixBodyDimmer, removeFromArray } from './../../utils';
import modal from './../../core/modal';
import AnyMap from './../../core/anyMap'

window['React'] = React;
window['ReactDom'] = ReactDom;

const PORTAL_CONTAINER_CLASS = 'J_portalContainer';
const HANDLER_ID_PREFIX = 'J_CC_DropHandler_';

const WithArrowPositionTopOffset = 10; // 存在箭头的情况下， Top偏移量附加值

class GlobalDropDownManager {
    constructor () {
        this.instanceMap = new AnyMap();

        this.activeInstanceQuery = [];
    }

    injectInstance (instance) {
        let id = instance && instance.props && instance.props.id;
        this.instanceMap.set(instance, {
            id: id || makeRandomID('DP'),
            active: instance && instance.props && instance.props.visible
        });
    }

    unInjectInstance (instance) {
        this.deActive(instance);

        this.instanceMap.remove(instance);
    }

    active (instance) {
        if (this.activeInstanceQuery.indexOf(instance) == -1) {
            this.activeInstanceQuery.push(instance);
            let instanceState = this.instanceMap.get(instance);
            instanceState && (instanceState.active = true);
        }
    }

    deActive (instance) {
        removeFromArray(this.activeInstanceQuery, instance);
        let instanceState = this.instanceMap.get(instance);
        instanceState && (instanceState.active = false);
    }

    open (id) {
        let deactiveInstance = null;

        let instancePool = this.instanceMap.getKeys();

        if (id) {
            deactiveInstance = instancePool.find(instance => this.instanceMap.get(instance).id == id);
        } else {
            deactiveInstance = instancePool.find(instance => !this.instanceMap.get(instance).active);
        }

        if (deactiveInstance) {
            let instanceState = this.instanceMap.get(deactiveInstance);
            instanceState.active = true;

            let self = deactiveInstance;

            self.show && typeof self.show === 'function' && self.show();
        }
    }

    hide (id) {
        let currentActiveInstance = null;

        if (id) {
            let instancePool = this.instanceMap.getKeys();
            currentActiveInstance = instancePool.find(instance => this.instanceMap.get(instance).id == id);
        } else {
            currentActiveInstance = this.activeInstanceQuery.length > 0 ? this.activeInstanceQuery[this.activeInstanceQuery.length - 1] : null;
        }

        if (currentActiveInstance) {
            let instanceState = this.instanceMap.get(currentActiveInstance);
            instanceState.active = false;

            let self = currentActiveInstance;
            self.hide && typeof self.hide === 'function' && self.hide();
        }
    }
}

export const $ccDropDown = new GlobalDropDownManager();
window['$ccDropDown'] = $ccDropDown;

export class DropDownPortal extends Component {
    constructor(props) {
        super(props);

        this.triggerClickDimmerFunc = this.triggerClickDimmer.bind(this);

        this.dimmerId = makeRandomID('J_CC_Dimmer_');
        // this.dimmerContainer = generateFixBodyDimmer();
        // this.dimmerContainer.addEventListener('click', this.triggerClickDimmerFunc);

        this.exportInstance();
    }

    exportInstance () {
        this.props.refInstance && typeof this.props.refInstance === 'function' && this.props.refInstance(this);
    }

    render() {
        let dropContainer = (
            <div
                className={classes({ [PORTAL_CONTAINER_CLASS]: true, 'dropdown-container': true })}
                style={{ opacity: 0 }}
            >
                {/*{this.props.withArrow && <span className="dropdown-top-arrow"></span>}*/}
                {this.props.children}
                {this.props.withArrow && <span className="dropdown-arrow"></span>}
            </div>
        );

        // this.props.withDimmer && (this.dimmerContainer.style.height = '100%');
        // this.dimmerContainer.style.height = '100%';
        let dimmerContainer = (
            <div id={this.dimmerId} className="drop-dimmer" style={{ height: '100%' }}>{dropContainer}</div>
        );
        // this.dimmerContainer = (
        //
        // )

        return ReactDom.createPortal(dimmerContainer, document.body);
    }

    componentDidMount() {
        this.dimmerContainer = document.getElementById(this.dimmerId);
        this.dimmerContainer.addEventListener('click', this.triggerClickDimmerFunc);

        this.updatePanelElements();
    }

    componentDidUpdate() {
        this.updatePanelElements();
    }

    componentWillUnmount() {
        // removeFixBodyDimmer(this.dimmerContainer);
    }

    // shouldComponentUpdate (newProps) {
    //     return newProps.visible !== this.props.visible;
    // }

    triggerClickDimmer(event) {
        if (event.target === this.dimmerContainer) {
            this.props.onOutsideClick &&
                typeof this.props.onOutsideClick === 'function' &&
                this.props.onOutsideClick();
        }
    }

    updatePanelElements() {
        var visible = !!this.props.visible;

        this.dimmerContainer.style.display = visible ? 'block' : 'none';

        if (visible) {
            this.dimmerContainer.style['z-index'] = modal.makeZIndex(this);
            this.adujstLayout();
        } else {
            modal.clearIndex(this);
            this.dimmerContainer.style['z-index'] = null;
            let portalContainer = this.dimmerContainer.getElementsByClassName(PORTAL_CONTAINER_CLASS)[0];
            portalContainer && (portalContainer.style.opacity = 0);
            portalContainer && (portalContainer.style.transition = ``);
        }
    }

    adjustArrowElements (portalContainer, bottomMode) {
        // let topArrowElement = null; // portalContainer.getElementsByClassName('dropdown-arrow')[0];
        // let bottomArrowElement = null; // portalContainer.getElementsByClassName('dropdown-arrow')[0];
        // if (this.props.withArrow) {
        //     topArrowElement = portalContainer.getElementsByClassName('dropdown-top-arrow')[0];
        //     bottomArrowElement = portalContainer.getElementsByClassName('dropdown-bottom-arrow')[0];
        //
        //     topArrowElement.style.display = bottomMode ? 'none' : 'block';
        //     bottomArrowElement.style.display = !bottomMode ? 'none' : 'block';
        // }

        let arrowElement = portalContainer.getElementsByClassName('dropdown-arrow')[0];
        if (arrowElement) {
            let needRemoveClassName = bottomMode ? 'dropdown-top-arrow' : 'dropdown-bottom-arrow';
            let needAddClassName = !bottomMode ? 'dropdown-top-arrow' : 'dropdown-bottom-arrow';

            arrowElement.classList.remove(needRemoveClassName);
            arrowElement.classList.add(needAddClassName);
        }

    }

    adujstLayout () {
        if (!this.props.visible) { return; }

        let portalContainer =
            this.dimmerContainer.getElementsByClassName(PORTAL_CONTAINER_CLASS)[0];
        
        // console.log(portalContainer.style.opacity);
        // portalContainer.style.opacity = 0;
        // portalContainer.style.transition = ``;

        let handlerEleId = this.props.handlerEleId;
        let handlerEle = document.getElementById(handlerEleId);

        let handlerRect = handlerEle.getBoundingClientRect();

        let relativeOffsetTop = (this.props.offset || {}).top || 0;
        let relativeOffsetLeft = (this.props.offset || {}).left || 0;

        let top = handlerRect.bottom + relativeOffsetTop;
        if (this.props.withArrow) { top += WithArrowPositionTopOffset; }
        portalContainer.style.top = top + 'px';
        portalContainer.style.left = handlerRect.left + relativeOffsetLeft + 'px';
        if (this.props.inheritWidth) {
            portalContainer.style.width = handlerRect.width + 'px';
        }
        // console.log("portalContainer");
        // console.log(portalContainer);
        let portalRect = portalContainer.getBoundingClientRect();
        // console.log(portalRect);
        let portalBottom = portalRect.bottom;
        let portalRight = portalRect.right;

        let containerRect = this.dimmerContainer.getBoundingClientRect();
        // console.log(containerRect);
        let containerBottom = containerRect.bottom;
        let containerRight = containerRect.right;
        if (portalBottom > containerBottom) {
            portalContainer.style.top = '';
            // portalContainer.style.bottom = (handlerRect.top + relativeOffsetTop) + 'px';

            let recoverTop = handlerRect.top; // NOT NEED RECOVER // this.props.withArrow ? (handlerRect.top - WithArrowPositionTopOffset) : handlerRect.top;
            top = (recoverTop - portalRect.height + relativeOffsetTop);
            this.props.withArrow && (top -= WithArrowPositionTopOffset);


            portalContainer.style.top = top + 'px';

            this.adjustArrowElements(portalContainer, true);
        } else {
            this.adjustArrowElements(portalContainer, false);
        }



        if (portalRight > containerRight) {
            // portalContainer.style.left = '';
            // portalContainer.style.bottom = (handlerRect.top + relativeOffsetTop) + 'px';
            // portalContainer.style.left = (handlerRect.left + handlerRect.width - portalRect.width + relativeOffsetLeft) + 'px';

            portalContainer.style.left = (handlerRect.left + relativeOffsetLeft - (portalRight - containerRight)) + 'px';
            if (this.props.withArrow) {
                let arrowElement = portalContainer.getElementsByClassName('dropdown-arrow')[0];

                arrowElement.style['margin-left'] = (portalRight - containerRight) + 'px';
            }
        }

        (this.props.withDimmer === false) && (this.dimmerContainer.style.height = '1px');

        portalContainer.style.transition = `opacity 293ms`;
        portalContainer.style.opacity = 1;

        // setTimeout(function () {
        //     portalContainer.style.opacity = 1;
        // }, 1000)

        // portalContainer.style.width = handlerRect.width + 'px';
    }
}

export default class DropDown extends Component {
    constructor(props) {
        super(props);

        this.state = {};

        this.state.visible = !!this.props.visible;

        this.exportInstance();

        $ccDropDown.injectInstance(this);
    }

    exportInstance () {
        this.props.refInstance && typeof this.props.refInstance === 'function' && this.props.refInstance(this);
    }

    hide () {
        this.setState({ visible: false }, () => this.triggerVisibleChange());

        $ccDropDown.deActive(this);
    }

    show () {
        this.setState({ visible: true }, () => this.triggerVisibleChange());

        $ccDropDown.active(this);
    }

    triggerHoverShow() {
        this.hoverInner = true;

        // $ccDropDown.setCurrentInstance(this);

        this.show();
    }

    triggerHoverHide() {
        this.hoverInner = false;

        // $ccDropDown.setCurrentInstance(null);

        setTimeout(() => {
            if (!this.hoverInner) {
                this.hide();
            }
        }, 100);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (
            newProps &&
            newProps.visible !== null &&
            newProps.visible !== undefined &&
            this.state.visible !== newProps.visible
        ) {
            this.setState({ visible: newProps.visible });

            newProps.visible && $ccDropDown.active(this);
            !newProps.visible && $ccDropDown.deActive(this);
            // !newProps.visible && $ccDropDown.setCurrentInstance(null);
        }
    }

    managerChildrenElements() {
        let children = React.Children.toArray(this.props.children);
        let trigger = this.props.trigger || ['hover'];
        let preventHide = this.props.preventHide;

        if (children.length < 1) {
            throw new Error('CCDropDown Must Contains at least 1 Element Children');
        }

        // if (this.props.disabled) {
        //     return null;
        // }

        this.triggerHandlerEle = children[0];
        this.dropEles = this.props.overlay || this.props.menu || [children[1]];

        let handlerEleId = this.triggerHandlerEle.props.id || makeRandomID(HANDLER_ID_PREFIX);

        if (this.props.disabled) { return; }

        if (
            !this.props.disabled &&
            ((!this.dropContainer && this.state.visible) || this.dropContainer)
        ) {
            // if (this.state.visible || this.dropContainer) {
            this.dropContainer = (
                <DropDownPortal
                    handlerEleId={handlerEleId}
                    visible={this.state.visible}
                    withArrow={this.props.withArrow}
                    withDimmer={trigger.indexOf('hover') == -1}
                    inheritWidth={!!this.props.inheritWidth}
                    offset={this.props.offset}
                    onOutsideClick={
                         () => trigger.indexOf('click') > -1 && (!preventHide) ? this.hide() : this.props.onOutsideClick && this.props.onOutsideClick()

                    }
                    refInstance={instance => (this.portalInstance = instance)}
                >
                    <div
                        onMouseEnter={
                            trigger.indexOf('hover') > -1 ? () => (this.hoverInner = true) : null
                        }
                        onMouseLeave={
                            trigger.indexOf('hover') > -1 && (!preventHide) ? () => this.triggerHoverHide() : null
                        }
                    >
                        {this.dropEles}
                    </div>
                </DropDownPortal>
            );
        }

        let triggerEventsListener = {};
        trigger.map(eventKey => {
            if (eventKey === 'hover') {
                triggerEventsListener['onMouseEnter'] = () => this.triggerHoverShow();
                if (!preventHide) {
                    triggerEventsListener['onMouseLeave'] = () => this.triggerHoverHide();
                }
            }
            if (eventKey === 'click') {
                let originalOnClick = this.triggerHandlerEle.props.onClick;

                triggerEventsListener['onClick'] = e => {
                    originalOnClick &&
                        typeof (originalOnClick === 'function') &&
                        originalOnClick(e);
                    // debugger
                    // $ccDropDown.setCurrentInstance(this);
                    // this.setState({ visible: true }, () => this.triggerVisibleChange());
                    this.show();
                };
            }
        });

        // let newProps = Object.assign(triggerEventsListener, this.triggerHandlerEle.props);
        let newProps = Object.assign({}, this.triggerHandlerEle.props, triggerEventsListener);

        this.triggerHandlerEle = React.cloneElement(
            this.triggerHandlerEle,
            Object.assign({}, newProps, {
                id: handlerEleId
            })
        );
    }

    render() {
        this.managerChildrenElements();

        return (
            <>
                {this.triggerHandlerEle}
                {this.dropContainer}
            </>
        );
    }

    triggerVisibleChange() {
        this.props.onVisibleChange &&
            typeof this.props.onVisibleChange === 'function' &&
            this.props.onVisibleChange(this.state.visible);
    }

    adujstLayout () {
        this.portalInstance && this.portalInstance.adujstLayout && this.portalInstance.adujstLayout()
    }

    componentWillUnmount () {
        $ccDropDown.unInjectInstance(this);
    }
}
