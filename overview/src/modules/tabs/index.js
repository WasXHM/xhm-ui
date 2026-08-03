import React, { useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { Tabs } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'activeTabId',
        desc: '初始激活标签的 id。当前实现会在挂载后于组件内部维护激活状态；外部值变化不会再次同步。',
        instancetType: 'String | Number',
        codeExamples: '必填'
    },
    {
        propsName: 'onChange',
        desc: '用户切换标签后触发，返回新激活标签的 id。',
        instancetType: 'Function(activeTabId)',
        codeExamples: 'activeTabId => setActiveTabId(activeTabId)'
    },
    {
        propsName: 'children',
        desc: '由 Tabs.TabContent 组成的标签内容。',
        instancetType: 'ReactNode',
        codeExamples: '必填'
    },
    {
        propsName: 'className',
        desc: '附加到 Tabs 根节点的类名。',
        instancetType: 'String',
        codeExamples: '—'
    },
    {
        propsName: 'style',
        desc: '附加到 Tabs 根节点的行内样式。',
        instancetType: 'Object',
        codeExamples: '—'
    },
    {
        propsName: 'Tabs.TabContent.id',
        desc: '标签唯一标识，同时作为 activeTabId 和 onChange 返回值。',
        instancetType: 'String | Number',
        codeExamples: '必填，且同组内保持唯一'
    },
    {
        propsName: 'Tabs.TabContent.title',
        desc: '显示在标签导航中的标题。',
        instancetType: 'ReactNode',
        codeExamples: '必填'
    },
    {
        propsName: 'Tabs.TabContent.children',
        desc: '当前标签对应的内容区域。',
        instancetType: 'ReactNode',
        codeExamples: '必填'
    }
];

const recipes = {
    boboChicken: {
        title: '钵钵鸡',
        description: '准备汤底与配菜，冷却后浸泡入味。'
    },
    fish: {
        title: '烤鱼',
        description: '先烤制鱼身，再加入配菜与汤汁煨煮。'
    },
    riceNoodle: {
        title: '螺蛳粉',
        description: '煮粉后加入汤底、酸笋与配菜即可。'
    }
};

function StateSyncDemo() {
    const [activeTabId, setActiveTabId] = useState('boboChicken');

    return (
        <div>
            <Tabs activeTabId={activeTabId} onChange={setActiveTabId}>
                {Object.keys(recipes).map(id => (
                    <Tabs.TabContent key={id} id={id} title={recipes[id].title}>
                        <p>{recipes[id].description}</p>
                    </Tabs.TabContent>
                ))}
            </Tabs>
            <p style={{ marginTop: 12, color: '#5f6b73' }}>
                当前标签：<code>{activeTabId}</code>
            </p>
        </div>
    );
}

const stateSyncCode = `import React, { useState } from 'react';
import { Tabs } from 'xhm-ui';

export default function RecipeTabs() {
    const [activeTabId, setActiveTabId] = useState('boboChicken');

    return (
        <>
            <Tabs activeTabId={activeTabId} onChange={setActiveTabId}>
                <Tabs.TabContent id="boboChicken" title="钵钵鸡">
                    准备汤底与配菜，冷却后浸泡入味。
                </Tabs.TabContent>
                <Tabs.TabContent id="fish" title="烤鱼">
                    先烤制鱼身，再加入配菜与汤汁煨煮。
                </Tabs.TabContent>
                <Tabs.TabContent id="riceNoodle" title="螺蛳粉">
                    煮粉后加入汤底、酸笋与配菜即可。
                </Tabs.TabContent>
            </Tabs>
            <p>当前标签：{activeTabId}</p>
        </>
    );
}`;

const SampleList = [
    {
        title: '选择状态同步',
        component: <StateSyncDemo />,
        info: '点击标签即可切换内容；onChange 将内部激活项同步到外部状态，便于驱动其他界面。activeTabId 在当前版本中是初始化值，不是可由外部持续覆盖的完全受控属性。',
        codeTxt: stateSyncCode
    }
];

export default class TabsDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Tabs 标签页';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Tabs 用一组互斥标签在同一区域切换内容，适合承载同层级的信息分区。</p>
                <p>每个标签由 Tabs.TabContent 声明；id 负责状态关联，title 负责导航展示。</p>
            </div>
        );
    }
}
