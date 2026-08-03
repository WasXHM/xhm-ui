import React from 'react';
import DemoPage from '../../components/DemoPage';
import codePieces from './codePieces';
import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';

const PropsInfoList = [
    {
        propsName: 'active',
        desc: '初始激活项的 tabId；未传时使用第一个 ActiveTabs.Content。组件内部切换后会自行维护激活状态。',
        instancetType: 'String | Number',
        codeExamples: `'detail'`
    },
    {
        propsName: 'onClick',
        desc: '切换选项卡时触发，依次接收 tabId 与当前标签元数据。重复点击已激活项不会触发。',
        instancetType: 'Function',
        codeExamples: `(tabId, tabMeta) => {}`
    },
    {
        propsName: 'onAdd',
        desc: '配置后显示新增按钮；点击时触发，返回的 tabId 会成为新的激活项。',
        instancetType: 'Function',
        codeExamples: `() => newTabId`
    },
    {
        propsName: 'onClose',
        desc: '点击关闭按钮时触发并接收 tabId。关闭按钮只出现在未激活项上，数据删除仍由调用方完成。',
        instancetType: 'Function',
        codeExamples: `tabId => {}`
    },
    {
        propsName: 'closeActions',
        desc: '关闭按钮的菜单项。传入后替代 onClose；仅含函数 handler 的条目会显示，handler 接收 tabId。',
        instancetType: 'Array<{ label, handler }>',
        codeExamples: `[{ label: '关闭当前', handler: tabId => {} }]`
    },
    {
        propsName: 'keepAlive',
        desc: '为 true 时保留未激活内容并隐藏；为 false 时只渲染当前 ActiveTabs.Content。',
        instancetType: 'Boolean',
        codeExamples: `true`
    },
    {
        propsName: 'Content.tabId',
        desc: '标签与内容的唯一标识，也是 active、onClick、onClose 使用的值。',
        instancetType: 'String | Number',
        codeExamples: `'detail'`,
        required: true
    },
    {
        propsName: 'Content.title',
        desc: '标签栏展示的标题；建议保持简短，超出单个标签宽度时会省略。',
        instancetType: 'String | Number',
        codeExamples: `'订单详情'`
    },
    {
        propsName: 'Content.status',
        desc: '标签状态标识，用于显示加载、成功或异常状态。',
        instancetType: `'default' | 'loading' | 'success' | 'error'`,
        codeExamples: `'loading'`
    },
    {
        propsName: 'Content.className',
        desc: '附加到内容根节点的类名。',
        instancetType: 'String',
        codeExamples: `'order-detail-panel'`
    },
    {
        propsName: 'Content.children',
        desc: '当前标签对应的内容节点。ActiveTabs 只会收集直属或嵌套的 ActiveTabs.Content。',
        instancetType: 'ReactNode',
        codeExamples: `<OrderDetail />`,
        required: true
    }
];

const SampleList = [
    {
        title: '基本用法',
        component: <Demo1 />,
        info: '每个 ActiveTabs.Content 同时声明 tabId、title、status 与内容；状态支持 default、loading、success、error。',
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
        this.DemoTitle = 'ActiveTabs 编辑器标签页';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>
                    ActiveTabs 用于编辑器、工作台等需要保留多个上下文的界面。每一项必须使用
                    <code> ActiveTabs.Content </code>声明，标签信息与内容因此保持同一数据边界。
                </p>
                <p>选项卡可以显示加载、成功与异常状态；超出容器宽度的标签会收进更多菜单。</p>
                <p>
                    配置 <code>onAdd</code> 后会出现新增入口；未激活项可通过
                    <code> onClose </code>或 <code>closeActions</code> 提供关闭操作。列表增删由调用方维护。
                </p>
            </div>
        );
    }

    render() {
        return (
            <div className="xhm-active-tabs-demo-page">{DemoPage.prototype.render.call(this)}</div>
        );
    }
}
