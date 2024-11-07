import React, { Component } from 'react';

import ReactDom from 'react-dom';

import { Tooltip } from 'xhm-ui';

export default class Lzf extends Component {
    constructor(props) {
        super(props);

        this.state = {};
    }

    render() {
        return (
            <div style={{ padding: '10px' }}>
                <span>这是缩略文本...</span>
                <Tooltip panelHold>
                    <div>
                        这是完整文本这是完整文本这是完整文本
                        <br />
                        这是完整文本这是完整文本这是完整文本
                        <br />
                        这是完整文本这是完整文本这是完整文本
                        <br />
                        这是完整文本这是完整文本这是完整文本
                        <br />
                    </div>
                </Tooltip>
            </div>
        );
    }
}
