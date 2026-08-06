import React, { useState, useCallback, useEffect, useRef } from 'react';
import ReactDom from 'react-dom';
import PropTypes from 'prop-types';

import Tw from './../translate';

import Button from './../button';
import { classes } from './../../utils';
import modal from './../../core/modal';

//hooks 改写 component 版本
const propTypes = {
    title: PropTypes.string,
    toggle: PropTypes.bool,
    onCancel: PropTypes.func,
    onClosed: PropTypes.func,
    onConfirm: PropTypes.func,
    confirmEnable: PropTypes.bool,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
    modelId: PropTypes.string,
    id: PropTypes.string,
    className: PropTypes.string,
    modelClassName: PropTypes.string,
    style: PropTypes.object,
    confirmText: PropTypes.string,
    cancelText: PropTypes.string,
    hideTitleBar: PropTypes.bool,
    hideBarLine: PropTypes.bool,
    hideFooter: PropTypes.bool
};

function getDialogModalContainerId() {
    let randomId = (Math.random() * 100).toFixed() + '_' + Date.now();
    return 'J_CC_Dialog_Model_' + randomId;
}
function getDialogId() {
    let randomId = (Math.random() * 100).toFixed() + '_' + Date.now();
    return 'J_CC_Dialog_' + randomId;
}

