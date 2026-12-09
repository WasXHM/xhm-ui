import React, { useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { TimePicker } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '当前时间值，字符串结构应与 mode 一致。',
        instancetType: 'String',
        codeExamples: `'14:30:00'`
    },
    {
        propsName: 'onChange',
        desc: '确认滚动选择、点击“现在”或手动输入可解析时间时触发，参数为时间字符串。',
        instancetType: 'Function',
        codeExamples: `function (value) {}`
    },
    {
        propsName: 'mode',
        desc: 'Moment 时间格式，同时决定面板中的时、分、秒列。该配置在组件挂载时读取，不应动态切换。',
        instancetType: 'String',
        codeExamples: `'HH:mm:ss'（默认）、'HH:mm'、'HH'、'mm:ss'`
    },
    {
        propsName: 'min',
        desc: '滚动面板中的最早可选时间，格式应与 mode 一致；不拦截手动输入或“现在”快捷操作。',
        instancetType: 'String',
        codeExamples: `'09:30:00'`
    },
    {
        propsName: 'max',
        desc: '滚动面板中的最晚可选时间，格式应与 mode 一致；不拦截手动输入或“现在”快捷操作。',
        instancetType: 'String',
        codeExamples: `'18:00:00'`
    },
    {
        propsName: 'placeholder',
        desc: '输入框占位文案；未传入时读取当前语言包中的时间提示。',
        instancetType: 'String',
        codeExamples: `'请选择时间'`
    },
    {
        propsName: 'disabled',
        desc: '阻止下拉面板交互并显示禁用样式；当前版本的文本输入仍可编辑，请勿将其作为唯一权限校验。',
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
        propsName: 'style',
        desc: '应用到组件最外层容器的行内样式。',
        instancetType: 'Object',
        codeExamples: `{{ width: '220px' }}`
    },
    {
        propsName: 'name',
        desc: '在 Form 中使用时的字段名。',
        instancetType: 'String',
        codeExamples: `'reminderTime'`
    },
    {
        propsName: 'focus / require',
        desc: '这两个属性由基础 DatePicker 的 PropTypes 继承，但 TimePicker 当前未渲染对应状态，不应依赖。',
        instancetType: 'Boolean',
        codeExamples: '当前版本不建议使用'
    }
];

const ControlledTimeDemo = function () {
    const [value, setValue] = useState('14:30:00');

    return (
        <div className="docs-demo-stack">
            <div><TimePicker value={value} onChange={setValue} /></div>
            <span className="docs-demo-output">
                当前值：<code>{value}</code>
            </span>
        </div>
    );
};

const ModeRow = function ({ label, mode, initialValue }) {
    const [value, setValue] = useState(initialValue);

    return (
        <div style={{ margin: '10px 0' }}>
            <span style={{ display: 'inline-block', width: '48px', fontSize: '12px', marginRight: '12px', textAlign: 'right' }}>{label}</span>
            <TimePicker mode={mode} value={value} onChange={setValue} />
            <span className="docs-demo-output" style={{ marginLeft: '12px' }}><code>{value}</code></span>
        </div>
    );
};

const ModeDemo = function () {
    return (
        <div>
            <ModeRow label="时分秒" mode="HH:mm:ss" initialValue="14:30:15" />
            <ModeRow label="时分" mode="HH:mm" initialValue="14:30" />
            <ModeRow label="小时" mode="HH" initialValue="14" />
        </div>
    );
};

const BoundedTimeDemo = function () {
    const [value, setValue] = useState('10:30:00');

    return (
        <div className="docs-demo-stack">
            <div>
                滚动可选区间：<code>09:30:00</code> 至 <code>18:00:00</code>
            </div>
            <div><TimePicker
                value={value}
                min="09:30:00"
                max="18:00:00"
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
        title: '受控时间',
        component: <ControlledTimeDemo />,
        info: '滚动选择临时时间后点击“确认”，onChange 才会提交最终值；“现在”会立即提交当前时间。',
        codeTxt: `
import React, { useState } from 'react';
import { TimePicker } from 'xhm-ui';

function ControlledTime() {
    const [value, setValue] = useState('14:30:00');

    return (
        <TimePicker value={value} onChange={setValue} />
    );
}`
    },
    {
        title: '时间精度',
        component: <ModeDemo />,
        info: 'mode 决定展示哪些滚动列，value 必须同步采用相同结构。组件挂载后不要动态更换 mode。',
        codeTxt: `
function TimeModes() {
    const [seconds, setSeconds] = useState('14:30:15');
    const [minutes, setMinutes] = useState('14:30');
    const [hours, setHours] = useState('14');

    return (
        <div>
            <TimePicker mode="HH:mm:ss" value={seconds} onChange={setSeconds} />
            <TimePicker mode="HH:mm" value={minutes} onChange={setMinutes} />
            <TimePicker mode="HH" value={hours} onChange={setHours} />
        </div>
    );
}`
    },
    {
        title: '限定滚动范围',
        component: <BoundedTimeDemo />,
        info: 'min 与 max 会禁用滚动面板中的越界选项。手动输入与“现在”不受该范围拦截，提交到业务前仍需再次校验。',
        codeTxt: `
function BoundedTime() {
    const [value, setValue] = useState('10:30:00');

    return (
        <TimePicker
            value={value}
            min="09:30:00"
            max="18:00:00"
            onChange={setValue}
        />
    );
}`
    }
];

export default class TimePickerDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'TimePicker 时间选择器';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <p>
                TimePicker 提供文本输入与时、分、秒滚动面板。<code>mode</code> 决定值结构，
                <code>min</code> / <code>max</code> 只限制面板选项；面向关键业务时，应在
                <code>onChange</code> 后再次完成格式与范围校验。
            </p>
        );
    }
}
