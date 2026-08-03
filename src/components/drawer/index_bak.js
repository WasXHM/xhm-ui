import React, { Component } from 'react';
import PropTypes from 'prop-types';

import Button from './../button';

const propTypes = {
    title: PropTypes.string,
    toggle: PropTypes.bool,
    parentAsContainer: PropTypes.bool,
    clickOutsideHide: PropTypes.bool,
    onOpened: PropTypes.func,
    onClosed: PropTypes.func,
    onConfirm: PropTypes.func,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node])
};

class Drawer extends Component {
    constructor(props) {
        super(props);
        this.drawerModalContainerId = this.getDrawerModalContainerId();
        this.state = {
            toggle: this.props.toggle
        };
    }

    getDrawerModalContainerId() {
        let randomId = (Math.random() * 100).toFixed() + '_' + Date.now();
        return 'J_CC_Drawer_' + randomId;
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            this.setState({ toggle: newProps.toggle });
        }
    }

    componentDidMount() {
        if (!this.props.parentAsContainer) {
            let modalDom = document.getElementById(this.drawerModalContainerId);

            document.body.appendChild(modalDom);
        }
    }

    componentWillUnmount() {
        if (!this.props.parentAsContainer) {
            let modalDom = document.getElementById(this.drawerModalContainerId);

            modalDom && document.body.removeChild(modalDom);
        }
    }

    triggerOnOpened() {
        let props = this.props || {};
        props.onOpened && typeof props.onOpened === 'function' && props.onOpened();
    }

    triggerOnClosed() {
        let props = this.props || {};
        props.onClosed && typeof props.onClosed === 'function' && props.onClosed();
    }

    triggerOnConfirm() {
        let props = this.props || {};
        props.onConfirm && typeof props.onConfirm === 'function' && props.onConfirm();
    }

    cancel() {
        this.setState({ toggle: false });
        this.triggerOnClosed();
    }

    confirm() {
        this.setState({ toggle: false });
        this.triggerOnConfirm();
        this.triggerOnClosed();
    }

    render() {
        return (
            <div
                id={this.drawerModalContainerId}
                className="xhm-drawer"
                style={{ display: this.state.toggle ? 'block' : 'none' }}
            >
                <div
                    className="drawer-mask"
                    onClick={() => {
                        this.props.clickOutsideHide ? this.cancel() : '';
                    }}
                ></div>
                <div className="drawer-wrap">
                    <div className="drawer-header">
                        <div className="drawer-title">{this.props.title}</div>
                        <div className="drawer-btn">
                            <Button
                                value="取消"
                                onClick={() => {
                                    this.cancel();
                                }}
                            />
                            <Button
                                type="primary"
                                value="确定"
                                onClick={() => {
                                    this.confirm();
                                }}
                            />
                        </div>
                    </div>
                    <div className="drawer-content">{this.props.children}</div>
                </div>
            </div>
        );
    }
}

Drawer.propTypes = propTypes;

export default Drawer;
