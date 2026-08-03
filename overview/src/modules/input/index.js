import React, { Component, useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { Input, SearchInput, NumberInput, Textarea } from 'xhm-ui';

// import codePieces from './codePieces';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '输入值。传入新值时会同步组件内部状态，推荐配合 onChange 受控使用。',
        instancetType: 'String',
        codeExamples: `''`
    },
    {
        propsName: 'placeholder',
        desc: '输入为空时的提示文案。SearchInput 未传时使用内置搜索文案。',
        instancetType: 'String',
        codeExamples: `''`
    },
    {
        propsName: 'require',
        desc: `是否启用非空校验。`,
        instancetType: 'Boolean',
        codeExamples: `默认 false`
    },
    {
        propsName: 'maxLength',
        desc: `最大字符数量`,
        instancetType: 'Number',
        codeExamples: ``
    },
    {
        propsName: 'minLength',
        desc: `最小字符数量`,
        instancetType: 'Number',
        codeExamples: ``
    },
    {
        propsName: 'pattern',
        desc: `输入格式校验规则。字符串会被转换为 RegExp。`,
        instancetType: 'String | RegExp',
        codeExamples: `/^[a-z]+$/i`
    },
    {
        propsName: 'invalid',
        desc: `从外部主动控制校验失败状态。`,
        instancetType: 'Boolean',
        codeExamples: ``
    },
    {
        propsName: 'invalidMsg',
        desc: `必填校验或外部 invalid 状态的提示文案。`,
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'patternInvalidMsg',
        desc: 'pattern 或 NumberInput 数字格式校验失败时的提示文案。',
        instancetType: 'String',
        codeExamples: `'格式不符合'`
    },
    {
        propsName: 'disabled',
        desc: '禁用输入与变更事件。',
        instancetType: 'Boolean',
        codeExamples: `默认 false`
    },
    {
        propsName: 'readonly',
        desc: '将底层 input 设置为只读。',
        instancetType: 'Boolean',
        codeExamples: `默认 false`
    },
    {
        propsName: 'type',
        desc: '传给原生 input 的输入类型。需要数字格式校验时优先使用 NumberInput。',
        instancetType: 'String',
        codeExamples: `'text'`
    },
    {
        propsName: 'size',
        desc: '输入框尺寸类名。',
        instancetType: 'String',
        codeExamples: `'tiny' | undefined`
    },
    {
        propsName: 'autoFocus',
        desc: '组件挂载后聚焦底层输入框。',
        instancetType: 'Boolean',
        codeExamples: `默认 false`
    },
    {
        propsName: 'onEnter',
        desc: '回车按键事件',
        instancetType: 'Function',
        codeExamples: `function (value) {}`
    },
    {
        propsName: 'onChange',
        desc: '输入变化时触发，依次返回当前值和校验结果对象。',
        instancetType: 'Function',
        codeExamples: `function (value, invalidInfo) {}`
    },
    {
        propsName: 'onFocus / onBlur / onKeyPress',
        desc: '透传底层输入框的焦点与键盘事件。',
        instancetType: 'Function',
        codeExamples: `event => {}`
    },
    {
        propsName: 'SearchInput.debounce',
        desc: '开启后将 onChange 延迟约 400ms 触发。',
        instancetType: 'Boolean',
        codeExamples: `默认 false`
    },
    {
        propsName: 'Textarea.maxLength',
        desc: '除校验外还会在右下角展示当前字数与上限；Textarea 当前不完整继承 disabled、readonly。',
        instancetType: 'Number',
        codeExamples: `250`
    },
    {
        propsName: 'style',
        desc: '输入框最外层容器的行内样式。',
        instancetType: 'Object',
        codeExamples: `{ width: 240 }`
    }
];

const Demo1 = function (props) {
    return (
        <div style={{ textAlign: 'center' }}>
            <Input placeholder="Basic usage" type="number"></Input>
        </div>
    );
};

const RequireDemo = function (props) {
    return (
        <div style={{ textAlign: 'center', paddingBottom: '20px' }}>
            <Input placeholder="Input Something" require invalidMsg="必填"></Input>
        </div>
    );
};

