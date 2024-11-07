import React, { Component } from 'react';
import ReactDom from 'react-dom';
import PropTypes from 'prop-types';

const MARK_COUNTS = 100;

/**
*** config 配置 全部非必填 ***
{
    content: 'XHM', // 文本内容
    fontSize: '16px', // 字体大小
    opacity: 0.5, // 透明度
    rotate: '-10', // 偏转角度
    color: '#ADADAD', // 字体颜色
    modalId: 'J_waterMarkModalByXHMAndDHL' // 浮层DomId
}
*/

/**
*** props 全部非必填 ***
{
    content: 'XHM', // 文本内容
    id: 'J_waterMarkModalByXHMAndDHL' // 浮层DomId
    rotate: '-10', // 偏转角度
    style: {
        fontSize: '16px', // 字体大小
        opacity: 0.5, // 透明度
        color: '#ADADAD', // 字体颜色
    }

}
*/


class WaterMark extends Component {
    constructor(props) {
        super(props);

        this.state = {
            content: props.content
        };
    }

    renderMarkContents() {
        let markContents = [];
        for (let i = 0; i < MARK_COUNTS; i++) {
            markContents.push(
                <span key={i} className="water-mark-content">
                    <span className="water-mark-txt">{this.state.content}</span>
                </span>
            );
        }
        return markContents;
    }

    render() {
        // let modelId = this.props.modelId || 'J_waterMarkModalByXHMAndDHL';
        let props = this.props || {};
        let style = props.styles || {};

        window.waterMark({
            content: props.content,
            modelId: props.id,
            rotate: props.rotate,
            fontSize: style.fontSize || props.fontSize,
            opacity: style.opacity || props.opacity,
            color: style.color || props.color
        });

        // if (!document.getElementById(modelId)) {
        //     return ReactDom.createPortal(
        //         <div id={modelId} className="water-mark-modal">{this.renderMarkContents()}</div>,
        //         document.body
        //     );
        // }
        return null;
    }
}

WaterMark.propTypes = {
    content: PropTypes.string
};

export default WaterMark;
