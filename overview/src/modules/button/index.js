import React, { Component, useState } from 'react';
import { Button, TranslateWrapper as Tw } from 'xhm-ui';

import DemoPage from './../../components/DemoPage';
import codePieces from './codePieces';



const PropsInfoList = [
    {
        propsName: 'onClick',
        desc: '点击触发回调。返回 Promise 时，组件会在 Promise settled 前自动进入加载状态。',
        instancetType: 'Function',
        codeExamples: `event => Promise | Any`
    },
    {
        propsName: 'type',
        desc: '按钮类型',
        instancetType: 'String',
        codeExamples: `'primary' | 'cancel' | 'text' | undefined`
    },
    {
        propsName: 'disabled',
        desc: '不可用状态',
        instancetType: 'Boolean',
        codeExamples: `默认 false`
    },
    {
        propsName: 'loading',
        desc: '是否加载中',
        instancetType: 'Boolean',
        codeExamples: `默认 false`
    },
    {
        propsName: 'size',
        desc: '尺寸',
        instancetType: 'String',
        codeExamples: `不设置: '常规大小', 'tiny': '小尺寸', 'large': '大尺寸'`
    },
    {
        propsName: 'icon',
        desc: '左侧小图标',
        instancetType: 'String',
        codeExamples: `传入 cuicon- 前缀之后的图标名，例如 'order-upload'`
    },
    {
        propsName: 'children',
        desc: '按钮标签内容。',
        instancetType: 'ReactNode',
        codeExamples: `必填`,
        required: true
    },
    {
        propsName: 'className',
        desc: '附加到按钮根节点的类名。',
        instancetType: 'String',
        codeExamples: `可选`
    },
    {
        propsName: 'onSubmit',
        desc: '在 Form 内由表单容器注入提交行为时使用，通常与 name 一起配置。',
        instancetType: 'Function',
        codeExamples: `formData => {}`
    },
    {
        propsName: 'style',
        desc: '按钮根节点的行内样式。',
        instancetType: 'Object',
        codeExamples: `{ minWidth: 96 }`
    }
];

const Demo = function () {
    let [ count, setCount ] = useState(0);

    return (
        <div>
            <Button onClick={() => setCount(count + 1)}> 点击 </Button>
            { count > 0 && <span> 点击: <span>{count}次</span> </span> }
        </div>
    );
};

const LoadingPromiseDemo = function () {
    let [ btnTxt, setBtnTxt ] = useState('提交');

    const onClick = function () {
        return new Promise(function (resolve, reject) {
            setBtnTxt('加载中...');
            setTimeout(function () {
                setBtnTxt('再次提交');
                resolve();
            }, 2000);
        });
    };

    return (
        <div>
            <Button onClick={onClick}> <Tw>{btnTxt}</Tw> </Button>
        </div>
    );
}