const ChangeDemo = function (props) {
    const [value, setValue] = useState('');

    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{ paddingBottom: '20px' }}>
                <Input
                    placeholder="Input Something"
                    require
                    onChange={setValue}
                ></Input>
            </div>
            <div>
                Value: <span>{value || '—'}</span>
            </div>
        </div>
    );
};

const DisabledDemo = function (props) {
    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{ paddingBottom: '20px' }}>
                <Input
                    disabled
                    value="不可修改"
                ></Input>
            </div>
        </div>
    );
}

const MaxLengthMinLengthDemo = function (props) {
    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{ paddingBottom: '20px' }}>
                <Input placeholder="Input Something" require maxLength="10" minLength="2"></Input>
            </div>
        </div>
    );
};

const PatternDemo = function (props) {
    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{ paddingBottom: '20px' }}>
                <Input
                    placeholder="Input Something"
                    require
                    pattern={new RegExp("^[^\\\\:/?['*\\]]+$")}
                    patternInvalidMsg="不允许使用:/?\\*[]'等特殊字符"
                    style={{ width: '200px' }}
                ></Input>
            </div>
        </div>
    );
};

const NumberInputDemo = function (props) {
    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{ paddingBottom: '20px' }}>
                <NumberInput placeholder="Input Number" require ></NumberInput>
            </div>
        </div>
    );
};

const InvalidDemo = function (props) {
    let [invalid, setInvalid] = useState(true);
    let msg = '请输入“XHM”';

    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{ paddingBottom: '20px' }}>
                <Input
                    placeholder="Input Something"
                    require
                    invalid={invalid}
                    invalidMsg={msg}
                    onChange={function (value) {
                        setInvalid(!(value === 'XHM'));
                    }}
                    style={{ width: '200px' }}
                ></Input>
            </div>
        </div>
    );
};

const EnterEventDemo = function (props) {
    const [value, setValue] = useState('');

    return (
        <div style={{ textAlign: 'center' }}>
            <Input
                onEnter={setValue}
            ></Input>
            <div style={{ paddingBottom: '20px' }}></div>
            <div>
                最近提交： <span>{value || '输入内容后按 Enter'}</span>
            </div>
        </div>
    );
};

const SearchInputDemo = function (props) {
    const [value, setValue] = useState('');

    return (
        <div style={{ textAlign: 'center' }}>
            <SearchInput
                debounce={true}
                onChange={setValue}
            ></SearchInput>
            <div style={{ paddingBottom: '20px' }}></div>
            <div>
                Value: <span>{value || '—'}</span>
            </div>
        </div>
    );
};

// const SampleList = [{
//     title: 'Require 标识',
//     component: <RequireDemo />,
//     info: '标识是否必填',
//     codeTxt: `function (props) {
//     return <div style={{ textAlign: 'center', paddingBottom: '20px' }}>
//         <Input placeholder="Input Something" require invalidMsg="必填"></Input>
//     </div>;
// }`
// },]

