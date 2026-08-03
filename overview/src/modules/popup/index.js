import React from 'react';

import DemoPage from './../../components/DemoPage';

import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';

const basicCode = `
import React from 'react';
import { Popup } from 'xhm-ui';

export default function Demo() {
    return (
        <div>
            <span>将鼠标移到这里</span>
            <Popup>
                <div>浮层中的完整内容</div>
            </Popup>
        </div>
    );
}
`;

const holdCode = `
<span>将鼠标移到这里</span>
<Popup panelHold>
    <div>鼠标可以从触发元素移入这块内容</div>
</Popup>
`;

const offsetCode = `
<span>将鼠标移到这里</span>
<Popup offset={{ top: 20, left: 20 }}>
    <div>向下、向右各偏移 20px</div>
</Popup>
`;

const PropsInfoList = [
    {
        propsName: 'children',
        desc: '浮层内容。Popup 自身不包裹触发元素，而是把紧邻它之前的 DOM 兄弟元素作为触发目标。',
        instancetType: 'ReactNode',
        codeExamples: '必填',
        required: true
    },
    {
        propsName: 'panelHold',
        desc: '允许鼠标从触发元素移入浮层，并在浮层内停留时维持显示。',
        instancetType: 'Boolean',
        codeExamples: '默认: false'
    },
    {
        propsName: 'offset',
        desc: '相对触发元素左下角的像素偏移。',
        instancetType: '{ top?: Number, left?: Number }',
        codeExamples: '默认: { top: 2, left: 0 }'
    },
    {
        propsName: 'overlayClassName',
        desc: '追加到 body 浮层节点上的类名。',
        instancetType: 'String',
        codeExamples: '—'
    },
    {
        propsName: 'overlayStyle',
        desc: '追加到 body 浮层节点上的行内样式。',
        instancetType: 'Object',
        codeExamples: '{ maxWidth: 320 }'
    }
];

const SampleList = [
    {
        title: '基础悬浮',
        component: <Demo1 />,
        info: 'Popup 监听前一个 DOM 兄弟元素的 mouseenter 与 mouseleave 事件。',
        codeTxt: basicCode
    },
    {
        title: '允许移入浮层',
        component: <Demo2 />,
        info: 'panelHold 会延长离开判定，并在鼠标进入浮层后保持可见。',
        codeTxt: holdCode
    },
    {
        title: '位置偏移',
        component: <Demo3 />,
        info: '通过 offset 微调浮层的垂直与水平位置。',
        codeTxt: offsetCode
    }
];

export default class PopupDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Popup 气泡浮层';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Popup 是 Tooltip 的基础浮层实现，采用悬浮触发，并通过 Portal 将内容挂载到 document.body。</p>
                <p>请让 Popup 紧跟在一个可产生真实 DOM 节点的元素之后。Fragment、条件渲染空节点或自定义组件未透传 DOM 时，都可能导致找不到触发目标。</p>
            </div>
        );
    }
}
