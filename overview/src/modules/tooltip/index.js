import React from 'react';

import DemoPage from './../../components/DemoPage';

import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';
import AutoModeDemo from './autoModeDemo';
import Demo4 from './demo4';
import codePieces from './codePieces';

const globalManagerCode = `
import React, { useEffect } from 'react';
import { $ccTooltip } from 'xhm-ui';

export default function Demo() {
    useEffect(() => {
        $ccTooltip.appendTooltip('.summary-cell', 'auto');
        return () => $ccTooltip.removeTooltip('.summary-cell');
    }, []);

    return <div className="summary-cell">可能被省略的文本</div>;
}
`;

const PropsInfoList = [
    {
        propsName: 'children',
        desc: '提示内容。Tooltip 紧跟在触发元素之后，不会额外包裹触发元素。',
        instancetType: 'ReactNode',
        codeExamples: '必填',
        required: true
    },
    {
        propsName: 'mode',
        desc: 'visible 始终允许悬浮显示；auto 仅在触发元素存在文本溢出时显示。',
        instancetType: "'visible' | 'auto'",
        codeExamples: "默认: 'visible'"
    },
    {
        propsName: 'panelHold',
        desc: '继承自 Popup；鼠标移入提示层后维持显示。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'offset',
        desc: '继承自 Popup；相对触发元素左下角的像素偏移。',
        instancetType: '{ top?: Number, left?: Number }',
        codeExamples: '默认: { top: 2, left: 0 }'
    },
    {
        propsName: 'overlayClassName',
        desc: '继承自 Popup；追加到提示层节点上的类名。',
        instancetType: 'String',
        codeExamples: '—'
    },
    {
        propsName: 'overlayStyle',
        desc: '继承自 Popup；追加到提示层节点上的行内样式。',
        instancetType: 'Object',
        codeExamples: '{ maxWidth: 320 }'
    },
    {
        propsName: '$ccTooltip.appendTooltip(selector, mode?)',
        desc: '为后续匹配选择器的 DOM 节点注册全局悬浮提示；mode 传 visible 时始终显示，其余值按文本溢出判断。',
        instancetType: 'Function',
        codeExamples: "$ccTooltip.appendTooltip('.summary-cell', 'auto')"
    },
    {
        propsName: '$ccTooltip.removeTooltip(selector)',
        desc: '移除指定选择器对应的全局 mouseenter 监听，应在组件卸载时调用。',
        instancetType: 'Function',
        codeExamples: "$ccTooltip.removeTooltip('.summary-cell')"
    }
];

const SampleList = [
    {
        title: '基础提示',
        component: <Demo1 />,
        info: '默认 visible 模式下，只要鼠标进入触发元素就会显示内容。',
        codeTxt: codePieces.demo1
    },
    {
        title: '文本溢出检测',
        component: <AutoModeDemo />,
        info: '修改输入内容：只有触发元素实际出现横向省略时，auto 模式才显示提示。',
        codeTxt: codePieces.autoDemo
    },
    {
        title: '允许移入提示层',
        component: <Demo2 />,
        info: 'panelHold 适合内容较长、需要把鼠标移入提示层的场景。',
        codeTxt: codePieces.demo2
    },
    {
        title: '位置偏移',
        component: <Demo3 />,
        info: '通过 offset 微调提示层位置。',
        codeTxt: codePieces.demo3
    },
    {
        title: '全局选择器挂载',
        component: <Demo4 />,
        info: '全局管理器适合无法逐个插入 Tooltip 组件的既有 DOM；请始终配对卸载监听。',
        codeTxt: globalManagerCode
    }
];

export default class TooltipDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Tooltip 文字提示';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Tooltip 继承 Popup 的悬浮与 Portal 能力，并增加基于文本溢出的 auto 模式。</p>
                <p>组件模式要求 Tooltip 紧邻触发 DOM。全局管理器只复制目标元素的 innerText，不支持富文本提示内容。</p>
            </div>
        );
    }
}
