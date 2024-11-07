const demo1 = `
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
                <Tooltip>
                    <div>这是完整文本这是完整文本这是完整文本</div>
                </Tooltip>
            </div>
        );
    }
}

`;

const demo2 = `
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

`;

const demo3 = `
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
                <Tooltip offset={{ top: 20, left: 20 }}>
                    <div>这是完整文本这是完整文本这是完整文本</div>
                </Tooltip>
            </div>
        );
    }
}

`;

const autoDemo = `
import React, { Component } from 'react';

import ReactDom from 'react-dom';

import { Tooltip, Input } from 'xhm-ui';

export default class Lzf extends Component {
    constructor(props) {
        super(props);

        this.state = {
            content: '改变文本长度， 查看自适应效果',
            containerStyle: {
                display: 'inline-block',
                width: '150px',
                overflowX: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis'
            }
        };
    }

    render() {
        return (
            <div style={{ padding: '10px' }}>
                <div style={{ paddingBottom: "10px" }}>
                    <Input value={this.state.content} onChange={content => this.setState({ content })} style={{ width: "300px" }} />
                </div>
                <span style={this.state.containerStyle}>
                    {this.state.content}
                </span>
                <Tooltip mode="auto">
                    {this.state.content}
                </Tooltip>
            </div>
        );
    }
}

`;

export default {
  demo1,
  demo2,
  demo3,
  autoDemo
};
