import React, { Component, useState } from 'react';
import { Button, TranslateWrapper as Tw } from 'xhm-ui';

import DemoPage from './../../components/DemoPage';
import codePieces from './codePieces';



const PropsInfoList = [
    {
        propsName: 'onClick',
        desc: '点击触发回调',
        instancetType: 'Function',
        codeExamples: `function (e) {  console.log(e);  };    // 如果onClick事件回调返回Promise， 则约定Button会在 Promise Resolve 之前默认置为 loading 状态`
    },
    {
        propsName: 'type',
        desc: '按钮类型',
        instancetType: 'String',
        codeExamples: `'primary': '常规主按钮', 不设置/'cancel': '常规次按钮', 'text': '文本按钮'`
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
        codeExamples: `目前仅支持 类似 'order-upload' 等 来自 icon-font xhm-ui 项目的图标名称`
    },
    {
        propsName: 'style',
        desc: 'Style',
        instancetType: 'Object',
        codeExamples: `针对Button组件最外层DOM的InlineStyle定制`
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
        this.DemoTitle = 'Button -- CCUI 按钮 组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                Button 组件提供 N 种<span className="content-important">类型</span>选择
                <div className="unorder-list-container">
                    <div>1. 主按钮：用于主要行为，带有高亮标识， 如“确定”，“提交”等动作...</div>
                    <div>2. 默认按钮：用于一般行为，无特殊含义</div>
                    <div>3. 文本按钮：文本类型按钮 （单纯文本无边框）</div>
                </div>
                以及 N 种<span className="content-important">状态</span>　
                <div className="unorder-list-container">
                    <div>1. 默认：默认状态</div>
                    <div>2. 禁用：禁用状态，点击事件被屏蔽，不可点击</div>
                    <div>3. 加载中：Loading状态，点击事件被屏蔽，不可点击</div>
                </div>
                以及 N 种内置<span className="content-important">尺寸</span>
                <div className="unorder-list-container">
                    <div>1. 默认：默认尺寸</div>
                    <div>2. 大：大尺寸</div>
                    <div>3. 小：小尺寸</div>
                </div>
            </div>
        );
    }
}
