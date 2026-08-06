import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { checkEllipsis, notNU } from '../../utils';

import modal from './../../core/modal';

import Popup from '../popup';
class Tooltip extends Popup {
    constructor (props) {
        super(props);
    }

    triggerHanlderEnter () {
        this.enterHandler = true;

        setTimeout(() => {
            let visible = false;
            let mode = this.props.mode;

            if (mode === 'visible' || !notNU(mode)) {
                visible = true;
            } else if (mode === 'auto') {
                let contentDom = this.triggerEleDom;
                visible = checkEllipsis(contentDom);
            }

            this.setState({ visible: visible });
        }, 10);
    }
}

const propTypes = {
    panelHold: PropTypes.bool,
    offset: PropTypes.object,
    mode: PropTypes.string,
    children: PropTypes.node.isRequired
};

Tooltip.propTypes = propTypes;

const RELATIVE_OFFSET_TOP = 2;
const RELATIVE_OFFSET_LEFT = 2;

const getTooltipPosition = function (handler) {
    let handlerRect = handler.getBoundingClientRect();

    let docScrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    let docScrollLeft = document.documentElement.scrollLeft || document.body.scrollLeft;

    let top = handlerRect.bottom + docScrollTop + RELATIVE_OFFSET_TOP + 'px';
    let left = handlerRect.left + docScrollLeft + RELATIVE_OFFSET_LEFT + 'px';

    return { top, left };
};

const createTooltipElement = function () {
    let domEle = document.createElement('DIV');
    domEle.className = 'xhm-popup-portal';
    domEle.style.position = 'absolute';
    // domEle.style.color = 'red';

    return domEle;
};

const showTooltip = function (handler, tooltipEle) {
    let { top, left } = getTooltipPosition(handler);

    // let zIndex = modal.makeZIndex(tooltipEle);

    tooltipEle.style.top = top;
    tooltipEle.style.left = left;
    tooltipEle.style.display = 'block';
    tooltipEle.style['z-index'] = 10000; //zIndex;

    tooltipEle.innerHTML = handler.innerText;

    document.body.appendChild(tooltipEle);

    return tooltipEle;
};

class GlobalTooltipManager {
    constructor () {
        this.componentDataMap = {};
    }

    appendTooltip (targetClassNameSelector, mode) {
        let componentData = this.componentDataMap[targetClassNameSelector] || {};
        componentData.targetClassNameSelector = targetClassNameSelector;
        componentData.mode = mode;

        if (componentData['onMouseover']) {
            document.removeEventListener('mouseenter', componentData['onMouseover'], true);
        }

        componentData['domEle'] = componentData['domEle'] || createTooltipElement();

        componentData['onMouseover'] = function (e) {
            let target = e.target;

            if (!target || !target.matches || !target.matches(targetClassNameSelector)) {
                // console.log(target.className);
                return;
            }

            if (mode === 'visible' || checkEllipsis(target)) {
                target.removeEventListener('mouseleave', componentData['onMouseleave']);
                target.addEventListener('mouseleave', componentData['onMouseleave']);

                componentData.handlerTarget = target;

                let tooltipDomEle = componentData['domEle'];

                showTooltip(target, tooltipDomEle);

                clearTimeout(componentData['onMouseleave'].leaveTimeoutFlag);
            }
        };

        componentData['onMouseleave'] = function (e) {
            let target = e.target;

            if (componentData.handlerTarget === target) {
                let tooltipDomEle = componentData['domEle'];

                tooltipDomEle.style.display = 'none';
                tooltipDomEle.style['z-index'] = 0;
                // modal.clearIndex(tooltipDomEle);

                target.removeEventListener('mouseleave', componentData['onMouseleave']);
            }

            clearTimeout(componentData['onMouseleave'].leaveTimeoutFlag);

            componentData['onMouseleave'].leaveTimeoutFlag = setTimeout(function () {
                let tooltipDomEle = componentData['domEle'];

                document.body.removeChild(tooltipDomEle);
            }, 200);

        };

        document.addEventListener('mouseenter', componentData['onMouseover'], true);

        this.componentDataMap[targetClassNameSelector] = componentData;
    }

    removeTooltip (targetClassNameSelector) {
        let componentData = this.componentDataMap[targetClassNameSelector] || {};

        if (componentData['onMouseover']) {
            document.removeEventListener('mouseenter', componentData['onMouseover'], true);
        }

        this.componentDataMap[targetClassNameSelector] = null;
    }
}

export const $ccTooltip = new GlobalTooltipManager();

window['$ccTooltip'] = $ccTooltip;

export default Tooltip;
