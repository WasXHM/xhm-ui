import React, { useState, useEffect, useRef, useMemo, useCallback, Component } from 'react';
import ReactDom from 'react-dom';

import { classes, makeRandomID, generateFixBodyDimmer, removeFixBodyDimmer, removeFromArray } from './../../utils';
import AnyMap from './../../core/anyMap';

import PropTypes from 'prop-types';
const propTypes = {
    title: PropTypes.string,
    toggle: PropTypes.bool,
    onCancel: PropTypes.func,
    onClosed: PropTypes.func,
    onConfirm: PropTypes.func,
    confirmEnable: PropTypes.bool,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
    className: PropTypes.string,
    confirmText: PropTypes.string,
    cancelText: PropTypes.string,
    hideTitleBar: PropTypes.bool,
    hideBarLine: PropTypes.bool,
    hideFooter: PropTypes.bool,
    displayTime: PropTypes.number,
    type: PropTypes.oneOf(['success', 'warn', 'error'])
};

import Dialog from './../dialog/index_v3';

const MessageVerticalMargin = 20; // 多消息体垂直间距
const DefaultDisplayTime = 3000; // 显示维持时间， 默认 3 秒
const CommonIconTypeClassNameMap = {
    'success': 'cuicon-restart1',
    'warn': 'cuicon-info',
    'error': 'cuicon-remove2',
};

class GlobalMessageManager {
    constructor (props) {
        this.instanceMap = new AnyMap();
        this.instanceList = [];

        this.map = {};
        this.list = [];

        this.updateTimeoutFlag = null;
    }

    register (messageId, data) {
        this.map[messageId] = this.map[messageId] || { messageId: messageId, visibleIndex: -1 };
        this.map[messageId] = Object.assign(this.map[messageId], data);
        this.list.indexOf(messageId) === -1 && this.list.push(messageId);
    }

    unRegister (messageId) {
        // this.map[messageId] = null;
        delete this.map[messageId];
        let targetIdx = this.list.indexOf(messageId);
        this.list.splice(targetIdx, 1);
    }

    updateToggle (targetMessageId, toggle) {
        // this.map[targetMessageId] && (this.map[targetMessageId].toggle = toggle);
        if (this.map[targetMessageId]) {
            if (toggle) {
                let visibleIndexList = this.list.map(messageId => this.map[messageId]).map(data => (parseInt(data.visibleIndex)));
                let maxVisibleIndex = Math.max.apply(null, visibleIndexList);
                this.map[targetMessageId].visibleIndex = maxVisibleIndex + 1;
            } else {
                let visibleIndex = this.map[targetMessageId].visibleIndex;
                for (let i = 0; i < this.list.length; i++) {
                    let messageId = this.list[i];
                    let data = this.map[messageId];
                    (this.map[messageId].visibleIndex > visibleIndex) && (this.map[messageId].visibleIndex--);
                }
                this.map[targetMessageId].visibleIndex = -1;
            }
            this.map[targetMessageId].toggle = toggle;

            window.clearTimeout(this.updateTimeoutFlag);
            this.updateTimeoutFlag = window.setTimeout(() => {
                let visibleMessageDataList = this.list.map(messageId => this.map[messageId]).filter(data => data.toggle).sort(function (l, r) { return l.visibleIndex < r.visibleIndex ? -1 : 1; });
                // console.log(visibleMessageDataList.map(data => document.getElementById(data.messageId)));

                let marginTopOffset = 0;
                for (let i = 0; i < visibleMessageDataList.length; i++) {
                    let data = visibleMessageDataList[i];
                    let messageDom = document.getElementById(data.messageId);

                    if (messageDom) {
                        messageDom.style.transition = 'margin-top 200ms';
                        messageDom.style['margin-top'] = marginTopOffset + 'px';

                        let currentRect = messageDom.getBoundingClientRect();
                        marginTopOffset = marginTopOffset + currentRect.height + MessageVerticalMargin;
                    }
                };
            }, 0);
        }
    }

