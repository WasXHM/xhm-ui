import React, { Component, useState, useEffect, useMemo } from 'react';
import ReactDom from 'react-dom';
import PropTypes from 'prop-types';

import Tw from './../translate';

import Button from './../button';
import { classes, makeRandomID, generateFixBodyDimmer, removeFixBodyDimmer } from './../../utils';

import Dialog from './../dialog/index_v2';

export default class Drawer extends Dialog {
    constructor (props) {
        super(props);

        this.state = this.state || {};
        this.state.buttonPosition = this.props.buttonPosition || 'bottom';
    }

    manageModelClasses () {
        let classMap = Dialog.prototype.manageModelClasses.call(this);

        return Object.assign({}, classMap, {
            'xhm-drawer-model': true,
            'dimmer-hide': this.props.withDimmer === false
        });
    }

    renderBody () {
        let buttonPosition = this.props.buttonPosition || 'bottom';

        return (
            <div className={classes({
                'xhm-drawer': true,
                'align-right': !this.props.align || (this.props.align === 'right'),
                [this.props.className]: true
            })} style={this.props.style}>
            { (this.props.title || (buttonPosition === 'top')) && (
                <div className="xhm-drawer-header">
                    <span>{this.props.title}</span>

                    { buttonPosition === 'top' && <span>
                        <Button onClick={this.dialogCancel}><Tw>{this.props.cancelText || 'CANCEL'}</Tw></Button>
                        <Button
                            onClick={this.dialogConfirm}
                            type="primary"
                            loading={this.state.startSubmitting}
                            disabled={this.props.confirmEnable === false}
                        >
                            <Tw>{this.props.confirmText || 'CONFIRM'}</Tw>
                        </Button>
                    </span>}
                </div>
            ) }
                <div className="xhm-drawer-content">{this.props.children}</div>

                { buttonPosition === 'bottom' && <div
                    className={classes({
                        'xhm-drawer-footer': true,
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
                </div>}
            </div>

        );
    }

}

Drawer.propTypes = {
    ...Dialog.propTypes,
    buttonPosition: PropTypes.oneOf(['top', 'bottom']),
    withDimmer: PropTypes.bool,
    align: PropTypes.string,
    style: PropTypes.object,
    confirmText: PropTypes.string,
    cancelText: PropTypes.string
};


//
// const propTypes = {
//     title: PropTypes.string,
//     toggle: PropTypes.bool,
//     parentAsContainer: PropTypes.bool,
//     clickOutsideHide: PropTypes.bool,
//     onOpened: PropTypes.func,
//     onClosed: PropTypes.func,
//     onConfirm: PropTypes.func,
//     children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node])
// };
//
//
//
// function Drawer (props) {
//     let [ toggle, setToggle ] = useState(props.toggle);
//
//     useEffect(function () {
//         !!props.toggle !== toggle && setToggle(!!props.toggle);
//     }, [ props.toggle ]);
//
//     let dimmerContainer = useMemo(function () {
//         let dimmerDom = generateFixBodyDimmer();
//         return dimmerDom;
//     }, []);
//
//     useEffect(function () {
//         return function () { removeFixBodyDimmer(dimmerContainer); }
//     }, []);
//
//     dimmerContainer.style.display = 'none';
//     if (toggle) {
//         dimmerContainer.style.display = 'block';
//         if (props.withDimmer) {
//             dimmerContainer.style.height = '100%';
//         }
//     }
//
//     return toggle && ReactDom.createPortal(<div>{props.children}</div>, dimmerContainer);
// }
//
// Drawer.propTypes = propTypes;

// export default Drawer;
