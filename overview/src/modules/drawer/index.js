import React, { Component } from 'react';

import DemoPage from './../../components/DemoPage';

import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';
import Demo4 from './demo4';
import Demo5 from './demo5';
import Demo6 from './demo6';

import codePieces from './codePieces';

const PropsInfoList = [
    {
        propsName: 'title',
        desc: '标题',
        instancetType: 'string',
        codeExamples: ''
    },
    {
        propsName: 'toggle',
        desc: '开关',
        instancetType: 'Boolean',
        codeExamples: `默认: false`
    },
    {
        propsName: 'buttonPosition',
        desc: '定制 Confirm Button 和 Cancel Button 的位置， 可选 "top"/"bottom"; 默认 "bottom"',
        instancetType: 'String',
        codeExamples: ``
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
        desc: 'onCancel、onConfirm触发且成功抽屉成功关闭的情况下触发onClosed',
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
        desc: '抽屉外层容器的类名',
        instancetType: 'string',
        codeExamples: ``
    },
];

const SampleList = [
    {
        title: '默认',
        component: <Demo1 />,
        info: '常规使用方式',
        codeTxt: codePieces.demo1
    },
    {
        title: 'Button 位置',
        component: <Demo2 />,
        info: '可定制 Confirm Button 和 Cancel Button 的位置',
        codeTxt: codePieces.demo2
    },
    {
        title: 'Confirm 按钮 状态设置',
        component: <Demo3 />,
        info: '传入明确布尔值， 用以控制 Confirm 按钮是否可点击',
        codeTxt: codePieces.demo3
    },
    {
        title: '提交事件',
        component: <Demo4 />,
        info: '确认按钮点击事件',
        codeTxt: codePieces.demo4
    },
    {
        title: '阻止关闭行为',
        component: <Demo5 />,
        info: '通过回调返回值，可以阻止抽屉关闭',
        codeTxt: codePieces.demo5
    },
    {
        title: '提交行为异步约定',
        component: <Demo6 />,
        info: '提交事件返回值为 Promise 类型时， 约定提交按钮为 Loading 状态， Promise Resolve 值为 false 可阻止抽屉关闭',
        codeTxt: codePieces.demo6
    }
];

export default class DropDownDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Drawer -- CCUI 抽屉 组件';

        this.SampleList = SampleList;
    }
    //
    // render() {
    //     return <Demo1 />;
    // }

    renderPageComments() {
        return (
            <div>
                <div>
                    DropDown 组件 提供类似AntDesign Dropdown 的Api 设置方式， 作为容器类型组件使用{' '}
                </div>
                <div>
                    DropDown 容器内第一个子元素将作为行为触发元素，
                    第二个元素将作为下拉框内的内容元素
                </div>
            </div>
        );
    }

    render () {
        return (
            <>
            { DemoPage.prototype.render.call(this) }
            </>
        )
    }
}
