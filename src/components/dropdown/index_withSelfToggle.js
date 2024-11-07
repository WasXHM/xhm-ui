import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { makeRandomID } from './../../utils';

import { OutsideClickContainer } from './../../core/outsideClickContainer';
import { AppendToBodyElementContainer } from './../../core/appendToBodyElementContainer';

const propTypes = {
    toggle: PropTypes.bool,
    clickOutsideHide: PropTypes.bool,
    onOpened: PropTypes.func,
    onClosed: PropTypes.func,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node])
};

class DropDown extends Component {
    constructor(props) {
        super(props);

        this.eleDomId = makeRandomID();

        this.state = {};
        this.state.toggle = !!this.props.toggle;
        this.state.clickOutsideHide = this.props.clickOutsideHide !== false;

        this.close = this.close.bind(this);
    }

    close() {
        // this.state.toggle = false;
        this.setState({ toggle: false }, () => {
            this.props.onClosed &&
                typeof this.props.onClosed === 'function' &&
                this.props.onClosed();
        });
    }

    open() {
        // this.state.toggle = true;
        this.setState({ toggle: true }, () => {
            this.props.onOpened &&
                typeof this.props.onOpened === 'function' &&
                this.props.onOpened();
        });
    }

    toggleDropdown(toggle) {
        if (toggle) {
            setTimeout(() => {
                this.open();
            }, 10);
        } else {
            this.close();
        }
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps && this.state.toggle !== newProps.toggle) {
            this.toggleDropdown(newProps.toggle);
        }
    }

    render() {
        return this.state.toggle ? (
            <AppendToBodyElementContainer className="dropdown-container dropdown-panel-container">
                <OutsideClickContainer id={this.eleDomId} outsideClick={this.close}>
                    {this.props.children}
                </OutsideClickContainer>
            </AppendToBodyElementContainer>
        ) : null;
    }
}

DropDown.propTypes = propTypes;

export default DropDown;
