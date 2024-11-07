import React, { Component, useState } from 'react';
import DemoPage from '../../components/DemoPage';
import codePieces from './codePieces';
import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';

const PropsInfoList = [
    {
        propsName: 'active',
        desc: '当前激活的 tab 的 tabId，如果不传则取第一个选项卡',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'onClick',
        desc: '点击选项卡的回调',
        instancetType: 'Function',
        codeExamples: ``
    },
    {
        propsName: 'onAdd',
        desc: '点击“添加”按钮时的回调，该函数的返回值会被作为 active_tab_id',
        instancetType: 'Function',
        codeExamples: ``
    },
    {
        propsName: 'onClose',
        desc: '点击选项卡“关闭”按钮的回调 \n关闭按钮在 hover 选项卡时候出现 \n 当前激活的选项卡不会显示关闭按钮',
        instancetType: 'Function',
        codeExamples: ``
    },
    {
        propsName: 'closeActions',
        desc: '选项卡的关闭按钮对应的下拉选项，如果传入该配置，则 `onClose `无效 \n 该配置为数组，每一项为含有 label 和 handler 的对象 ',
        instancetType: 'Array',
        codeExamples: `[{ label: '关闭其他', handler: (id) => {}, }]`
    },
    {
        propsName: 'keepAlive',
        desc: '若为 true，未激活的 Tab.Content 会设置 display: none; 默认为 true',
        instancetType: 'Boolean',
        codeExamples: ``
    }
];

const SampleList = [
    {
        title: '基本用法',
        component: <Demo1 />,
        info: '可配置状态，目前支持“加载中” loading、“成功” success、“异常” error',
        codeTxt: codePieces.demo1
    },
    {
        title: '动态选项卡',
        component: <Demo2 />,
        info: '通过 onAdd 和 onClose 回调实现选项卡的增加和删除。超出宽度的选项卡会被收到下拉菜单中，点击下拉菜单中的选项卡，会将对应选项卡提到最前面展示。',
        codeTxt: codePieces.demo2
    },
    {
        title: '自定义关闭',
        component: <Demo3 />,
        info: '可以通过 closeActions 配置关闭按钮的下拉菜单，同时 onClose 会无效化。传入的配置必须包含 label 和 handler',
        codeTxt: codePieces.demo3
    }
];

export default class ActiveTabsDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Active Tabs -- CCUI 编辑器标签页 组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <h4>Active Tabs 编辑器标签页</h4>
                <p>1. 选项卡上可以显示状态，目前支持“加载中”、“成功”、“异常”；</p>
                <p>2. 超出父容器宽度的选项卡会被收起，可以通过下拉菜单访问；</p>
                <p>3. 提供了“新增”按钮及 `onAdd` 回调；</p>
                <p>
                    4. 未选中的选项卡提供了 hover 状态下的“关闭”按钮，除了基本的 `onClose`
                    回调之外，还可以通过 `closeActions` 配置下拉菜单，以扩展更多“关闭”功能。
                </p>
            </div>
        );
    }

    render() {
        return (
            <div className="cc-active-tabs-demo-page">{DemoPage.prototype.render.call(this)}</div>
        );
    }
}
