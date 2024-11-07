import React, { useState } from 'react';

import DemoPage from './../../components/DemoPage';

import SampleList from './demo';

const PropsInfoList = [
    {
        propsName: 'title',
        desc: '标题',
        instancetType: 'string',
        codeExamples: ''
    },
    {
        propsName: 'toggle',
        desc: '对话框是否可见',
        instancetType: 'boolean',
        codeExamples: `true:打开 false:关闭`
    },
    {
        propsName: 'confirmEnable',
        desc: '确认按钮是否可用',
        instancetType: 'boolean',
        codeExamples: `true:可点击 false:不可点击`
    },
    {
        propsName: 'onCancel',
        desc: '点击取消按钮或右上角关闭按钮后触发的回调， 回调函数返回false将阻止默认后续oncClosed调用',
        instancetType: 'function()',
        codeExamples: ``
    },
    {
        propsName: 'onConfirm',
        desc: '点击确认按钮后的回调，回调函数返回false将阻止默认后续oncClosed调用',
        instancetType: 'function()',
        codeExamples: ``
    },
    {
        propsName: 'onClosed',
        desc: 'onCancel、onConfirm触发且成功对话框成功关闭的情况下触发onClosed',
        instancetType: 'function()',
        codeExamples: ``
    },
    {
        propsName: 'confirmText',
        desc: '确认按钮文案',
        instancetType: 'string',
        codeExamples: `'确认'`
    },
    {
        propsName: 'cancelText',
        desc: '取消按钮文案',
        instancetType: 'string',
        codeExamples: `‘取消’`
    },
    {
        propsName: 'className',
        desc: '对话框外层容器的类名',
        instancetType: 'string',
        codeExamples: ``
    },
    {
        propsName: 'icon',
        desc: 'useConfirmDialog title icon',
        instancetType: 'ReactNode',
        codeExamples: `<span className="iconfont cuicon-calendar"></span>`
    },
    {
        propsName: 'hideFooter',
        desc: '隐藏默认Footer组件',
        instancetType: 'boolean',
        codeExamples: ``
    }
];

export default class DropDownDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Dialog -- CCUI 对话框 组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>模态对话框。</div>
            </div>
        );
    }
}