const SampleList = [
    {
        title: '默认',
        component: <Demo1 />,
        info: '常规使用方式',
        codeTxt: `function (props) {
        return <Input placeholder="Basic usage"></Input>;
    }`
    },
    {
        title: 'Require 标识',
        component: <RequireDemo />,
        info: '标识是否必填',
        codeTxt: `function (props) {
        return <div style={{ textAlign: 'center', paddingBottom: '20px' }}>
            <Input placeholder="Input Something" require invalidMsg="必填"></Input>
        </div>;
    }`
    },
    {
        title: '禁用状态',
        component: <DisabledDemo />,
    },
    {
        title: 'Change事件',
        component: <ChangeDemo />,
        info: 'onChange 事件',
        codeTxt: `function (props) {
        const [value, setValue] = useState('');

        return (<div style={{ textAlign: 'center' }}>
            <div style={{ paddingBottom: '20px' }}>
                <Input
                    placeholder="Input Something"
                    require
                    onChange={setValue}
                ></Input>
            </div>
            <div>Value: <span>{value || '—'}</span></div>
        </div>)
    }`
    },
    {
        title: '输入字符数量校验',
        component: <MaxLengthMinLengthDemo />,
        info: '',
        codeTxt: `
        const MaxLengthMinLengthDemo = function (props) {
            return (
                <div style={{ textAlign: 'center' }}>
                    <div style={{ paddingBottom: '20px' }}>
                        <Input placeholder="Input Something" require maxLength="10" minLength="2"></Input>
                    </div>
                </div>
            );
        };
        `
    },
    {
        title: '正则校验',
        component: <PatternDemo />,
        info: '正则表达式校验input值合法',
        codeTxt: `
        const PatternDemo = function (props) {
            return (
                <div style={{ textAlign: 'center' }}>
                    <div style={{ paddingBottom: '20px' }}>
                        <Input
                            placeholder="Input Something"
                            require
                            pattern={new RegExp("^[^\\\\:\/\?\[\'\*\\]]+$")}
                            patternInvalidMsg="不允许使用:/?\\*[]'等特殊字符"
                        ></Input>
                    </div>
                </div>
            );
        }
        `
    },
    {
        title: 'Number Input',
        component: <NumberInputDemo />,
        info: '数字类型约束 input',
        codeTxt: `
        const NumberInputDemo = function (props) {
            return (
                <div style={{ textAlign: 'center' }}>
                    <div style={{ paddingBottom: '20px' }}>
                        <NumberInput placeholder="Input Number" require ></NumberInput>
                    </div>
                </div>
            );
        };
        `
    },
    {
        title: 'Invalid 状态双向绑定',
        component: <InvalidDemo />,
        info: 'Input 支持 外界输入属性控制 invalid 状态',
        codeTxt: `const InvalidDemo = function (props) {
            let [invalid, setInvalid] = useState(true);
            let msg = '请输入“XHM”';

            return (
                <div style={{ textAlign: 'center' }}>
                    <div style={{ paddingBottom: '20px' }}>
                        <Input
                            placeholder="Input Something"
                            require
                            invalid={invalid}
                            invalidMsg={msg}
                            onChange={function (value) {
                                setInvalid(!(value === 'XHM'));
                            }}
                            style={{ width: '200px' }}
                        ></Input>
                    </div>
                </div>
            );
        };`
    },
    {
        title: '搜索型输入框',
        component: <SearchInputDemo />,
        info: '提供搜索输入框样式；debounce 开启后，停止输入约 400ms 再触发 onChange。',
        codeTxt: `function (props) {
        const [value, setValue] = useState('');

        return <div style={{ textAlign: 'center' }}>
            <SearchInput
                debounce={true}
                onChange={setValue}
            ></SearchInput>
            <div style={{paddingBottom: '20px'}}></div>
            <div>Value: <span>{value || '—'}</span></div>
        </div>;
    }`
    },
    {
        title: 'onEnter 事件触发',
        component: <EnterEventDemo />,
        info: '触发Enter回车按键事件的快捷方法',
        codeTxt: `
        const EnterEventDemo = function (props) {
            const [value, setValue] = useState('');

            return (
                <div style={{ textAlign: 'center' }}>
                    <Input
                        onEnter={setValue}
                    ></Input>
                    <div style={{ paddingBottom: '20px' }}></div>
                    <div>
                        最近提交： <span>{value || '输入内容后按 Enter'}</span>
                    </div>
                </div>
            );
        };`
    },
    {
        title: 'Textarea',
        component: <Textarea maxLength={250} style={{ width: "400px", height: "120px" }} placeholder={'最多250个字符，支持中英文、数字及符号'} />,
        info: 'Textarea 复用 Input 的校验逻辑并展示字数；当前底层 textarea 尚未完整接入 disabled 与 readonly。',
        codeTxt: `<Textarea maxLength={250} style={{ width: "400px", height: "120px" }} placeholder={'最多250个字符，支持中英文、数字及符号'} />`
    }
];

export default class InputDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Input 输入框';

        this.SampleList = SampleList;
    }

    // render () {
    //     return <Textarea maxLength={250} style={{ width: "400px", height: "120px" }} placeholder={'最多250个字符，支持中英文、数字及符号'} />
    //
    // }

    renderPageComments() {
        return (
            <div>
                <p>Input 组件族覆盖普通文本、搜索、数字和多行输入，并统一提供长度、必填与正则校验。</p>
                <p>onChange 会同时返回值与校验信息；表单场景可直接交给 Form 聚合。</p>
            </div>
        );
    }
}
