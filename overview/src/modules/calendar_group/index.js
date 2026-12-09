import React, { useState } from 'react';

import { Button, CalendarGroup } from 'xhm-ui';

import DemoPage from './../../components/DemoPage';
import { getComponentMeta } from './../../data/componentCatalog';

const PropsInfoList = [
    {
        propsName: 'count',
        desc: '并排展示的日历数量。每个日历对应连续的一个月份。',
        instancetType: 'Number',
        codeExamples: '默认 2'
    },
    {
        propsName: 'value',
        desc: '当前选中的日期范围。第一项是开始日期，第二项是结束日期；选择尚未完成时第二项可能为 null。',
        instancetType: 'Array<String>',
        codeExamples: "['2026-08-03', '2026-08-12']"
    },
    {
        propsName: 'onChange',
        desc: '点击日期后触发，回调参数为最新的日期范围数组。',
        instancetType: 'Function',
        codeExamples: '(value) => void'
    }
];

const outputStyle = {
    padding: '10px 12px',
    borderLeft: '2px solid var(--docs-accent)',
    background: '#f5f7f4',
    color: '#515a61',
    fontSize: '11px',
    lineHeight: 1.6
};

function ControlledRangeDemo() {
    const [value, setValue] = useState([]);
    const selectedText = value.filter(Boolean).join(' → ');

    return (
        <div className="docs-demo-stack">
            <CalendarGroup count={2} value={value} onChange={setValue} />
            <div className="docs-demo-row">
                <Button type="text" onClick={() => setValue([])}>清除选择</Button>
                <span style={outputStyle}>{selectedText || '请依次选择开始日期与结束日期'}</span>
            </div>
        </div>
    );
}

function CalendarCountDemo() {
    const [count, setCount] = useState(2);

    return (
        <div className="docs-demo-stack">
            <div className="docs-demo-row">
                <Button disabled={count === 1} onClick={() => setCount(current => current - 1)}>
                    减少一个月
                </Button>
                <span style={outputStyle}>当前展示 {count} 个月</span>
                <Button disabled={count === 6} onClick={() => setCount(current => current + 1)}>
                    增加一个月
                </Button>
            </div>
            <CalendarGroup count={count} />
        </div>
    );
}

const SampleList = [
    {
        title: '受控日期范围',
        component: <ControlledRangeDemo />,
        info: 'value 是包含开始、结束日期的数组。首次选择后结束日期为 null，第二次选择后得到完整范围。',
        codeTxt: `import React, { useState } from 'react';
import { CalendarGroup } from 'xhm-ui';

function Example() {
    const [value, setValue] = useState([]);

    return (
        <CalendarGroup
            count={2}
            value={value}
            onChange={setValue}
        />
    );
}`
    },
    {
        title: '动态月份数量',
        component: <CalendarCountDemo />,
        info: 'count 变化时会重新生成连续月份。日历导航会保持各面板之间的月份连续。',
        codeTxt: `import React, { useState } from 'react';
import { Button, CalendarGroup } from 'xhm-ui';

function Example() {
    const [count, setCount] = useState(2);

    return (
        <div>
            <Button onClick={() => setCount(1)}>单月</Button>
            <Button onClick={() => setCount(3)}>三个月</Button>
            <CalendarGroup count={count} />
        </div>
    );
}`
    }
];

export default class CalendarGroupDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.ComponentMeta = getComponentMeta('calendar-group');
        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'CalendarGroup 日历组合';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>CalendarGroup 将连续月份并排展示，并在这些日历之间共享一次日期范围选择。</p>
                <p>组件只提供日级范围选择；单日期、月或年视图应使用 Calendar。</p>
            </div>
        );
    }
}
