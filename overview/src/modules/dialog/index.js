import React from 'react';

import DemoPage from './../../components/DemoPage';
import SampleList from './demo';

const PropsInfoList = [
    {
        propsName: 'toggle',
        desc: '对话框显示状态。组件会监听该值；内部关闭后请在 onClosed 中同步外部状态。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'title',
        desc: '标题栏文本；未提供标题或 hideTitleBar 为 true 时不渲染标题栏。',
        instancetType: 'String',
        codeExamples: '—'
    },
    {
        propsName: 'children',
        desc: '对话框主体内容。',
        instancetType: 'ReactNode',
        codeExamples: '—'
    },
    {
        propsName: 'confirmEnable',
        desc: '明确传入 false 时禁用确认按钮；其他值均视为可用。',
        instancetType: 'Boolean',
        codeExamples: '默认: true'
    },
    {
        propsName: 'onCancel',
        desc: '点击取消或标题栏关闭按钮时调用。返回 false 或 Promise.resolve(false) 可阻止关闭。',
        instancetType: 'Function() => Boolean | Promise',
        codeExamples: '默认返回: true'
    },
    {
        propsName: 'onConfirm',
        desc: '点击确认按钮时调用。Promise 未结束期间按钮进入 loading；返回或 resolve(false) 可阻止关闭。',
        instancetType: 'Function() => Boolean | Promise',
        codeExamples: '默认返回: true'
    },
    {
        propsName: 'onClosed',
        desc: '对话框的内部显示状态变为关闭后调用，可用于把外部 toggle 同步为 false。',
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
        propsName: 'hideTitleBar',
        desc: '隐藏整个标题栏。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'hideFooter',
        desc: '隐藏默认的取消与确认按钮区域。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'hideBarLine',
        desc: '保留标题栏和底部操作区，但移除它们的分隔线。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'className / modelClassName',
        desc: '分别追加到对话框主体与全屏模态容器的类名。',
        instancetType: 'String',
        codeExamples: '—'
    },
    {
        propsName: 'style',
        desc: '对话框主体的行内样式。',
        instancetType: 'Object',
        codeExamples: "{ width: 'min(520px, 90vw)' }"
    },
    {
        propsName: 'id / modelId',
        desc: '分别覆盖对话框主体与模态容器自动生成的 DOM id。',
        instancetType: 'String',
        codeExamples: '—'
    },
    {
        propsName: 'useDialog(config)',
        desc: '返回 [open, close, dialogNode]。config.render 可传组件函数或 ReactNode。',
        instancetType: 'Hook',
        codeExamples: 'const [open, close, dialogNode] = useDialog(config)'
    },
    {
        propsName: 'useConfirmDialog(config)',
        desc: '返回 [openConfirm, close, dialogNode]；openConfirm(nextConfig) 可在每次打开前更新标题、消息、图标和回调。',
        instancetType: 'Hook',
        codeExamples: "openConfirm({ title, message, onConfirm })"
    },
    {
        propsName: 'Dialog.confirm(config)',
        desc: '命令式确认框。返回 Promise：确认时 resolve，取消时 reject。',
        instancetType: 'Function => Promise',
        codeExamples: 'Dialog.confirm(config).then(onConfirm).catch(onCancel)'
    },
    {
        propsName: 'Dialog.alert(config)',
        desc: '命令式提醒框，默认隐藏 footer；通过标题栏关闭按钮关闭。',
        instancetType: 'Function',
        codeExamples: "Dialog.alert({ title: '提示', message: '已保存' })"
    }
];

export default class DialogDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Dialog 对话框';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Dialog 通过 Portal 挂载到 document.body，适合需要用户明确确认或取消的模态任务。</p>
                <p>确认与取消回调同时支持同步值和 Promise。请让 Promise 正常 resolve；当前实现没有单独处理 reject，拒绝的 Promise 可能让确认按钮停留在 loading 状态。</p>
            </div>
        );
    }
}
