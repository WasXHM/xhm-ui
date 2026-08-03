import React, { Component, useState } from 'react';
import PropTypes from 'prop-types';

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

    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
    className: PropTypes.string
};

class Dialog extends Component {
    constructor(props) {
        super(props);

        this.dialogModalContainerId = this.getDialogModalContainerId();
        this.state = {
            title: this.props.title,
            toggle: !!this.props.toggle,
            startSubmitting: false
        };

        this.dialogCancel = this.dialogCancel.bind(this);
        this.dialogConfirm = this.dialogConfirm.bind(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            if (newProps.toggle !== this.state.toggle) {
                // this.state.toggle = newProps.toggle;
                this.setState({ toggle: newProps.toggle });
            }
        }
    }

    componentDidMount() {
        let modalDom = document.getElementById(this.dialogModalContainerId);

        // console.log(modalDom);

        document.body.appendChild(modalDom);
    }

    componentWillUnmount() {
        let modalDom = document.getElementById(this.dialogModalContainerId);

        modalDom && document.body.removeChild(modalDom);
    }

    dialogCancel() {
        let resultPromise = Promise.resolve(
            this.props.onCancel && typeof this.props.onCancel === 'function'
                ? this.props.onCancel()
                : true
        );

        resultPromise.then(result => {
            if (result !== false) {
                // this.state.toggle = false;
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
            // this.state.startSubmitting = true;
            return this.setState({ startSubmitting: true }, () => {
                let resultPromise = Promise.resolve(
                    this.props.onConfirm && typeof this.props.onConfirm === 'function'
                        ? this.props.onConfirm()
                        : true
                );

                resultPromise.then(result => {
                    if (result !== false) {
                        // this.state.toggle = false;
                        // this.state.startSubmitting = false;
                        this.setState(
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
                });
            });
        }
    }

    render() {
        !this.state.toggle && modal.clearIndex(this);

        return (
            <div
                id={this.dialogModalContainerId}
                className={classes({ 'xhm-dialog-model': true, active: this.state.toggle })}
                style={{ zIndex: this.state.toggle && modal.makeZIndex(this) }}
            >
                {this.state.toggle && (
                    <div className={classes({ 'xhm-dialog': true, [this.props.className]: true })}>
                        {this.state.title && (
                            <div className="xhm-dialog-header">
                                <span>{this.state.title}</span>
                                <span
                                    className="xhm-dialog-header-close-icon iconfont cuicon-cancel"
                                    onClick={this.dialogCancel}
                                ></span>
                            </div>
                        )}
                        <div className="xhm-dialog-content">{this.props.children}</div>
                        <div
                            className={classes({
                                'xhm-dialog-footer': true,
                                'with-header': this.state.title
                            })}
                        >
                            <Button onClick={this.dialogCancel}>取消</Button>
                            <Button
                                onClick={this.dialogConfirm}
                                type="primary"
                                loading={this.state.startSubmitting}
                                disabled={this.props.confirmEnable === false}
                            >
                                确认
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        );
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
    let [toggle, setToggle] = useState(false);

    let open = function () {
        setToggle(true);
    };

    let close = function () {
        props.onClosed && typeof props.onClosed === 'function' && props.onClosed();
        setToggle(false);
    };

    let RenderContent = props && props.render;

    let dialog = (
        <Dialog toggle={toggle} {...props} onClosed={close}>
            {RenderContent && <RenderContent />}
        </Dialog>
    );

    return [open, close, dialog];
    // return { open, close, dialog };
};

export const useConfirmDialog = function (props = {}) {
    let [confirmData, setConfirmData] = useState({});

    let defaultTitle = props.title;
    let defaultMessage = props.message || '';
    let defaultOnConfirm = props.onConfirm;

    let title = confirmData.title || defaultTitle;
    let message = confirmData.message || defaultMessage;
    let onConfirm = confirmData.onConfirm || defaultOnConfirm;

    let [open, close, confirmDialog] = useDialog({
        onConfirm: onConfirm,
        render: function () {
            return (
                <div className="xhm-confirm-dialog-content">
                    {title && (
                        <div className="xhm-confirm-dialog-title">
                            <span className="info-icon iconfont cuicon-info"></span>
                            {title}
                        </div>
                    )}
                    {message && <div className="xhm-confirm-dialog-message">{message}</div>}
                </div>
            );
        }
    });

    let confirmOpen = function (data) {
        data && setConfirmData(data);
        return open();
    };

    return [confirmOpen, close, confirmDialog];
};

export default Dialog;