const SampleList = [
    {
        title: '默认',
        component: <Demo />,
        info: '常规使用方式, 注册 onClick 事件',
        codeTxt: `
const Demo = function () {
    let [ count, setCount ] = useState(0);

    return (
        <div>
            <Button onClick={() => setCount(count + 1)}> 点击 </Button>
            { count > 0 && <span> 点击: <span>{count}次</span> </span> }
        </div>
    );
};
`
    },
    {
        title: '各种类型',
        component: (
            <div>
                <Button type="primary" onClick={() => console.log('CLICKED')}> PRIMARY </Button>
                <span className="h-split"></span>
                <Button onClick={() => console.log('CLICKED')}> NORMAL </Button>
                <span className="h-split"></span>
                <Button type="text" onClick={() => console.log('CLICKED')}> TEXT </Button>
            </div>
        ),
        info: `
按钮类型设置
primary: 主按钮，高亮背景色，多用于确认/提交等操作；\r\n
不设置: 默认类型，默认边框，悬浮高亮文本以及边框；\r\n
text: 文字按钮，无边框，高亮文字
`,
        codeTxt: codePieces.demo2
    },
    {
        title: '各种状态',
        component: (
            <div>
                <div style={{ marginBottom: '8px' }}>
                    <Button type="primary" onClick={() => console.log('CLICKED')}>
                        {' '}
                        <Tw>确定</Tw>{' '}
                    </Button>
                    <span className="h-split"></span>
                    <Button onClick={() => console.log('CLICKED')}> <Tw>取消</Tw> </Button>
                    <span className="h-split"></span>
                    <Button type="text" onClick={() => console.log('CLICKED')}>
                        {' '}
                        <Tw>文本</Tw>{' '}
                    </Button>
                </div>
                <div style={{ marginBottom: '8px' }}>
                    <Button type="primary" disabled onClick={() => console.log('CLICKED')}>
                        {' '}
                        <Tw>确定</Tw>{' '}
                    </Button>
                    <span className="h-split"></span>
                    <Button disabled onClick={() => console.log('CLICKED')}>
                        {' '}
                        <Tw>取消</Tw>{' '}
                    </Button>
                    <span className="h-split"></span>
                    <Button type="text" disabled onClick={() => console.log('CLICKED')}>
                        {' '}
                        <Tw>文本</Tw>{' '}
                    </Button>
                </div>
                <div style={{ marginBottom: '8px' }}>
                    <Button type="primary" loading onClick={() => console.log('CLICKED')}>
                        {' '}
                        <Tw>确定</Tw>{' '}
                    </Button>
                    <span className="h-split"></span>
                    <Button loading onClick={() => console.log('CLICKED')}>
                        {' '}
                        <Tw>取消</Tw>{' '}
                    </Button>
                    <span className="h-split"></span>
                    <Button type="text" loading onClick={() => console.log('CLICKED')}>
                        {' '}
                        <Tw>文本</Tw>{' '}
                    </Button>
                </div>
            </div>
        ),
        info: '主动配置按钮状态  1. 默认：默认状态； 2. disabled：禁用状态，点击事件被屏蔽，不可点击； 3. loading：Loading状态，点击事件被屏蔽，不可点击',
        codeTxt: codePieces.demo3
    },
    {
        title: '各种尺寸',
        component: (
            <div>
                <Button size="tiny" onClick={() => console.log('CLICKED')}>
                    {' '}
                    TINY{' '}
                </Button>
                <span className="h-split"></span>
                <Button onClick={() => console.log('CLICKED')}> NORMAL </Button>
                <span className="h-split"></span>
                <Button size="large" onClick={() => console.log('CLICKED')}>
                    {' '}
                    LARGE{' '}
                </Button>
            </div>
        ),
        info: '按钮尺寸设置 不设置: 常规大小, tiny: 小尺寸, large: 大尺寸',
        codeTxt: codePieces.demo4
    },
    {
        title: '图标',
        component: (
            <div>
                <Button icon="add_form" onClick={() => console.log('CLICKED')}>
                    {' '}
                    创建{' '}
                </Button>
                <span className="h-split"></span>
                <Button icon="remove_form" onClick={() => console.log('CLICKED')}>
                    {' '}
                    删除{' '}
                </Button>
                <span className="h-split"></span>
                <Button icon="" onClick={() => console.log('CLICKED')}>
                    {' '}
                    {' '}
                </Button>
            </div>
        ),
        info: '支持左侧图标',
        codeTxt: `
    <div>
        <Button icon="add_form" onClick={() => console.log('CLICKED')}>
            {' '}
            创建{' '}
        </Button>
        <span className="h-split"></span>
        <Button icon="remove_form" onClick={() => console.log('CLICKED')}>
            {' '}
            删除{' '}
        </Button>
        <span className="h-split"></span>
        <Button icon="" onClick={() => console.log('CLICKED')}>
            {' '}
            {' '}
        </Button>
    </div>
`
    },
    {
        title: 'onClick - loading 约定',
        component: <LoadingPromiseDemo />,
        info: '如果onClick事件回调返回Promise， 则约定Button会在 Promise Resolve 之前默认置为 loading 状态',
        codeTxt: `
const LoadingPromiseDemo = function () {
    let [ btnTxt, setBtnTxt ] = useState('提交');

    const onClick = function () {
        return new Promise(function (resolve, reject) {
            setBtnTxt('加载中...');
            setTimeout(function () {
                setBtnTxt('再次提交');
                resolve();
            }, 2000);
        });
    };

    return (
        <div>
            <Button onClick={onClick}> {btnTxt} </Button>
        </div>
    );
};
`
    }
];

export default class ButtonDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Button 按钮';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Button 用于触发即时操作，提供主按钮、次按钮与文本按钮三种视觉层级。</p>
                <p>disabled 与 loading 会屏蔽重复点击；onClick 返回 Promise 时会自动管理异步加载状态。</p>
                <div className="docs-demo-note">
                    当前根节点渲染为 div，不具备原生 button 的键盘与表单语义；无障碍要求较高的场景应额外补充语义或后续调整组件实现。
                </div>
            </div>
        );
    }
}
