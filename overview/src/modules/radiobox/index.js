import React, { Component, useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { Form, Button, Radiobox, RadioboxGroup } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'selected',
        desc: '是否选中',
        instancetType: 'Boolean',
        codeExamples: ``
    },
    {
        propsName: 'disabled',
        desc: '禁用状态',
        instancetType: 'Boolean',
        codeExamples: ``
    },
    {
        propsName: 'value',
        desc: `选择值内容, 可配合RadioboxGroup使用`,
        instancetType: 'Any',
        codeExamples: ``
    },
    {
        propsName: 'onChange',
        desc: 'Change事件, 传入参数为当前是否选中',
        instancetType: 'Function',
        codeExamples: `function (selectedDateTime) {}`
    }
];

const Demo = function (props) {
    let [selected, setSelected] = useState(true);
    return (
        <div>
            <Radiobox
                selected={selected}
                onSelect={function () {
                    setSelected(true);
                }}
            >
                SomeThingInner
            </Radiobox>
            <Button
                onClick={function () {
                    setSelected(!selected);
                }}
            >
                ChangeFromOutSide
            </Button>
        </div>
    );
};

const WithForm = function (props) {
    let [selected, setSelected] = useState();
    let [formData, setFormData] = useState();

    return (
        <div>
            <div>
                <Form
                    onChange={function (data) {
                        console.log(data);
                        setFormData(data);
                    }}
                >
                    <Radiobox name="dYLM" value={'doYouLoveMe'}>
                        Do You Love Me
                    </Radiobox>
                </Form>
            </div>
            <div>FORM DATA： {JSON.stringify(formData)}</div>
        </div>
    );
};

const RadioboxGroupDemo = function (props) {
    let [value, setValue] = useState();
    let [flag, setFlag] = useState();

    return (
        <div>
            <Form
                onChange={function (data) {
                    console.log(data);
                    // setFormData(data);
                }}
            >
                <RadioboxGroup
                    value={value}
                    onChange={function (newValue) {
                        setValue(newValue);
                    }}
                >
                    <Radiobox value="ID Mapping规则">ID Mapping规则</Radiobox>
                    <Radiobox value="强账号规则">强账号规则</Radiobox>
                </RadioboxGroup>
            </Form>

            <div>{value}</div>
            <div>
                <span onClick={setFlag}>FORCE UPDATE</span>
            </div>
        </div>
    );
};

const SampleList = [
    {
        title: '默认 一个Radiobox',
        component: <Demo />,
        info: '单独存在的一个 Radiobox 选中行为无法通过自身点击功能逆转。 但selected 属性本身支持双向绑定， 可外部传入新值控制。 如果希望通过自身点击逆转， 推荐使用 Checkbox ',
        codeTxt: `
function (props) {
    let [selected, setSelected] = useState(true);
    return (
        <div>
            <Radiobox selected={selected} onSelect={function () { setSelected(true); }}>SomeThingInner</Radiobox>
            <Button onClick={function () { setSelected(!selected) }}>ChangeFromOutSide</Button>
        </div>
    );
}
`
    },
    {
        title: '配合 Form 使用',
        component: <WithForm />,
        info: ''
    },
    {
        title: 'RadioboxGroup',
        component: <RadioboxGroupDemo />,
        info: '',
        codeTxt: ``
    }
];

export default class RadioboxDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Radiobox -- CCUI 单选圆圈';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>Radiobox 单选小圆圈</div>
                <div>
                    绝大部分场景下 Radiobox 需要按分组提供， 分组中的 Radiobox 选中状态互斥。
                    单独存在 或 分组中只存在一个 的 Radiobox 比较少见， 因为不存在其他选项，
                    无法触发互斥交互， 故而选中行为不可逆。
                </div>
            </div>
        );
    }
}
