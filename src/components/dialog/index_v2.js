import React, { Component, useState } from 'react';
import ReactDom from 'react-dom';
import PropTypes from 'prop-types';

import Tw from './../translate';

import Button from './../button';
import { classes } from './../../utils';
import modal from './../../core/modal';

const propTypes = {
    title: PropTypes.string,
    toggle: PropTypes.bool,
    onCancel: PropTypes.func,
    onClosed: PropTypes.func,
    onConfirm: PropTypes.func,
    confirmEnable: PropTypes.bool,
    confirmText: PropTypes.string,
    cancelText: PropTypes.string,

    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
    className: PropTypes.string
};

class Dialog extends Component {
    constructor(props) {
        super(props);

        this.dialogModalContainerId = this.getDialogModalContainerId();
        this.state = {
            toggle: !!this.props.toggle,
            startSubmitting: false,
            zIndex: null
        };

        this.dialogCancel = this.dialogCancel.bind(this);
        this.dialogConfirm = this.dialogConfirm.bind(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            if (newProps.toggle !== this.state.toggle) {
                let zIndex = newProps.toggle && !this.state.zIndex ? modal.makeZIndex(this) : this.state.zIndex;
                this.setState({
                    toggle: newProps.toggle,
                    zIndex: zIndex
                });
            }
        }
    }

    dialogCancel() {
        let resultPromise = Promise.resolve(
            this.props.onCancel && typeof this.props.onCancel === 'function'
                ? this.props.onCancel()
                : true
        );

        resultPromise.then(result => {
            if (result !== false) {
                this.setState({ toggle: false }, () => {
                    this.props.onClosed &&
                        typeof this.props.onClosed === 'function' &&
                        this.props.onClosed();
                });
            }
        });
    }
    dialogConfirm() {
        if (!this.state.startSubmitting) {
            return this.setState({ startSubmitting: true }, () => {
                let resultPromise = Promise.resolve(
                    this.props.onConfirm && typeof this.props.onConfirm === 'function'
                        ? this.props.onConfirm()
                        : true
                );

                console.log('resultPromise', resultPromise);

                resultPromise.then(result => {
                    console.log('result', result);
                    if (result !== false) {
                        return this.setState(
                            {
                                toggle: false,
                                startSubmitting: false
                            },
                            () => {
                                this.props.onClosed &&
                                    typeof this.props.onClosed === 'function' &&
                                    this.props.onClosed();
                            }
                        );
                    }
                    return this.setState({
                        startSubmitting: false
                    });
                });
            });
        }
    }

    // renderModelContainer () {
    //     return (
    //         <div
    //             id={this.dialogModalContainerId}
    //             className={classes({ 'xhm-dialog-model': true, active: this.state.toggle })}
    //             style={{ zIndex: this.state.toggle && modal.makeZIndex(this) }}
    //         >
    //         </div>
    //     )
    // }

    manageModelClasses () {
        return { 'xhm-dialog-model': true, active: this.state.toggle };
    }
    // manageClasses () {
    //
    // }

    renderBody () {
        return (
            <div className={classes({ 'xhm-dialog': true, [this.props.className]: true })}>
                {this.props.title && (
                    <div className="xhm-dialog-header">
                        <span>{this.props.title}</span>
                        <span
                            className="xhm-dialog-header-close-icon iconfont cuicon-cancel"
                            onClick={this.dialogCancel}
                         />
                    </div>
                )}
                <div className="xhm-dialog-content">{this.props.children}</div>
                <div
                    className={classes({
                        'xhm-dialog-footer': true,
                        'with-header': this.props.title
                    })}
                >
                    <Button onClick={this.dialogCancel}><Tw>{this.props.cancelText || 'CANCEL'}</Tw></Button>
                    <Button
                        onClick={this.dialogConfirm}
                        type="primary"
                        loading={this.state.startSubmitting}
                        disabled={this.props.confirmEnable === false}
                    >
                        <Tw>{this.props.confirmText || 'CONFIRM'}</Tw>
                    </Button>
                </div>
            </div>
        );
    }

    render() {
        // !this.state.toggle && modal.clearIndex(this);
        // debugger
        let modelContainer = (
            <div
                id={this.dialogModalContainerId}
                className={classes(this.manageModelClasses())}
                style={{ zIndex: this.state.zIndex }}
            >
                {this.state.toggle && this.renderBody()}
            </div>
        );

        return ReactDom.createPortal(modelContainer, document.body);

        // return (
        //
        // );
    }
    //
    // <span className="xhm-dialog-cancel-btn" onClick={this.dialogCancel}>
    //   取消
    // </span>
    // <span className="xhm-dialog-confirm-btn" onClick={this.dialogConfirm}>
    //   {this.state.startSubmitting ? 'Submiting...' : '确认'}
    // </span>

    getDialogModalContainerId() {
        let randomId = (Math.random() * 100).toFixed() + '_' + Date.now();
        return 'J_CC_Dialog_' + randomId;
    }
}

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

    let dialog = (
        <Dialog {...props} toggle={toggle} onClosed={close}>
            {RenderContent && <RenderContent />}
        </Dialog>
    );

    return [open, close, dialog];
    // return { open, close, dialog };
};

export const useConfirmDialog = function (props = {}) {
    const [confirmData, setConfirmData] = useState(props);

    const { title, message } = confirmData;
    const [open, close, confirmDialog] = useDialog({
        ...confirmData,
        render: function () {
            return (
                <div className="xhm-confirm-dialog-content">
                    {title && (
                        <div className="xhm-confirm-dialog-title">
                            <span className="info-icon iconfont cuicon-info" />
                            {title}
                        </div>
                    )}
                    {message && <div className="xhm-confirm-dialog-message">{message}</div>}
                </div>
            );
        }
    });

    const confirmOpen = function (data) {
        data && setConfirmData(data);
        return open();
    };

    return [confirmOpen, close, confirmDialog];
};

export default Dialog;
