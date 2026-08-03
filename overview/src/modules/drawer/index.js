import React from 'react';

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
        propsName: 'toggle',
        desc: '抽屉显示状态；内部关闭后请在 onClosed 中同步外部状态。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'title',
        desc: '抽屉标题。buttonPosition 为 top 时即使没有标题也会渲染顶部操作区。',
        instancetType: 'String',
        codeExamples: '—'
    },
    {
        propsName: 'children',
        desc: '抽屉主体内容。',
        instancetType: 'ReactNode',
        codeExamples: '—'
    },
    {
        propsName: 'buttonPosition',
        desc: '确认与取消按钮位于标题栏或底部操作区。',
        instancetType: "'top' | 'bottom'",
        codeExamples: "默认: 'bottom'"
    },
    {
        propsName: 'confirmEnable',
        desc: '明确传入 false 时禁用确认按钮。',
        instancetType: 'Boolean',
        codeExamples: '默认: true'
    },
    {
        propsName: 'onCancel',
        desc: '点击取消按钮时调用。返回 false 或 Promise.resolve(false) 可阻止关闭。',
        instancetType: 'Function() => Boolean | Promise',
        codeExamples: '默认返回: true'
    },
    {
        propsName: 'onConfirm',
        desc: '点击确认按钮时调用。Promise 处理期间按钮进入 loading；返回或 resolve(false) 可阻止关闭。',
        instancetType: 'Function() => Boolean | Promise',
        codeExamples: '默认返回: true'
    },
    {
        propsName: 'onClosed',
        desc: '确认或取消流程允许关闭后调用，用于把外部 toggle 同步为 false。',
        instancetType: 'Function',
        codeExamples: '() => setOpen(false)'
    },
    {
        propsName: 'confirmText / cancelText',
        desc: '确认与取消按钮文案。',
        instancetType: 'String',
        codeExamples: "默认: 'CONFIRM' / 'CANCEL'（经过 TranslateWrapper）"
    },
    {
        propsName: 'style',
        desc: '抽屉主体的行内样式，通常用于设置宽度。',
        instancetType: 'Object',
        codeExamples: "{ width: 'min(520px, 92vw)' }"
    },
    {
        propsName: 'className',
        desc: '追加到抽屉主体的类名。',
        instancetType: 'String',
        codeExamples: '—'
    },
    {
        propsName: 'align',
        desc: '当前默认样式只完整实现右侧抽屉；非 right 值不会获得右侧定位规则。',
        instancetType: "'right'",
        codeExamples: "默认: 'right'"
    },
    {
        propsName: 'withDimmer',
        desc: '源码会在 false 时添加 dimmer-hide 类，但当前默认样式未定义该类，不能据此关闭遮罩。',
        instancetType: 'Boolean',
        codeExamples: '当前版本不建议依赖'
    }
];

const SampleList = [
    {
        title: '基础抽屉',
        component: <Demo1 />,
        info: '默认从右侧展示，操作按钮位于底部。',
        codeTxt: codePieces.demo1
    },
    {
        title: '顶部操作区',
        component: <Demo2 />,
        info: 'buttonPosition="top" 把取消与确认按钮放到标题栏右侧。',
        codeTxt: codePieces.demo2
    },
    {
        title: '确认按钮状态',
        component: <Demo3 />,
        info: '通过 confirmEnable 明确控制确认按钮是否可用。',
        codeTxt: codePieces.demo3
    },
    {
        title: '提交表单数据',
        component: <Demo4 />,
        info: 'onConfirm 返回非 false 值后关闭，onClosed 再同步外部开关。',
        codeTxt: codePieces.demo4
    },
    {
        title: '校验失败时保持打开',
        component: <Demo5 />,
        info: '同步返回 false 可以阻止关闭，并在当前抽屉中继续修改。',
        codeTxt: codePieces.demo5
    },
    {
        title: '异步校验',
        component: <Demo6 />,
        info: '返回 Promise 时确认按钮进入 loading；resolve(false) 后恢复并保持打开。',
        codeTxt: codePieces.demo6
    }
];

export default class DrawerDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Drawer 抽屉';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Drawer 复用 Dialog 的确认、取消和异步提交约定，通过 Portal 在页面右侧展示一个固定高度的任务面板。</p>
                <p>组件不会因点击遮罩自动关闭，也没有独立的右上角关闭图标；用户通过取消按钮或业务代码完成关闭。</p>
            </div>
        );
    }
}
