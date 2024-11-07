import React, { Component } from 'react';

import DemoPage from './../../components/DemoPage';
import PropsTable from './../../components/PropsTable'

import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';
import Demo4 from './demo4';
import Demo5 from './demo5';

import codePieces from './codePieces';

const PropsInfoList = [
    {
        propsName: 'visible',
        desc: '下拉开关',
        instancetType: 'Boolean',
        codeExamples: `默认: false`
    },
    {
        propsName: 'withArrow',
        desc: '弹框是否出现箭头',
        instancetType: 'Boolean',
        codeExamples: `默认: false`
    },
    {
        propsName: 'menu',
        desc: '指定下拉框内容组件（ 兼容 AntDesign Dropdown Api ）',
        instancetType: 'React Component Instance',
        codeExamples: ``
    },
    {
        propsName: 'trigger',
        desc: `触发展开的方式, 默认悬浮触发展开`,
        instancetType: 'Array[String]',
        codeExamples: `默认: [ 'hover' ]， 当前可选 'click', 'hover'`
    },
    {
        propsName: 'preventHide',
        desc: `阻止默认的关闭弹框行为`,
        instancetType: 'Boolean',
        codeExamples: `默认: false`
    }
];

const InstanceMethodsList = [
    {
        propsName: 'open',
        desc: '开启弹框: 指定参数 id 时，打开 特定id 属性的 dropDown 实例， 不指定 参数id 时， 打开页面上创建的一个 dropDown 实例， 优先级为 先创建的 先打开',
        instancetType: 'Function',
        codeExamples: `$ccDropDown.open() 或 $ccDropDown.open('Open_1')`
    },
    {
        propsName: 'hide',
        desc: '关闭弹框: 指定参数 id 时，关闭 特定id 属性的 dropDown 实例， 不指定 参数id 时， 关闭页面上创建的一个 dropDown 实例， 优先级为 最后打开的 dropDown 最先关闭。',
        instancetType: 'Function',
        codeExamples: `$ccDropDown.hide() 或 $ccDropDown.hide('Open_1')`
    },
]

const SampleList = [
    {
        title: '默认',
        component: <Demo1 />,
        info: '常规使用方式',
        codeTxt: codePieces.demo1
    },
    {
        title: 'Overlay Property',
        component: <Demo4 />,
        info: '指定下拉框内容组件（ 兼容 AntDesign Dropdown Api ）',
        codeTxt: codePieces.demo4
    },
    {
        title: '点击触发',
        component: <Demo3 />,
        info: '鼠标点击触发下拉事件',
        codeTxt: codePieces.demo3
    },
    {
        title: '定制触发行为',
        component: <Demo2 />,
        info: '可在DropDown内部组件上定制触发开启关闭的时机',
        codeTxt: codePieces.demo2
    },
    {
        title: '侵入式全局控制 Dropdown 开关状态',
        component: <Demo5 />,
        info: '通过 $ccDropDown 对象， 可以手动触发指定(默认) DropDown 实例的开启关闭状态',
        codeTxt: codePieces.demo5
    }
];

export default class DropDownDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'DropDown -- CCUI 下拉容器 组件';

        this.SampleList = SampleList;

        this.instanceMethodsLIst = InstanceMethodsList;
    }

    // render() {
    //     return <div>
    //         <div><Demo2 id="dp1" /></div>
    //         <div><Demo2 id="dp2" /></div>
    //         <div><Demo2 id="dp3" /></div>
    //         <div><Demo2 id="dp4" /></div>
    //         <div><Demo2 id="dp5" /></div>
    //     </div>;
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
            {/*<Demo3 />*/}

            <div style={{margin: '20px'}}>
                <div className="page-content-title" style={{ fontSize: "14px", marginBottom: "16px" }}> $ccDropDown 实例方法 </div>
                <div className="page-content-body">
                  <div className="props-desc-table">
                    <PropsTable data={this.instanceMethodsLIst} />
                  </div>
                </div>
            </div>
            </>
        )
    }
}
