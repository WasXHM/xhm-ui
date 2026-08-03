import React from 'react';

import DemoPage from './../../components/DemoPage';

import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';
import Demo4 from './demo4';

const basicCode = `
import React, { useState } from 'react';
import { Button, Message } from 'xhm-ui';

export default function Demo() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>显示消息</Button>
            <Message
                toggle={open}
                displayTime={2000}
                onClosed={() => setOpen(false)}
            >
                操作已完成
            </Message>
        </>
    );
}
`;

const durationCode = `
<Message toggle={oneSecond} displayTime={1000} onClosed={() => setOneSecond(false)}>
    这条消息显示 1 秒
</Message>

<Message toggle={fourSeconds} displayTime={4000} onClosed={() => setFourSeconds(false)}>
    这条消息显示 4 秒
</Message>
`;

const typesCode = `
<Message toggle={successOpen} type="success" onClosed={() => setSuccessOpen(false)}>
    保存成功
</Message>
<Message toggle={warnOpen} type="warn" onClosed={() => setWarnOpen(false)}>
    请检查输入
</Message>
<Message toggle={errorOpen} type="error" onClosed={() => setErrorOpen(false)}>
    保存失败
</Message>
`;

const staticCode = `
Message.alert('普通提示');
Message.success('保存成功', 2000);
Message.warn('请检查输入');
Message.error('保存失败');
`;

const PropsInfoList = [
    {
        propsName: 'toggle',
        desc: '消息显示状态；自动关闭后请在 onClosed 中同步外部状态。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'children',
        desc: '消息正文，可传文本或 ReactNode。',
        instancetType: 'ReactNode',
        codeExamples: '—'
    },
    {
        propsName: 'type',
        desc: '预置状态类型；影响图标与状态样式。不传时显示普通消息。',
        instancetType: "'success' | 'warn' | 'error'",
        codeExamples: '默认: 无'
    },
    {
        propsName: 'displayTime',
        desc: '自动关闭前的显示时长，单位毫秒。传入 0 会回退到默认值。',
        instancetType: 'Number',
        codeExamples: '默认: 3000'
    },
    {
        propsName: 'onClosed',
        desc: '消息内部状态变为关闭后触发。',
        instancetType: 'Function',
        codeExamples: '() => setOpen(false)'
    },
    {
        propsName: 'Message.alert(content, displayTime?)',
        desc: '创建普通全局消息，并挂载到 document.body。',
        instancetType: 'Static Function',
        codeExamples: "Message.alert('已更新', 2000)"
    },
    {
        propsName: 'Message.success / warn / error',
        desc: '创建对应状态的全局消息；第二个参数同样是显示毫秒数。',
        instancetType: 'Static Function',
        codeExamples: "Message.success('保存成功')"
    }
];

const SampleList = [
    {
        title: '基本受控用法',
        component: <Demo1 />,
        info: '通过 toggle 显示消息，自动关闭后用 onClosed 重置外部状态。',
        codeTxt: basicCode
    },
    {
        title: '显示时长',
        component: <Demo2 />,
        info: '每个 Message 实例可以设置独立的 displayTime。',
        codeTxt: durationCode
    },
    {
        title: '状态类型',
        component: <Demo3 />,
        info: 'success、warn 与 error 提供不同的状态图标和颜色。',
        codeTxt: typesCode
    },
    {
        title: '静态方法',
        component: <Demo4 />,
        info: '静态方法适合事件处理中的一次性反馈，会创建独立的 body 挂载节点。',
        codeTxt: staticCode
    }
];

export default class MessageDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Message 消息提示';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Message 在页面顶部居中展示轻量反馈，并在指定时间后自动消失；同时出现的消息会自动纵向排列。</p>
                <p>受控实例和静态方法使用同一套全局排列管理器。当前实现不会清理旧的自动关闭定时器，避免在极短时间内反复切换同一实例。</p>
            </div>
        );
    }
}
