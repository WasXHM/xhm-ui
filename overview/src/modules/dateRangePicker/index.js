import React, { useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { Button, DateRangePicker } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '当前日期范围，依次为开始日期与结束日期；每一项都使用 YYYY-MM-DD。',
        instancetType: 'Array<String>',
        codeExamples: `['2026-08-03', '2026-08-09']`
    },
    {
        propsName: 'onChange',
        desc: '点击“确认”或“清空”后触发，参数分别为 [startDate, endDate] 或空数组。',
        instancetType: 'Function',
        codeExamples: `function (value) {}`
    },
    {
        propsName: 'startPlaceholder',
        desc: '开始日期输入框的占位文案；未传入时读取当前语言包。',
        instancetType: 'String',
        codeExamples: `'开始日期'`
    },
    {
        propsName: 'endPlaceholder',
        desc: '结束日期输入框的占位文案；未传入时读取当前语言包。',
        instancetType: 'String',
        codeExamples: `'结束日期'`
    },
    {
        propsName: 'disabled',
        desc: '设置日期范围选择器的禁用状态。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'calendarVisible',
        desc: '设置组件挂载时面板是否展开；当前实现不会持续同步后续属性变化。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'focus',
        desc: '设置初始焦点样式。输入框获得或失去焦点后由组件内部更新。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'style',
        desc: '应用到组件最外层容器的行内样式。',
        instancetType: 'Object',
        codeExamples: `{{ width: '360px' }}`
    },
    {
        propsName: 'name',
        desc: '在 Form 中使用时的字段名。',
        instancetType: 'String',
        codeExamples: `'reportingPeriod'`
    },
    {
        propsName: 'placeholder / require',
        desc: '这两个属性由基础 DatePicker 的 PropTypes 继承，但范围选择器当前未使用；请改用 startPlaceholder 与 endPlaceholder，并自行做必填校验。',
        instancetType: 'String / Boolean',
        codeExamples: '当前版本不建议使用'
    }
];

const ControlledRangeDemo = function () {
    const [value, setValue] = useState(['2026-08-03', '2026-08-09']);

    return (
        <div className="docs-demo-stack">
            <div>
                <DateRangePicker value={value} onChange={setValue} />
                <Button style={{ marginLeft: '12px' }} onClick={() => setValue([])}>
                    外部清空
                </Button>
            </div>
            <div className="docs-demo-output">
                已确认范围：
                <code>{value.length === 2 ? `${value[0]} ~ ${value[1]}` : '未选择'}</code>
            </div>
        </div>
    );
};

const PlaceholderDemo = function () {
    const [value, setValue] = useState([]);

    return (
        <div className="docs-demo-stack">
            <div>
                <DateRangePicker
                    value={value}
                    startPlaceholder="起始日期 YYYY-MM-DD"
                    endPlaceholder="结束日期 YYYY-MM-DD"
                    onChange={setValue}
                />
            </div>
            <div className="docs-demo-output">
                回调值：<code>{value.length ? JSON.stringify(value) : '[]'}</code>
            </div>
        </div>
    );
};

const SampleList = [
    {
        title: '受控日期范围',
        component: <ControlledRangeDemo />,
        info: '面板中选择起止日期后需要点击“确认”才会触发 onChange；“最近 7 天”“最近 30 天”和“清空”也位于面板底部。',
        codeTxt: `
import React, { useState } from 'react';
import { Button, DateRangePicker } from 'xhm-ui';

function ControlledDateRange() {
    const [value, setValue] = useState(['2026-08-03', '2026-08-09']);

    return (
        <div>
            <DateRangePicker value={value} onChange={setValue} />
            <Button onClick={() => setValue([])}>外部清空</Button>
            <div>
                {value.length === 2 ? value.join(' ~ ') : '未选择'}
            </div>
        </div>
    );
}`
    },
    {
        title: '输入格式与占位文案',
        component: <PlaceholderDemo />,
        info: '两个输入框都按 YYYY-MM-DD 严格校验，只有开始与结束值都有效时才能确认。当前组件不提供 min/max 范围限制。',
        codeTxt: `
function DateRangeInputDemo() {
    const [value, setValue] = useState([]);

    return (
        <DateRangePicker
            value={value}
            startPlaceholder="起始日期 YYYY-MM-DD"
            endPlaceholder="结束日期 YYYY-MM-DD"
            onChange={setValue}
        />
    );
}`
    }
];

export default class DateRangePickerDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'DateRangePicker 日期范围选择器';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <p>
                DateRangePicker 用双日历面板选择开始与结束日期，并在确认后一次性提交数组值。
                手动输入同样要求 <code>YYYY-MM-DD</code> 格式。组件目前没有
                <code> min</code> / <code>max</code> 属性；业务范围限制应在外部完成。
            </p>
        );
    }
}
