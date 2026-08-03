import React, { useState } from 'react';

import { Button, Checkbox, CheckboxGroup, Form, Input } from 'xhm-ui';

import DemoPage from './../../components/DemoPage';
import { getComponentMeta } from './../../data/componentCatalog';

const PropsInfoList = [
    {
        propsName: 'onChange',
        desc: '任一受管字段变化后触发，依次返回表单值对象与校验错误对象；全部通过时第二个参数为 null。',
        instancetType: 'Function',
        codeExamples: '(formData, invalidInfo) => void'
    },
    {
        propsName: 'children',
        desc: '表单内容。带 name 的 Input、Select、日期/时间选择器、Checkbox、CheckboxGroup、Radiobox 等字段会被自动收集。',
        instancetType: 'ReactNode',
        codeExamples: '<Input name="title" />'
    },
    {
        propsName: 'className',
        desc: '设置表单最外层容器的类名。',
        instancetType: 'String',
        codeExamples: '—'
    },
    {
        propsName: 'style',
        desc: '设置表单最外层容器的行内样式。',
        instancetType: 'Object',
        codeExamples: "{ maxWidth: '520px' }"
    },
    {
        propsName: 'Button.onSubmit',
        desc: 'Form 内的 Button 可通过 onSubmit 获取格式化后的表单值。当前实现还要求该 Button 设置 name。',
        instancetType: 'Function',
        codeExamples: '<Button name="submit" onSubmit={handleSubmit}>提交</Button>'
    }
];

const fieldRowStyle = {
    display: 'grid',
    gridTemplateColumns: '88px minmax(180px, 1fr)',
    alignItems: 'center',
    gap: '12px',
    maxWidth: '520px'
};

const outputStyle = {
    margin: 0,
    padding: '10px 12px',
    overflowX: 'auto',
    borderLeft: '2px solid var(--docs-accent)',
    background: '#f5f7f4',
    color: '#515a61',
    fontSize: '11px',
    lineHeight: 1.6
};

function BasicFormDemo() {
    const [projectName, setProjectName] = useState('组件展示站');
    const [channels, setChannels] = useState(['web']);
    const [formData, setFormData] = useState({
        projectName: '组件展示站',
        channels: ['web']
    });

    return (
        <div className="docs-demo-stack">
            <Form onChange={data => setFormData(data)}>
                <div style={fieldRowStyle}>
                    <span>项目名称</span>
                    <Input
                        name="projectName"
                        value={projectName}
                        placeholder="请输入项目名称"
                        onChange={setProjectName}
                    />
                </div>
                <div style={{ ...fieldRowStyle, alignItems: 'start' }}>
                    <span>发布渠道</span>
                    <CheckboxGroup name="channels" value={channels} onChange={setChannels}>
                        <Checkbox value="web">Web</Checkbox>
                        <Checkbox value="mobile">Mobile Web</Checkbox>
                        <Checkbox value="desktop">Desktop</Checkbox>
                    </CheckboxGroup>
                </div>
            </Form>
            <pre style={outputStyle}>{JSON.stringify(formData, null, 2)}</pre>
        </div>
    );
}

function ValidationFormDemo() {
    const [values, setValues] = useState({
        account: 'demo-user',
        email: 'demo@example.com'
    });
    const [invalidInfo, setInvalidInfo] = useState(null);
    const [submitted, setSubmitted] = useState(null);

    const handleFormChange = (nextValues, nextInvalidInfo) => {
        setValues(nextValues);
        setInvalidInfo(nextInvalidInfo);
        setSubmitted(null);
    };

    return (
        <div className="docs-demo-stack">
            <Form onChange={handleFormChange}>
                <div style={fieldRowStyle}>
                    <span>账号</span>
                    <Input
                        name="account"
                        value={values.account}
                        require
                        minLength={3}
                        maxLength={16}
                        invalidMsg="账号不能为空"
                        placeholder="3–16 个字符"
                        onChange={account => setValues(current => ({ ...current, account }))}
                    />
                </div>
                <div style={fieldRowStyle}>
                    <span>邮箱</span>
                    <Input
                        name="email"
                        value={values.email}
                        require
                        pattern={/^[^\s@]+@[^\s@]+\.[^\s@]+$/}
                        invalidMsg="邮箱不能为空"
                        patternInvalidMsg="请输入有效的邮箱地址"
                        placeholder="name@example.com"
                        onChange={email => setValues(current => ({ ...current, email }))}
                    />
                </div>
                <div style={{ ...fieldRowStyle, gridTemplateColumns: '88px auto' }}>
                    <span />
                    <Button
                        name="submitAction"
                        type="primary"
                        disabled={Boolean(invalidInfo)}
                        onSubmit={data => setSubmitted(data)}
                    >
                        提交表单
                    </Button>
                </div>
            </Form>
            <pre style={outputStyle}>
                {invalidInfo
                    ? `校验未通过：\n${JSON.stringify(invalidInfo, null, 2)}`
                    : submitted
                        ? `已提交：\n${JSON.stringify(submitted, null, 2)}`
                        : '当前字段校验通过，可以提交。'}
            </pre>
        </div>
    );
}

const SampleList = [
    {
        title: '字段聚合',
        component: <BasicFormDemo />,
        info: '为需要收集的字段设置唯一 name。字段变化后，Form 会将当前值聚合为一个对象。',
        codeTxt: `import React, { useState } from 'react';
import { Checkbox, CheckboxGroup, Form, Input } from 'xhm-ui';

function Example() {
    const [projectName, setProjectName] = useState('组件展示站');
    const [channels, setChannels] = useState(['web']);
    const [formData, setFormData] = useState({});

    return (
        <Form onChange={data => setFormData(data)}>
            <Input
                name="projectName"
                value={projectName}
                onChange={setProjectName}
            />
            <CheckboxGroup name="channels" value={channels} onChange={setChannels}>
                <Checkbox value="web">Web</Checkbox>
                <Checkbox value="mobile">Mobile Web</Checkbox>
            </CheckboxGroup>
            <pre>{JSON.stringify(formData, null, 2)}</pre>
        </Form>
    );
}`
    },
    {
        title: '校验与提交',
        component: <ValidationFormDemo />,
        info: '字段的 require、长度与 pattern 校验结果会由 Form 汇总。Button 设置 name 与 onSubmit 后，可在点击时取得完整表单值。',
        codeTxt: `import React, { useState } from 'react';
import { Button, Form, Input } from 'xhm-ui';

function Example() {
    const [values, setValues] = useState({
        account: 'demo-user',
        email: 'demo@example.com'
    });
    const [invalidInfo, setInvalidInfo] = useState(null);

    return (
        <Form onChange={(data, errors) => {
            setValues(data);
            setInvalidInfo(errors);
        }}>
            <Input
                name="account"
                value={values.account}
                require
                minLength={3}
                maxLength={16}
            />
            <Input
                name="email"
                value={values.email}
                require
                pattern={/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/}
                patternInvalidMsg="请输入有效的邮箱地址"
            />
            <Button
                name="submitAction"
                type="primary"
                disabled={Boolean(invalidInfo)}
                onSubmit={data => console.log(data)}
            >
                提交表单
            </Button>
        </Form>
    );
}`
    }
];

export default class FormDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.ComponentMeta = getComponentMeta('form');
        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Form 表单';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>
                    Form 负责发现带 name 的字段、聚合字段值与校验状态，并将统一的数据交给变化回调或提交按钮。
                </p>
                <p>
                    它不渲染原生 form 标签，也不会自动发送请求；数据持久化、接口调用与提交成功状态应由业务层处理。
                </p>
            </div>
        );
    }
}
