import React from 'react';

import DemoPage from './../../components/DemoPage';

import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';
import Demo4 from './demo4';
import Demo5 from './demo5';
import codePieces from './codePieces';

const PropsInfoList = [
    {
        propsName: 'visible',
        desc: '受控显示状态；组件内部触发显示或隐藏时会同步调用 onVisibleChange。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'onVisibleChange',
        desc: '显示状态因悬浮、点击、遮罩或实例方法发生变化后触发。',
        instancetType: 'Function(visible)',
        codeExamples: '—'
    },
    {
        propsName: 'trigger',
        desc: '触发方式数组。hover 会在移入时打开、移出时关闭；click 会在点击时打开，并可点击外部关闭。',
        instancetType: "Array<'hover' | 'click'>",
        codeExamples: "默认: ['hover']"
    },
    {
        propsName: 'menu / overlay',
        desc: '直接指定浮层内容；未提供时使用第二个子元素作为浮层内容。menu 与 overlay 是等价入口。',
        instancetType: 'ReactNode',
        codeExamples: '—'
    },
    {
        propsName: 'withArrow',
        desc: '是否在浮层与触发元素之间显示方向箭头。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'preventHide',
        desc: '阻止组件内置的移出或点击外部关闭行为，适合由业务代码自行控制 visible。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'disabled',
        desc: '禁用触发行为。触发元素仍会正常渲染。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'offset',
        desc: '浮层相对默认位置的像素偏移。',
        instancetType: '{ top?: Number, left?: Number }',
        codeExamples: '{ top: 8, left: 0 }'
    },
    {
        propsName: 'inheritWidth',
        desc: '让浮层宽度继承触发元素的实际宽度。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'id',
        desc: '供全局管理器精确定位实例的标识。',
        instancetType: 'String',
        codeExamples: "$ccDropDown.open('profile-menu')"
    },
    {
        propsName: 'refInstance',
        desc: '获取 DropDown 实例，可调用 show()、hide() 与 adujstLayout()。',
        instancetType: 'Function(instance)',
        codeExamples: '—'
    },
    {
        propsName: '$ccDropDown.open(id?)',
        desc: '打开指定 id 的实例；不传 id 时打开注册池中的首个未激活实例。',
        instancetType: 'Function',
        codeExamples: '$ccDropDown.open()'
    },
    {
        propsName: '$ccDropDown.hide(id?)',
        desc: '关闭指定 id 的实例；不传 id 时关闭最近激活的实例。',
        instancetType: 'Function',
        codeExamples: '$ccDropDown.hide()'
    }
];

const SampleList = [
    {
        title: '受控点击触发',
        component: <Demo1 />,
        info: '通过 visible 与 onVisibleChange 同步展示状态，点击浮层外部即可关闭。',
        codeTxt: codePieces.demo1
    },
    {
        title: '自定义触发与关闭',
        component: <Demo2 />,
        info: '清空 trigger 并开启 preventHide 后，由业务事件完整控制开关。',
        codeTxt: codePieces.demo2
    },
    {
        title: '点击触发与箭头',
        component: <Demo3 />,
        info: 'trigger 支持 click；withArrow 会根据浮层位于触发元素上方或下方调整方向。',
        codeTxt: codePieces.demo3
    },
    {
        title: 'menu / overlay 内容',
        component: <Demo4 />,
        info: '浮层内容也可以通过 menu 或 overlay 传入，此时只需提供一个触发子元素。',
        codeTxt: codePieces.demo4
    },
    {
        title: '全局实例管理',
        component: <Demo5 />,
        info: '$ccDropDown 是当前公开导出的全局实例管理器，可按 id 打开或关闭组件。',
        codeTxt: codePieces.demo5
    }
];

export default class DropDownDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'DropDown 下拉容器';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>DropDown 将第一个子元素作为触发元素，将第二个子元素作为浮层内容，并把浮层挂载到 document.body。</p>
                <p>触发元素必须是可接收 id 与鼠标事件的 React 元素。浮层会自动处理视口右侧和底部溢出，但不会监听滚动或窗口缩放持续重排。</p>
            </div>
        );
    }
}
