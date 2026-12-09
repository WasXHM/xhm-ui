import React, { useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { Button, DatePicker } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '当前日期值。输入框只在值符合 YYYY-MM-DD 时触发 onChange。',
        instancetType: 'String',
        codeExamples: `'2026-08-03'`
    },
    {
        propsName: 'onChange',
        desc: '选择日期或输入合法日期后触发，回调参数为 YYYY-MM-DD 字符串。',
        instancetType: 'Function',
        codeExamples: `function (value) {}`
    },
    {
        propsName: 'placeholder',
        desc: '输入框占位文案；未传入时使用当前语言包中的“选择日期”。',
        instancetType: 'String',
        codeExamples: `'请选择生效日期'`
    },
    {
        propsName: 'disabled',
        desc: '禁用输入与日期面板。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'calendarVisible',
        desc: '设置日期面板的可见状态；组件内的点击与选择仍会更新该状态。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'focus',
        desc: '设置初始焦点样式。该属性不会主动调用 input.focus()。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'require',
        desc: '标记必填；用户编辑后清空时展示组件内置的空值提示。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'style',
        desc: '应用到组件最外层容器的行内样式。',
        instancetType: 'Object',
        codeExamples: `{{ width: '240px' }}`
    },
    {
        propsName: 'name',
        desc: '在 Form 中使用时的字段名；由 Form 读取并注入字段变更回调。',
        instancetType: 'String',
        codeExamples: `'effectiveDate'`
    }
];

const ControlledDemo = function () {
    const [value, setValue] = useState('2026-08-03');

    return (
        <div className="docs-demo-stack">
            <div>
            <DatePicker value={value} onChange={setValue} />
            <Button style={{ marginLeft: '12px' }} onClick={() => setValue('2026-08-15')}>
                设为 2026-08-15
            </Button>
            </div>
            <span className="docs-demo-output">
                当前值：<code>{value || '未选择'}</code>
            </span>
        </div>
    );
};

const FormatDemo = function () {
    const [value, setValue] = useState('');
    const [disabled, setDisabled] = useState(false);

    return (
        <div className="docs-demo-stack">
            <div>
            <DatePicker
                value={value}
                placeholder="请输入 YYYY-MM-DD"
                require
                disabled={disabled}
                onChange={setValue}
            />
            <Button style={{ marginLeft: '12px' }} onClick={() => setDisabled(!disabled)}>
                {disabled ? '恢复编辑' : '禁用'}
            </Button>
            </div>
            <div className="docs-demo-output">
                最近一次合法值：<code>{value || '暂无'}</code>
            </div>
        </div>
    );
};

const SampleList = [
    {
        title: '受控选择',
        component: <ControlledDemo />,
        info: '使用 value 与 onChange 保存唯一数据源。既可以从日历选择，也可以由外部按钮更新日期。',
        codeTxt: `
import React, { useState } from 'react';
import { Button, DatePicker } from 'xhm-ui';

function ControlledDatePicker() {
    const [value, setValue] = useState('2026-08-03');

    return (
        <div>
            <DatePicker value={value} onChange={setValue} />
            <span>当前值：{value}</span>
            <Button onClick={() => setValue('2026-08-15')}>
                设为 2026-08-15
            </Button>
        </div>
    );
}`
    },
    {
        title: '格式校验、必填与禁用',
        component: <FormatDemo />,
        info: '手动输入采用严格的 YYYY-MM-DD 校验；非法字符串不会触发 onChange。require 在编辑后清空时显示提示，disabled 会同时禁用输入与下拉面板。',
        codeTxt: `
function DateFormatDemo() {
    const [value, setValue] = useState('');
    const [disabled, setDisabled] = useState(false);

    return (
        <div>
            <DatePicker
                value={value}
                placeholder="请输入 YYYY-MM-DD"
                require
                disabled={disabled}
                onChange={setValue}
            />
            <Button onClick={() => setDisabled(!disabled)}>
                {disabled ? '恢复编辑' : '禁用'}
            </Button>
            <div>最近一次合法值：{value || '暂无'}</div>
        </div>
    );
}`
    }
];

export default class DatePickerDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'DatePicker 日期选择器';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <p>
                DatePicker 提供文本输入和日历面板两种录入方式，值格式固定为
                <code> YYYY-MM-DD</code>。推荐始终以受控方式保存值；手动输入非法日期时，
                组件会保留输入以便修正，但不会向外触发变更。
            </p>
        );
    }
}
