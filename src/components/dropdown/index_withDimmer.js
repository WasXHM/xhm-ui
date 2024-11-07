import React, { Component } from 'react';
import PropTypes from 'prop-types';

const CreateDimmer = function () {
    let dimmer = document.createElement('DIV');
    dimmer.setAttribute('class', 'drop-dimmer');
    document.body.appendChild(dimmer);
    return dimmer;
};

const DeleteDimmer = function (dimmer) {
    dimmer && document.body.removeChild(dimmer);
};

const propTypes = {
    toggle: PropTypes.bool,
    clickOutsideHide: PropTypes.bool,
    onOpened: PropTypes.func,
    onClosed: PropTypes.func,
    onOutsideClick: PropTypes.func,
    onInsideClick: PropTypes.func,
    offset: PropTypes.object,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node])
};

class DropDown extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.toggle = !!this.props.toggle;
        this.state.clickOutsideHide = this.props.clickOutsideHide !== false;
        // this.state
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            // this.props.toggle = newProps.toggle;
            // this.state.toggle = newProps.toggle;

            this.setState({ toggle: newProps.toggle }, () => this.toggleDimmer());
        }
    }

    render() {
        return this.state.toggle ? (
            <div className="dropdown-container dropdown-panel-container">{this.props.children}</div>
        ) : null;
    }

    toggleDimmer() {
        let toggle = !!this.state.toggle;

        if (toggle && !this.dimmerEle) {
            this.dimmerEle = CreateDimmer();

            this.state.clickOutsideHide &&
                (this.dimmerEle.onclick = () => {
                    // this.state.toggle = false;
                    this.setState({ toggle: false }, () => {
                        this.toggleDimmer();
                        this.props.onClosed &&
                            typeof this.props.onClosed === 'function' &&
                            this.props.onClosed();
                    });
                });
        } else {
            if (!toggle) {
                this.dimmerEle && DeleteDimmer(this.dimmerEle);
                this.dimmerEle = null;
            }
        }
    }

    componentDidMount() {
        this.toggleDimmer();
    }

    componentWillUnmount() {
        this.dimmerEle && DeleteDimmer(this.dimmerEle);
    }
}

DropDown.propTypes = propTypes;

export default DropDown;
