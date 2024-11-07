import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { makeRandomID, inheritDomAttr } from './../utils';

function checkTargetInnerParent(target, parent) {
    let result = false;
    while (target && !result) {
        if (target === parent) {
            result = true;
        }
        target = target.parentNode;
    }
    return result;
}

const propTypes = {
    id: PropTypes.string,
    active: PropTypes.bool,
    outsideClick: PropTypes.func,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node])
};

export class OutSideClickComponent extends Component {
    constructor(props) {
        super(props);

        this.domRefId = this.props.id || makeRandomID();
    }

    componentDidMount() {
        this.outsideClickFunc = e => {
            // 用一个变量存储是为了在 Unmounted 的时候 unbind 这个event
            if (this.props.active) {
                // let containerEle = this.refs[this.domRefId || 'J_containerId'];
                let containerEle = document.getElementById(this.domRefId || 'J_containerId');
                let inner = checkTargetInnerParent(e.target, containerEle);

                // console.log("--- containerEle ---");
                // console.log(containerEle);
                // console.log("--- target ---");
                // console.log(e.target);
                // console.log('IS_INNER: ', inner);

                if (!inner) {
                    this.props.outsideClick &&
                        typeof this.props.outsideClick === 'function' &&
                        this.props.outsideClick();
                }
            }
        };

        document.body.addEventListener('click', this.outsideClickFunc);
    }

    componentWillUnmount() {
        document.body.removeEventListener('click', this.outsideClickFunc);
    }

    // 适用的场景太局限了 - 每次的状态变化必然带来 render 重新执行， 必然带来子组件接受新的属性
    // shouldComponentUpdate () {
    //     return false;
    // }
}

OutSideClickComponent.propTypes = propTypes;

function OutsideClickCPMaker(PureComponent) {
    return class ExportComponent extends OutSideClickComponent {
        render() {
            return (
                <div ref={this.domRefId || 'J_containerId'} {...inheritDomAttr(this.props)}>
                    <PureComponent {...this.props} />
                </div>
            );
        }
    };
}

export const OutsideClickContainer = OutsideClickCPMaker(function (props) {
    return props && props.children;
});

export default OutsideClickCPMaker;
