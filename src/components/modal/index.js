import React, { Component } from 'react';
import ReactDom from 'react-dom';
import PropTypes from 'prop-types';

import { classes } from './../../utils';
import modal from './../../core/modal';

/**
    PROPS ----
    toggle:
    mode: 'display' // 'display'模式 - 组件重新渲染; 'visibility'模式 - CSS可见切换
*/
class Modal extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.mode = this.props.mode || 'display';
    }

    render() {
        if (!this.props.toggle && this.props.mode !== 'visibility') {
            this.modelWrapper = null;
        }

        if (this.props.toggle || this.modelWrapper) {
            this.modelWrapper = (
                <div
                    className={classes({
                        'model-dimmer-wrapper': true,
                        'visibility-hide': !this.props.toggle && this.props.mode === 'visibility'
                    })}
                    style={{ zIndex: modal.makeZIndex(this) }}
                >
                    <div className="model-container">{this.props.children}</div>
                </div>
            );
        }

        return this.modelWrapper ? ReactDom.createPortal(this.modelWrapper, document.body) : null;
    }
}

Modal.propTypes = {
    toggle: PropTypes.bool,
    mode: PropTypes.string,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node])
};

export default Modal;
