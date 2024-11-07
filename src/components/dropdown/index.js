import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { makeRandomID, sendDomToBody, receiveDomFromBody, inheritDomAttr } from './../../utils';

import { OutsideClickContainer } from './../../core/outsideClickContainer';
// import { AppendToBodyElementContainer } from './../../core/appendToBodyElementContainer';

const propTypes = {
    toggleMode: PropTypes.string,
    toggle: PropTypes.bool,
    onOpened: PropTypes.func,
    onClosed: PropTypes.func,
    onOutsideClick: PropTypes.func,
    onInsideClick: PropTypes.func,
    offset: PropTypes.object,
    children: PropTypes.oneOfType([
        PropTypes.arrayOf(PropTypes.node),
        PropTypes.node,
        PropTypes.object
    ])
};

class DropDown extends Component {
    constructor(props) {
        super(props);

        this.eleDomId = makeRandomID();

        this.state = {};
        this.state.toggleMode = this.props.toggleMode === 'if' ? 'if' : 'show';
        this.state.toggle = !!this.props.toggle;
        // this.state.clickOutsideHide = this.props.clickOutsideHide !== false;

        this.close = this.close.bind(this);
        this.outsideClick = this.outsideClick.bind(this);
        this.insideClick = this.insideClick.bind(this);
    }

    close() {
        // this.state.toggle = false;
        // this.updateAbsPostion();
        // if (this.state.toggleMode == 'show') {
        //     var style = (inheritDomAttr(this.props) || {}).style || {};
        //     document.getElementById(this.eleDomId).style.display = 'none';
        //     this.props.onClosed && (typeof this.props.onClosed == 'function') && this.props.onClosed();
        //     return false;
        // }
        this.setState({ toggle: false }, () => {
            this.updateAbsPostion();
            this.props.onClosed &&
                typeof this.props.onClosed === 'function' &&
                this.props.onClosed();
            // this.updateAbsPostion();
        });
    }

    open() {
        // this.state.toggle = true;
        // this.updateAbsPostion();
        // if (this.state.toggleMode == 'show') {
        //     var style = (inheritDomAttr(this.props) || {}).style || {};
        //     document.getElementById(this.eleDomId).style.display = (style.display && style.display !== 'none') ? style.display : 'block';
        //     this.props.onOpened && (typeof this.props.onOpened == 'function') && this.props.onOpened();
        //     this.updateAbsPostion();
        //     return true;
        // }
        this.setState({ toggle: true }, () => {
            this.props.onOpened &&
                typeof this.props.onOpened === 'function' &&
                this.props.onOpened();
            this.updateAbsPostion();
        });
    }

    toggleDropdown(toggle) {
        if (toggle) {
            setTimeout(() => {
                this.open();
            }, 10);
        } else {
            // setTimeout(() => {
            this.close();
            // }, 10);
        }
    }

    outsideClick() {
        this.props.onOutsideClick &&
            typeof this.props.onOutsideClick === 'function' &&
            this.props.onOutsideClick(this);
    }

    insideClick() {
        this.props.onInsideClick &&
            typeof this.props.onInsideClick === 'function' &&
            this.props.onInsideClick(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps && this.state.toggle !== newProps.toggle) {
            this.updateAbsPostion(false);
            this.toggleDropdown(newProps.toggle);
        }
    }

    renderShowMode() {
        let style = (inheritDomAttr(this.props) || {}).style || {};
        let currentStyle = Object.assign({}, style);
        currentStyle.display = this.state.toggle ? currentStyle.display : 'none';
        return (
            <div
                id={this.eleDomId}
                className="dropdown-container dropdown-panel-container"
                style={currentStyle}
            >
                <OutsideClickContainer
                    id={this.eleDomId + '_container'}
                    outsideClick={this.outsideClick}
                    active={this.state.toggle}
                >
                    {this.props.children}
                </OutsideClickContainer>
            </div>
        );
    }

    renderIfMode() {
        return this.state.toggle ? (
            <div
                id={this.eleDomId}
                className="dropdown-container dropdown-panel-container"
                {...inheritDomAttr(this.props)}
            >
                <OutsideClickContainer
                    id={this.eleDomId + '_container'}
                    outsideClick={this.outsideClick}
                    active={this.state.toggle}
                >
                    {this.props.children}
                </OutsideClickContainer>
            </div>
        ) : null;
    }

    render() {
        if (this.state.toggleMode === 'show') {
            return this.renderShowMode();
        }

        if (this.state.toggleMode === 'if') {
            return this.renderIfMode();
        }
    }

    componentDidMount() {
        this.updateAbsPostion();
    }

    updateAbsPostion(forceToggle) {
        let domEle = document.getElementById(this.eleDomId);

        let toggle =
            forceToggle !== null && forceToggle !== undefined ? forceToggle : this.state.toggle;

        if (toggle) {
            console.log(' --- OPEN --- ');
            receiveDomFromBody(domEle);
            setTimeout(() => {
                sendDomToBody(domEle, this.props.offset);
            }, 0);
        } else {
            console.log(' --- CLOSE --- ');
            receiveDomFromBody(domEle);
        }
    }
}

DropDown.propTypes = propTypes;

export default DropDown;
