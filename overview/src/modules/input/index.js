import React, { Component, useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { Input, SearchInput, NumberInput, Textarea } from 'xhm-ui';

// import codePieces from './codePieces';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '输入值',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'placeholder',
        desc: 'PlaceHolder',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'require',
        desc: `标识是否必填`,
        instancetType: 'Boolen',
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
        desc: `正则匹配约定`,
        instancetType: 'String 或 RegExp 对象',
        codeExamples: ``
    },
    {
        propsName: 'invalid',
        desc: `主动控制invaild状态`,
        instancetType: 'Boolean',
        codeExamples: ``
    },
    {
        propsName: 'invalidMsg',
        desc: `主动控制invaild状态描述信息`,
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'disabled',
        desc: 'Disable 状态',
        instancetType: 'Boolen',
        codeExamples: ``,
        todo: true
    },
    {
        propsName: 'onEnter',
        desc: '回车按键事件',
        instancetType: 'Function',
        codeExamples: `function (value) {}`
    },
    {
        propsName: 'onChange',
        desc: 'Change事件',
        instancetType: 'Function',
        codeExamples: `function (value, invalidInfo) {}`
    },
    {
        propsName: 'style',
        desc: 'Style',
        instancetType: 'Object',
        codeExamples: `针对Input最外层DOM的InlineStyle定制`
    },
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
    return (
        <div style={{ textAlign: 'center' }}>
            <div style={{ paddingBottom: '20px' }}>
                <Input
                    placeholder="Input Something"
                    require
                    onChange={value =>
                        (document.getElementById('J_valueReceiver').innerHTML = value)
                    }
                ></Input>
            </div>
            <div>
                Value: <span id="J_valueReceiver"></span>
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
    return (
        <div style={{ textAlign: 'center' }}>
            <Input
                debounce={true}
                onEnter={value =>
                    (document.getElementById('J_enterValueReceiver').innerHTML = value)
                }
            ></Input>
            <div style={{ paddingBottom: '20px' }}></div>
            <div>
                Value: <span id="J_enterValueReceiver"></span>
            </div>
        </div>
    );
};

const SearchInputDemo = function (props) {
    return (
        <div style={{ textAlign: 'center' }}>
            <SearchInput
                debounce={true}
                onChange={value =>
                    (document.getElementById('J_searchValueReceiver').innerHTML = value)
                }
            ></SearchInput>
            <div style={{ paddingBottom: '20px' }}></div>
            <div>
                Value: <span id="J_searchValueReceiver"></span>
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
        return (<div style={{ textAlign: 'center' }}>
            <div style={{ paddingBottom: '20px' }}>
                <Input
                    placeholder="Input Something"
                    require
                    onChange={value => (document.getElementById('J_valueReceiver').innerHTML = value)}
                ></Input>
            </div>
            <div>Value: <span id="J_valueReceiver"></span></div>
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
        info: '提供搜索输入框样式， 以及节流控制',
        codeTxt: `function (props) {
        return <div style={{ textAlign: 'center' }}>
            <SearchInput
                debounce={true}
                onChange={value => (document.getElementById('J_searchValueReceiver').innerHTML = value)}
            ></SearchInput>
            <div style={{paddingBottom: '20px'}}></div>
            <div>Value: <span id="J_searchValueReceiver"></span></div>
        </div>;
    }`
    },
    {
        title: 'onEnter 事件触发',
        component: <EnterEventDemo />,
        info: '触发Enter回车按键事件的快捷方法',
        codeTxt: `
        const EnterEventDemo = function (props) {
            return (
                <div style={{ textAlign: 'center' }}>
                    <Input
                        debounce={true}
                        onEnter={value =>
                            (document.getElementById('J_enterValueReceiver').innerHTML = value)
                        }
                    ></Input>
                    <div style={{ paddingBottom: '20px' }}></div>
                    <div>
                        Value: <span id="J_enterValueReceiver"></span>
                    </div>
                </div>
            );
        };`
    },
    {
        title: 'Textarea',
        component: <Textarea maxLength={250} style={{ width: "400px", height: "120px" }} placeholder={'最多250个字符，支持中英文、数字及符号'} />,
        info: 'Textarea 组件继承自Input， 所以Input的属性功能都可用',
        codeTxt: `<Textarea maxLength={250} style={{ width: "400px", height: "120px" }} placeholder={'最多250个字符，支持中英文、数字及符号'} />`
    }
];

export default class InputDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Input -- CCUI 输入框 组件';

        this.SampleList = SampleList;
    }

    // render () {
    //     return <Textarea maxLength={250} style={{ width: "400px", height: "120px" }} placeholder={'最多250个字符，支持中英文、数字及符号'} />
    //
    // }

    renderPageComments() {
        return (
            <div>
                <div>Input 组件 输入框</div>
            </div>
        );
    }
}
