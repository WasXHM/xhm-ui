import React, { Component } from 'react';
// import { makeRandomID, getAbsolutePos, inheritDomAttr } from './../utils';
import { makeRandomID, inheritDomAttr } from './../utils';

export const AppendToBodyElement = function (PureComponent) {
    return class AppendToBodyElementComponent extends Component {
        constructor(props) {
            super(props);

            this.J_containerId = makeRandomID();
        }

        render() {
            return (
                <div id={this.J_containerId} {...inheritDomAttr(this.props)}>
                    <PureComponent {...this.props} />
                </div>
            );
        }

        UNSAFE_componentWillReceiveProps(newProps) {
            console.log('--- newProps ---');
            console.log(newProps);
            this.removeFromBody();
            setTimeout(() => {
                this.appendToBody();
            }, 0);
        }

        componentDidMount() {
            this.appendToBody();
        }

        componentWillUnmount() {
            this.removeFromBody();
        }

        appendToBody() {
            // let domEle = document.getElementById(this.J_containerId);
            //
            // if (domEle) {
            //     this.originParentEle = domEle.parentNode;
            //     var offset = getAbsolutePos(domEle);
            //     domEle.style.top = offset.top + 'px';
            //     domEle.style.left = offset.left + 'px';
            //
            //     console.log("offset");
            //     console.log(offset)
            //
            //     document.body.appendChild(domEle);
            // }
        }

        // 销毁之前， 还得Append到原来的Dom父节点
        removeFromBody() {
            let domEle = document.getElementById(this.J_containerId);

            if (domEle) {
                domEle.style.top = '';
                domEle.style.left = '';
                this.originParentEle.appendChild(domEle);
            }
        }
    };
};

export const AppendToBodyElementContainer = AppendToBodyElement(function (props) {
    return props && props.children;
});
