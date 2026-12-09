import React, { Component, useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { Form, Button, Radiobox, RadioboxGroup } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'selected',
        desc: '单个 Radiobox 的选中状态；传入新值时会同步内部状态。',
        instancetType: 'Boolean',
        codeExamples: `默认 false`
    },
    {
        propsName: 'disabled',
        desc: '禁用点击选择。',
        instancetType: 'Boolean',
        codeExamples: `默认 false`
    },
    {
        propsName: 'value',
        desc: `选项值，由 RadioboxGroup 或 Form 收集。`,
        instancetType: 'Any',
        codeExamples: `'design'`
    },
    {
        propsName: 'onSelect',
        desc: '单项从未选中变为选中后触发，不传参数；已选中时再次点击不会触发。',
        instancetType: 'Function',
        codeExamples: `() => {}`
    },
    {
        propsName: 'children',
        desc: '单选项标签内容。',
        instancetType: 'ReactNode',
        codeExamples: `'交互设计'`
    },
    {
        propsName: 'RadioboxGroup.value',
        desc: '当前选中的子项 value。',
        instancetType: 'Any',
        codeExamples: `'design'`
    },
    {
        propsName: 'RadioboxGroup.onChange',
        desc: '选择新的子项时触发，参数为该子项 value。',
        instancetType: 'Function',
        codeExamples: `value => {}`
    },
    {
        propsName: 'RadioboxGroup.children',
        desc: 'Radiobox 子项，可穿插布局节点；每项应提供唯一 value。',
        instancetType: 'ReactNode',
        codeExamples: `<Radiobox value="design">设计</Radiobox>`
    },
    {
        propsName: 'RadioboxGroup.style',
        desc: '分组最外层容器的行内样式。',
        instancetType: 'Object',
        codeExamples: `{ display: 'flex', gap: 12 }`
    }
];

const Demo = function (props) {
    let [selected, setSelected] = useState(false);
    return (
        <div className="docs-demo-stack">
            <Radiobox
                selected={selected}
                onSelect={() => setSelected(true)}
            >
                启用自动保存
            </Radiobox>
            <div className="docs-demo-row">
                <Button disabled={!selected} onClick={() => setSelected(false)}>外部重置</Button>
                <span className="docs-demo-output">selected: {String(selected)}</span>
            </div>
        </div>
    );
};

const WithForm = function (props) {
    let [formData, setFormData] = useState();

    return (
        <div className="docs-demo-stack">
            <div>
                <Form
                    onChange={setFormData}
                >
                    <Radiobox name="dYLM" value={'doYouLoveMe'}>
                        接收版本更新通知
                    </Radiobox>
                </Form>
            </div>
            <div className="docs-demo-output">FORM DATA： {JSON.stringify(formData)}</div>
        </div>
    );
};

const RadioboxGroupDemo = function (props) {
    let [value, setValue] = useState('design');

    return (
        <div className="docs-demo-stack">
            <RadioboxGroup
                value={value}
                onChange={setValue}
                style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}
            >
                <Radiobox value="design">交互设计</Radiobox>
                <Radiobox value="develop">组件开发</Radiobox>
                <Radiobox value="archived" disabled>已归档</Radiobox>
            </RadioboxGroup>
            <div className="docs-demo-output">当前值：{value}</div>
        </div>
    );
};

const SampleList = [
    {
        title: '独立单选项',
        component: <Demo />,
        info: '独立 Radiobox 点击后只会进入选中状态，不会自行取消；示例通过外部按钮回写 selected=false。可逆的布尔选择应使用 Checkbox。',
        codeTxt: `
function (props) {
    const [selected, setSelected] = useState(false);
    return (
        <div>
            <Radiobox selected={selected} onSelect={() => setSelected(true)}>
                启用自动保存
            </Radiobox>
            <Button onClick={() => setSelected(false)}>外部重置</Button>
        </div>
    );
}
`
    },
    {
        title: '配合 Form 使用',
        component: <WithForm />,
        info: '设置 name 与 value 后，Form 会收集单项被选中的值。',
        codeTxt: `<Form onChange={setFormData}>
    <Radiobox name="notice" value="enabled">接收版本更新通知</Radiobox>
</Form>`
    },
    {
        title: 'RadioboxGroup',
        component: <RadioboxGroupDemo />,
        info: '分组内选项互斥；value 与 onChange 组成受控状态，disabled 子项不会响应点击。',
        codeTxt: `<RadioboxGroup value={value} onChange={setValue}>
    <Radiobox value="design">交互设计</Radiobox>
    <Radiobox value="develop">组件开发</Radiobox>
    <Radiobox value="archived" disabled>已归档</Radiobox>
</RadioboxGroup>`
    }
];

export default class RadioboxDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Radiobox 单选框';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Radiobox 用于互斥选择；大多数场景应由 RadioboxGroup 统一管理当前值。</p>
                <p>独立使用时只能从未选中变为选中，若需要开关式交互，请改用 Checkbox。</p>
            </div>
        );
    }
}
