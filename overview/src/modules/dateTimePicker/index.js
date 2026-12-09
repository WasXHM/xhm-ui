import React, { useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { DateTimePicker } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '当前日期时间值，格式必须与 YYYY-MM-DD + timeMode 完全一致。',
        instancetType: 'String',
        codeExamples: `'2026-08-03 14:30:00'`
    },
    {
        propsName: 'onChange',
        desc: '点击“确认”或手动输入合法值时触发，参数为格式化后的日期时间字符串。',
        instancetType: 'Function',
        codeExamples: `function (value) {}`
    },
    {
        propsName: 'timeMode',
        desc: '时间部分的 Moment 格式，同时决定滚动列数量。该配置在组件挂载时读取，不应动态切换。',
        instancetType: 'String',
        codeExamples: `'HH:mm:ss'（默认）、'HH:mm'、'HH'、'mm:ss'`
    },
    {
        propsName: 'min',
        desc: '面板内最早可选日期时间，格式必须与当前 value 格式一致。不会拦截手动输入的越界值。',
        instancetType: 'String',
        codeExamples: `'2026-08-03 09:00:00'`
    },
    {
        propsName: 'max',
        desc: '面板内最晚可选日期时间，格式必须与当前 value 格式一致。不会拦截手动输入的越界值。',
        instancetType: 'String',
        codeExamples: `'2026-08-05 18:30:00'`
    },
    {
        propsName: 'nowBtn',
        desc: '是否显示“现在”快捷操作；只有明确传入 false 时隐藏。',
        instancetType: 'Boolean',
        codeExamples: '默认 true'
    },
    {
        propsName: 'placeholder',
        desc: '输入框占位文案；未传入时读取当前语言包中的日期时间提示。',
        instancetType: 'String',
        codeExamples: `'请选择执行时间'`
    },
    {
        propsName: 'require',
        desc: '标记必填；用户编辑后清空时展示组件内置空值提示。',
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
        desc: '设置初始焦点样式，不会主动聚焦输入框。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'name',
        desc: '在 Form 中使用时的字段名。',
        instancetType: 'String',
        codeExamples: `'executedAt'`
    },
    {
        propsName: 'disabled / style',
        desc: '基础 DatePicker 的 PropTypes 包含这两个属性，但 DateTimePicker 当前渲染未应用它们，不应依赖。',
        instancetType: 'Boolean / Object',
        codeExamples: '当前版本不建议使用'
    }
];

const ControlledDateTimeDemo = function () {
    const [value, setValue] = useState('2026-08-03 14:30:00');

    return (
        <div className="docs-demo-stack">
            <div><DateTimePicker value={value} onChange={setValue} /></div>
            <div className="docs-demo-output">
                当前值：<code>{value}</code>
            </div>
        </div>
    );
};

const MinuteModeDemo = function () {
    const [value, setValue] = useState('2026-08-03 14:30');

    return (
        <div className="docs-demo-stack">
            <div>
                <DateTimePicker
                    value={value}
                    timeMode="HH:mm"
                    placeholder="精确到分钟"
                    onChange={setValue}
                />
            </div>
            <div className="docs-demo-output">
                当前值：<code>{value}</code>
            </div>
        </div>
    );
};

const BoundedDateTimeDemo = function () {
    const [value, setValue] = useState('2026-08-04 12:00:00');

    return (
        <div className="docs-demo-stack">
            <div>
                可选区间：<code>2026-08-03 09:00:00</code> 至{' '}
                <code>2026-08-05 18:30:00</code>
            </div>
            <div>
                <DateTimePicker
                    value={value}
                    min="2026-08-03 09:00:00"
                    max="2026-08-05 18:30:00"
                    nowBtn={false}
                    onChange={setValue}
                />
            </div>
            <div className="docs-demo-output">
                当前值：<code>{value}</code>
            </div>
        </div>
    );
};

const SampleList = [
    {
        title: '受控日期时间',
        component: <ControlledDateTimeDemo />,
        info: '日期与时间在同一面板中选择，点击“确认”后才更新受控值。默认格式精确到秒。',
        codeTxt: `
import React, { useState } from 'react';
import { DateTimePicker } from 'xhm-ui';

function ControlledDateTime() {
    const [value, setValue] = useState('2026-08-03 14:30:00');

    return (
        <DateTimePicker value={value} onChange={setValue} />
    );
}`
    },
    {
        title: '精确到分钟',
        component: <MinuteModeDemo />,
        info: 'timeMode 同时约束输入值格式和面板中的时间列。使用 HH:mm 时，value 也必须省略秒。',
        codeTxt: `
function MinuteDateTime() {
    const [value, setValue] = useState('2026-08-03 14:30');

    return (
        <DateTimePicker
            value={value}
            timeMode="HH:mm"
            placeholder="精确到分钟"
            onChange={setValue}
        />
    );
}`
    },
    {
        title: '限定可选区间',
        component: <BoundedDateTimeDemo />,
        info: 'min 与 max 会禁用面板中的越界日期，并在边界日期收窄时间列。限制只作用于面板选取；如允许手动输入，请在业务层再次校验范围。',
        codeTxt: `
function BoundedDateTime() {
    const [value, setValue] = useState('2026-08-04 12:00:00');

    return (
        <DateTimePicker
            value={value}
            min="2026-08-03 09:00:00"
            max="2026-08-05 18:30:00"
            nowBtn={false}
            onChange={setValue}
        />
    );
}`
    }
];

export default class DateTimePickerDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'DateTimePicker 日期时间选择器';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <p>
                DateTimePicker 组合日期日历与时间滚动列，最终值由
                <code> YYYY-MM-DD</code> 和 <code>timeMode</code> 拼接而成。
                <code>min</code> / <code>max</code> 用于限制面板选择；提交前仍建议在业务层校验最终值。
            </p>
        );
    }
}