    commonAlert (messageContent, type, displayTime) {
        let newNode = document.createElement('DIV');
        document.body.appendChild(newNode);


        let messageComponent = (
            <Message
                toggle
                type={type}
                displayTime={displayTime || DefaultDisplayTime}
                onClosed={function () { document.body.removeChild(newNode); }}
                >
                {messageContent}
            </Message>
        );

        return ReactDom.render(messageComponent, newNode);
    }

    alert (messageContent, displayTime) {
        return this.commonAlert(messageContent, null, displayTime);
    }

    success (messageContent, displayTime) {
        return this.commonAlert(messageContent, 'success', displayTime);
    }
    warn (messageContent, displayTime) {
        return this.commonAlert(messageContent, 'warn', displayTime);
    }
    error (messageContent, displayTime) {
        return this.commonAlert(messageContent, 'error', displayTime);
    }
}

const globalMessageManager = new GlobalMessageManager();

window['globalMessageManager'] = globalMessageManager;

function getMessageId() {
    let randomId = (Math.random() * 1000).toFixed() + '_' + Date.now();
    return 'J_CC_Message_' + randomId;
}

const Message = function (props) {
    let domRef = useRef(null);

    let hideFooter = props.hideFooter !== false; // ? true : false;
    let hideBarLine = props.hideBarLine !== false;
    let hideTitleBar = props.hideTitleBar !== false;
    let displayTime = props.displayTime || DefaultDisplayTime;
    const displayTimeRef = useRef(displayTime);
    displayTimeRef.current = displayTime;
    let type = props.type;

    let [ toggle, setToggle ] = useState(props.toggle);

    const messageId = useMemo(() => getMessageId(), []);
    const onVisibleChangeFromGlobal = useCallback(function () {

    }, []);

    useEffect(function () {
        globalMessageManager.register(messageId, { onVisibleChange: onVisibleChangeFromGlobal });
        return function () {
            globalMessageManager.unRegister(messageId);
        };
    }, [messageId, onVisibleChangeFromGlobal]);

    useEffect(function () {
        setToggle(currentToggle =>
            props.toggle !== currentToggle ? props.toggle : currentToggle
        );
    }, [props.toggle]);

    useEffect(function () {
        let hideTimer = null;
        if (toggle) {
            hideTimer = setTimeout(function () {
                setToggle(false);
            }, displayTimeRef.current);
        }
        globalMessageManager.updateToggle(messageId, toggle);
        return function () {
            hideTimer && clearTimeout(hideTimer);
        };
    }, [messageId, toggle]);

    let iconClassName = null;
    type && CommonIconTypeClassNameMap[type] && (iconClassName = CommonIconTypeClassNameMap[type]);

    return (
        <Dialog
            id={messageId}
            {...props}
            modelClassName="xhm-message-model"
            className={classes({ 'xhm-message': true, [type]: !!type })}
            toggle={toggle}
            hideFooter={hideFooter}
            hideBarLine={hideBarLine}
            hideTitleBar={hideTitleBar}
        >
            <div className="message-wrap">
                { iconClassName && <span className={classes({ 'message-icon iconfont': true, [iconClassName]: !!iconClassName })} />}<span className="message-content">{props.children}</span>
            </div>
        </Dialog>
    );
};

Message.propTypes = propTypes;

export const message = globalMessageManager;

Message.alert = function (messageContent, displayTime) {
    globalMessageManager.alert(messageContent, displayTime);
};
Message.success = function (messageContent, displayTime) {
    globalMessageManager.success(messageContent, displayTime);
};
Message.warn = function (messageContent, displayTime) {
    globalMessageManager.warn(messageContent, displayTime);
};
Message.error = function (messageContent, displayTime) {
    globalMessageManager.error(messageContent, displayTime);
};

export default Message;
