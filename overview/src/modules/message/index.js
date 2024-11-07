import React, { Component } from 'react';
import { Popup } from 'xhm-ui';

import DemoPage from './../../components/DemoPage';

import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';
import Demo4 from './demo4';

const PropsInfoList = [
    {
        propsName: 'toggle',
        desc: '提示框是否可见',
        instancetType: 'boolean',
        codeExamples: `true:打开 false:关闭`
    },
    {
        propsName: 'type',
        desc: '提示框预制类型， 目前支持 success,warn,error',
        instancetType: 'string',
        codeExamples: ``
    },
    {
        propsName: 'displayTime',
        desc: '维持时间， 单位 毫秒',
        instancetType: 'number',
        codeExamples: ``
    },
    {
        propsName: 'onClosed',
        desc: '关闭提示框后的回调',
        instancetType: 'function',
        codeExamples: ``
    },
];

const SampleList = [
    {
        title: '默认',
        component: <Demo1 />,
        info: '基本用法',
        codeTxt: `
import React, { Component } from 'react';

import ReactDom from 'react-dom';

import { Button, Message } from 'xhm-ui';

export default class Lzf extends Component {
    constructor(props) {
        super(props);

        this.state = {
            toggle: false
        };
    }

    render() {
        return (
            <div style={{ padding: '10px' }}>
                <Button onClick={() => this.setState({ toggle: true })}>Toggle</Button>

                <Message toggle={this.state.toggle} displayTime={2000} onClosed={() => this.setState({ toggle: false })}>
                    <div>消息文本...</div>
                </Message>
            </div>
        );
    }
}
`
    },
    {
        title: '维持时间',
        component: <Demo2 />,
        info: '',
        codeTxt: `
import React, { Component } from 'react';

import ReactDom from 'react-dom';

import { Button, Message } from 'xhm-ui';

export default class Lzf extends Component {
    constructor(props) {
        super(props);

        this.state = {
            toggle: false,
            toggle2: false,
            toggle4: false,
        };
    }

    render() {
        return (
            <div style={{ padding: '10px' }}>
                <Button onClick={() => this.setState({ toggle: true })}>维持1秒</Button>
                <Button onClick={() => this.setState({ toggle2: true })}>维持2秒</Button>
                <Button onClick={() => this.setState({ toggle4: true })}>维持4秒</Button>

                <Message toggle={this.state.toggle} displayTime={1000} onClosed={() => this.setState({ toggle: false })}>
                    <div>维持1秒...</div>
                </Message>
                <Message toggle={this.state.toggle2} displayTime={2000} onClosed={() => this.setState({ toggle2: false })}>
                    <div>维持2秒...</div>
                </Message>
                <Message toggle={this.state.toggle4} displayTime={4000} onClosed={() => this.setState({ toggle4: false })}>
                    <div>维持4秒...</div>
                </Message>
            </div>
        );
    }
}

`
    },
    {
        title: '预制类型',
        component: <Demo3 />,
        info: '预制提示类型',
        codeTxt: `
import React, { Component } from 'react';

import ReactDom from 'react-dom';

import { Button, Message } from 'xhm-ui';

export default class Lzf extends Component {
    constructor(props) {
        super(props);

        this.state = {
            toggleSuccess: false,
            toggleWarn: false,
            toggleError: false
        };
    }

    render() {
        return (
            <div style={{ padding: '10px' }}>
                <Button onClick={() => this.setState({ toggleSuccess: true })}>SUCCESS</Button>
                <Button onClick={() => this.setState({ toggleWarn: true })}>WARN</Button>
                <Button onClick={() => this.setState({ toggleError: true })}>ERROR</Button>

                <Message toggle={this.state.toggleSuccess} displayTime={10000} type="success" onClosed={() => this.setState({ toggleSuccess: false })}>
                    <div style={{ height: "300px" }}>SUCCESS...</div>
                </Message>
                <Message toggle={this.state.toggleWarn} displayTime={10000} type="warn" onClosed={() => this.setState({ toggleWarn: false })}>
                    <div>WARN...</div>
                </Message>
                <Message toggle={this.state.toggleError} displayTime={10000} type="error" onClosed={() => this.setState({ toggleError: false })}>
                    <div>ERROR...</div>
                </Message>
            </div>
        );
    }
}

`
    },
    {
        title: '静态方法',
        component: <Demo4 />,
        info: '静态方法无法消费 Context',
        codeTxt: `
import React, { Component } from 'react';

import ReactDom from 'react-dom';

import { Button, Message } from 'xhm-ui';

export default function () {
    return (
        <div style={{ padding: '10px' }}>
            <Button onClick={() => Message.alert('COMMON ALERT...')}>ALERT</Button>
            <Button onClick={() => Message.success('SUCCESS ALERT...')}>SUCCESS</Button>
            <Button onClick={() => Message.warn('WARN ALERT...')}>WARN</Button>
            <Button onClick={() => Message.error('ERROR ALERT...')}>ERROR</Button>
        </div>
    );
}
`
    }
];

export default class PopupDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Message -- CCUI 消息提示 组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>Message 组件 消息提示</div>
                <div>
                    全局展示操作反馈信息。
                    <div>
                        1.可提供成功、警告和错误等反馈信息。
                    </div>
                    <div>
                        2.顶部居中显示并自动消失，是一种不打断用户操作的轻量级提示方式。
                    </div>
                </div>
            </div>
        );
    }
}