const Dialog = props => {
    let {
        toggle: propsToggle,
        confirmEnable,
        title,
        id, modelId,
        className,
        onCancel,
        onConfirm,
        onClosed,
        confirmText,
        cancelText,
        children,
        hideTitleBar,
        hideBarLine,
        hideFooter
    } = props;
    propsToggle = !!propsToggle;

    const [dialogModalContainerId] = useState(() => modelId || getDialogModalContainerId());
    const [dialogId] = useState(() => id || getDialogId());

    const [toggle, setToggle] = useState(propsToggle);
    const [zIndex, setZIndex] = useState(null);
    const zIndexRef = useRef(zIndex);
    zIndexRef.current = zIndex;
    const firstRenderedRef = useRef(false);
    const onClosedRef = useRef(onClosed);
    onClosedRef.current = onClosed;

    const [startSubmitting, setStartSubmitting] = useState(false);
    const dialogCancel = useCallback(() => {
        const resultPromise = Promise.resolve(
            onCancel && typeof onCancel === 'function' ? onCancel() : true
        );
        resultPromise.then(result => {
            if (result !== false) {
                setToggle(false);
                // onClosed && typeof onClosed === 'function' && onClosed();
            }
        });
    }, [onCancel]);

    const dialogConfirm = useCallback(() => {
        if (!startSubmitting) {
            setStartSubmitting(true);
            const resultPromise = Promise.resolve(
                onConfirm && typeof onConfirm === 'function' ? onConfirm() : true
            );
            resultPromise.then(result => {
                if (result !== false) {
                    setToggle(false);
                    // onClosed && typeof onClosed === 'function' && onClosed();
                }
                setStartSubmitting(false);
            });
        }
    }, [onConfirm, startSubmitting]);

    useEffect(() => {
        setToggle(propsToggle);
    }, [propsToggle]);

    useEffect(() => {
        if (!zIndexRef.current && toggle) {
            setZIndex(modal.makeZIndex(dialogModalContainerId));
        } else if (!toggle) {
            modal.clearIndex(dialogModalContainerId);
            setZIndex(null);
        }
    }, [dialogModalContainerId, toggle]);

    useEffect(() => {
        if (firstRenderedRef.current && !toggle) {
            const currentOnClosed = onClosedRef.current;
            currentOnClosed && typeof currentOnClosed === 'function' && currentOnClosed();
        }
        firstRenderedRef.current = true;
    }, [toggle]);

    const modelContainer = (
        <div
            id={dialogModalContainerId}
            className={classes({ 'xhm-dialog-model': true, [props.modelClassName]: !!props.modelClassName, active: toggle })}
            style={{ zIndex: zIndex }}
        >
            {toggle && (
                <div id={dialogId} className={classes({ 'xhm-dialog': true, [className]: !!className })} style={Object.assign({}, props.style, { })}>
                    {!hideTitleBar && props.title && (
                        <div
                            className={classes({
                                'xhm-dialog-header': true,
                                'hide-bar-line': hideBarLine
                            })}
                        >
                            <span>{title}</span>
                            <span
                                className="xhm-dialog-header-close-icon iconfont cuicon-cancel"
                                onClick={dialogCancel}
                             />
                        </div>
                    )}
                    <div className="xhm-dialog-content">{children}</div>
                    {!hideFooter && (
                        <div
                            className={classes({
                                'xhm-dialog-footer': true,
                                'with-header': title,
                                'hide-bar-line': hideBarLine
                            })}
                        >
                            <Button onClick={dialogCancel}><Tw>{cancelText || 'CANCEL'}</Tw></Button>
                            <Button
                                onClick={dialogConfirm}
                                type="primary"
                                loading={startSubmitting}
                                disabled={confirmEnable === false}
                            >
                                <Tw>{confirmText || 'CONFIRM'}</Tw>
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );

    return ReactDom.createPortal(modelContainer, document.body);
};

Dialog.propTypes = propTypes;

export const useDialog = function (props) {
    let [toggle, setToggle] = useState(props.toggle);

    let open = function () {
        setToggle(true);
    };

    let close = function () {
        props.onClosed && typeof props.onClosed === 'function' && props.onClosed();
        setToggle(false);
    };

    let RenderContent = props && props.render;
    let renderContent = RenderContent ? (
        typeof RenderContent === 'function' ? <RenderContent /> : RenderContent
    ) : null;

    let dialog = (
        <Dialog {...props} toggle={toggle} onClosed={close}>
            {/*{RenderContent && <RenderContent />}*/}
            { renderContent }
        </Dialog>
    );

    return [open, close, dialog];
    // return { open, close, dialog };
};

export const useConfirmDialog = function (props = {}) {
    const [confirmData, setConfirmData] = useState(props);

    const { title, message, cancelText, confirmText, icon, iconClassName } = confirmData;

    let renderContent = confirmData.render || function () {
        let iconName = iconClassName || 'cuicon-Warning32';
        return (
            <div className="xhm-confirm-dialog-content">
                {title && (
                    <div className="xhm-confirm-dialog-title">
                        {icon ? (
                            icon
                        ) : (
                            <span className={`info-icon iconfont ${iconName}`} />
                        )}
                        {title}
                    </div>
                )}
                {message && <div className="xhm-confirm-dialog-message">{message}</div>}
            </div>
        );
    };

    const [open, close, confirmDialog] = useDialog({
        cancelText,
        confirmText,
        hideTitleBar: true,
        hideBarLine: true,
        className: 'xhm-confirm-dialog',
        ...confirmData,
        render: renderContent
    });

    const confirmOpen = function (data) {
        data && setConfirmData(data);
        return open();
    };

    return [confirmOpen, close, confirmDialog];
};

Dialog.confirm = function (props = {}) {
    let newNode = document.createElement('DIV');
    document.body.appendChild(newNode);

    const promiseCallbackMap = {};

    const { title, message, cancelText, confirmText, icon, iconClassName } = props;

    const confirmProps = {
        ...props,
        title, message, cancelText, confirmText, icon, iconClassName,
        toggle: true,
        onConfirm: function () {
            promiseCallbackMap['resolve'] && typeof promiseCallbackMap['resolve'] === 'function' && promiseCallbackMap['resolve']();
        },
        onCancel: function () {
            promiseCallbackMap['reject'] && typeof promiseCallbackMap['reject'] === 'function' && promiseCallbackMap['reject']();
        },
        onClosed: function () {
            document.body.removeChild(newNode);
        }
    };

    let iconName = iconClassName || 'cuicon-Warning32';

    let RenderContent = props && props.render;
    let renderContent = RenderContent ? (
        typeof RenderContent === 'function' ? <RenderContent /> : RenderContent
    ) : (
        <div className="xhm-confirm-dialog-content">
            {title && (
                <div className="xhm-confirm-dialog-title">
                    {icon ? (
                        icon
                    ) : (
                        <span className={`info-icon iconfont ${iconName}`} />
                    )}
                    {title}
                </div>
            )}
            {message && <div className="xhm-confirm-dialog-message">{message}</div>}
        </div>
    );

    let dialog = (
        <Dialog
            className='xhm-confirm-dialog'
            hideTitleBar
            hideBarLine
            {...confirmProps}
        >
            {renderContent}
        </Dialog>
    );

    ReactDom.render(dialog, newNode);

    return new Promise(function (resolve, reject) {
        promiseCallbackMap['resolve'] = resolve;
        promiseCallbackMap['reject'] = reject;
    });
};

Dialog.alert = function (props) {
    let newNode = document.createElement('DIV');
    document.body.appendChild(newNode);

    const alertProps = {
        style: { maxWidth: '90%' },
        ...props,
        toggle: true,
        onClosed: function () {
            document.body.removeChild(newNode);
        }
    };

    let RenderContent = props && props.render;
    let renderContent = RenderContent ? (
        typeof RenderContent === 'function' ? <RenderContent /> : RenderContent
    ) : (
        <div className="xhm-confirm-dialog-content">
            {alertProps.message && <div className="xhm-confirm-dialog-message">{alertProps.message}</div>}
        </div>
    );

    let dialog = (
        <Dialog
            className='xhm-confirm-dialog'
            hideFooter
            {...alertProps}
        >
            {renderContent}
        </Dialog>
    );

    ReactDom.render(dialog, newNode);
};

export default Dialog;
