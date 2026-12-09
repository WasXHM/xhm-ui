import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';

import DemoPage from './../../components/DemoPage';

import { Checkbox, CheckboxGroup, Form } from 'xhm-ui';

import LocalBoboChickenImg from './../../assets/images/boboChicken.png';
import LocalFishImg from './../../assets/images/fish.png';

const PropsInfoList = [
    {
        propsName: 'selected',
        desc: '是否选中',
        instancetType: 'Boolean',
        codeExamples: ``
    },
    {
        propsName: 'value',
        desc: '选中标识值 - 这个属性虽不必须， 但很重要，很重要',
        instancetType: 'String',
        codeExamples: `结合Form或CheckboxGroup使用， 标识容器组件中管理对象的Key`
    },
    {
        propsName: 'disabled',
        desc: '不可用状态',
        instancetType: 'Boolean',
        codeExamples: ``
    },
    {
        propsName: 'onChange',
        desc: 'Change事件, 传入参数为当前状态是否选中',
        instancetType: 'Function',
        codeExamples: `function (selected) {}`
    }
];

class Demo extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.boboChicken = true;
        this.state.fish = false;
    }

    selectedChanged(food, selected) {
        this.setState({ [food]: selected });
    }

    render() {
        return (
            <div className="docs-demo-stack">
                <div className="docs-demo-form-cp">
                    <span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                    <Checkbox
                        selected={this.state.boboChicken}
                        onChange={selected => this.selectedChanged('boboChicken', selected)}
                    >
                        钵钵鸡
                    </Checkbox>
                    <Checkbox
                        selected={this.state.fish}
                        onChange={selected => this.selectedChanged('fish', selected)}
                    >
                        烤鱼
                    </Checkbox>
                </div>
                <div className="docs-demo-output">
                    <span style={{ fontWeight: 600 }}>就吃： </span>
                    {[
                        { key: 'boboChicken', name: '钵钵鸡' },
                        { key: 'fish', name: '烤鱼' }
                    ]
                        .filter(data => this.state[data.key])
                        .map(data => data.name)
                        .join(' 和 ')}
                </div>
            </div>
        );
    }
}

class CustomContentDemo extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.boboChicken = true;
        this.state.fish = false;
    }

    selectedChanged(food, selected) {
        this.setState({ [food]: selected });
    }

    render() {
        return (
            <div className="docs-demo-stack">
                <div className="docs-demo-form-cp">
                    <span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                    <Checkbox
                        selected={this.state.boboChicken}
                        onChange={selected => this.selectedChanged('boboChicken', selected)}
                    >
                        <img
                            className=""
                            style={{
                                width: '130px',
                                height: '80px',
                                cursor: 'pointer',
                                borderRadius: '4px'
                            }}
                            src={LocalBoboChickenImg}
                        ></img>
                    </Checkbox>
                    <Checkbox
                        selected={this.state.fish}
                        onChange={selected => this.selectedChanged('fish', selected)}
                    >
                        <img
                            className=""
                            style={{
                                width: '130px',
                                height: '80px',
                                cursor: 'pointer',
                                borderRadius: '4px'
                            }}
                            src={LocalFishImg}
                        ></img>
                    </Checkbox>
                </div>
                <div className="docs-demo-output">
                    <span style={{ fontWeight: 600 }}>就吃： </span>
                    {[
                        { key: 'boboChicken', name: '钵钵鸡' },
                        { key: 'fish', name: '烤鱼' }
                    ]
                        .filter(data => this.state[data.key])
                        .map(data => data.name)
                        .join(' 和 ')}
                </div>
            </div>
        );
    }
}

class WithGroupDemo extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.foods = ['boboChicken'];
        this.selectedChanged = this.selectedChanged.bind(this);
    }

    selectedChanged(selectedValues) {
        this.setState({ foods: selectedValues });
    }

    render() {
        return (
            <div className="docs-demo-stack">
                <div className="docs-demo-form-cp">
                    <span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                    <CheckboxGroup value={this.state.foods} onChange={this.selectedChanged}>
                        <Checkbox value={'boboChicken'}>钵钵鸡</Checkbox>
                        <Checkbox value={'fish'}>烤鱼</Checkbox>
                    </CheckboxGroup>
                </div>
                <div className="docs-demo-output">
                    <span style={{ fontWeight: 600 }}>就吃： </span>
                    {[
                        { key: 'boboChicken', name: '钵钵鸡' },
                        { key: 'fish', name: '烤鱼' }
                    ]
                        .filter(data => this.state.foods.indexOf(data.key) > -1)
                        .map(data => data.name)
                        .join(' 和 ')}
                </div>
            </div>
        );
    }
}

class WithFormDemo extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.formData = {
            boboChicken: true,
            fish: false
        };
        this.onFormChanged = this.onFormChanged.bind(this);
    }

    onFormChanged(formData) {
        console.log(formData);
        this.setState({ formData: formData });
    }

    render() {
        return (
            <div className="docs-demo-stack">
                <Form onChange={this.onFormChanged}>
                    <div className="docs-demo-form-cp">
                        <span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                        <Checkbox value={'boboChicken'} selected={this.state.formData.boboChicken}>
                            钵钵鸡
                        </Checkbox>
                        <Checkbox value={'fish'} selected={this.state.formData.fish}>
                            烤鱼
                        </Checkbox>
                    </div>
                    <div className="docs-demo-output">
                        <span style={{ fontWeight: 600 }}>FORM 表单对象： </span>{' '}
                        {JSON.stringify(this.state.formData)}
                    </div>
                </Form>
            </div>
        );
    }
}

const SampleList = [
    {
        title: '默认',
        component: <Demo />,
        info: '常规使用方式',
        codeTxt: `class Demo extends Component {
        constructor (props) {
            super(props);

            this.state = {};
            this.state.boboChicken = true;
            this.state.fish = false;
        }

        selectedChanged (food, selected) {
            this.setState({ [food]: selected });
        }

        render () {
            return (
                <div>
                    <div><span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                        <Checkbox
                            selected={this.state.boboChicken}
                            onChange={(selected) => this.selectedChanged('boboChicken', selected)}
                        >钵钵鸡</Checkbox>
                        <Checkbox
                            selected={this.state.fish}
                            onChange={(selected) => this.selectedChanged('fish', selected)}
                        >烤鱼</Checkbox>
                    </div>
                    <div><span style={{ fontWeight: 600 }}>就吃： </span>
                        { [{ key: 'boboChicken', name: '钵钵鸡' }, { key: 'fish', name: '烤鱼' }].filter(data => this.state[data.key]).map(data => data.name).join(' 和 ') }
                    </div>
                </div>
            );
        }
    }`
    },
    {
        title: '定制Checkbox内容组件',
        component: <CustomContentDemo />,
        info: 'Checkbox 内部组件可定制',
        codeTxt: `class CustomContentDemo extends Component {
        constructor (props) {
            super(props);

            this.state = {};
            this.state.boboChicken = true;
            this.state.fish = false;
        }

        selectedChanged (food, selected) {
            this.setState({ [food]: selected });
        }

        render () {
            return (
                <div>
                    <div><span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                        <Checkbox
                            selected={this.state.boboChicken}
                            onChange={(selected) => this.selectedChanged('boboChicken', selected)}
                        ><img className="" style={ { width: '130px', height: '80px', cursor: 'pointer', borderRadius: '4px' } } src={'./../../assets/images/boboChicken.png'}></img></Checkbox>
                        <Checkbox
                            selected={this.state.fish}
                            onChange={(selected) => this.selectedChanged('fish', selected)}
                        ><img className="" style={ { width: '130px', height: '80px', cursor: 'pointer', borderRadius: '4px' } } src={'./../../assets/images/fish.png'}></img></Checkbox>
                    </div>
                    <div><span style={{ fontWeight: 600 }}>就吃： </span>
                        { [{ key: 'boboChicken', name: '钵钵鸡' }, { key: 'fish', name: '烤鱼' }].filter(data => this.state[data.key]).map(data => data.name).join(' 和 ') }
                    </div>
                </div>
            );
        }
    }`
    },
    {
        title: '结合 CheckboxGroup',
        component: <WithGroupDemo />,
        info: (
            <div>
                CheckboxGroup 会管理自身自组件中的 Checkbox 组件， 通过Checkbox 组件的 value 值
                将的选中状态以数组的方式组织。
                <NavLink
                    style={{ fontSize: '12px', textDecoration: 'none' }}
                    to={'/checkbox_group'}
                >
                    <span>CheckboxGroup -></span>
                </NavLink>
            </div>
        ),
        codeTxt: `class WithGroupDemo extends Component {
        constructor (props) {
            super(props);

            this.state = {};
            this.state.foods = ['boboChicken'];
            this.selectedChanged = this.selectedChanged.bind(this);
        }

        selectedChanged (selectedValues) {
            this.setState({ foods: selectedValues });
        }

        render () {
            return (
                <div>
                    <div><span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                        <CheckboxGroup
                            value={this.state.foods}
                            onChange={this.selectedChanged}
                        >
                            <Checkbox value={'boboChicken'}>钵钵鸡</Checkbox>
                            <Checkbox value={'fish'}>烤鱼</Checkbox>
                        </CheckboxGroup>
                    </div>
                    <div><span style={{ fontWeight: 600 }}>就吃： </span>
                        { [{ key: 'boboChicken', name: '钵钵鸡' }, { key: 'fish', name: '烤鱼' }].filter(data => (this.state.foods.indexOf(data.key) > -1)).map(data => data.name).join(' 和 ') }
                    </div>
                </div>
            );
        }
    }`
    },
    {
        title: '结合 Form',
        component: <WithFormDemo />,
        info: 'Checkbox 作为常规Form表单组件， 处于Form组件中的时候， 会在Form中注册name/value字段， change事件同样会透传到Form组件， 触发Form onChange',
        codeTxt: `class WithFormDemo extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.formData = {
            boboChicken: true,
            fish: false
        };
        this.onFormChanged = this.onFormChanged.bind(this);
    }

    onFormChanged(formData) {
        console.log(formData);
        this.setState({ formData: formData });
    }

    render() {
        return (
            <div className="docs-demo-stack">
                <Form onChange={this.onFormChanged}>
                    <div className="docs-demo-form-cp">
                        <span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                        <Checkbox value={'boboChicken'} selected={this.state.formData.boboChicken}>
                            钵钵鸡
                        </Checkbox>
                        <Checkbox value={'fish'} selected={this.state.formData.fish}>
                            烤鱼
                        </Checkbox>
                    </div>
                    <div className="docs-demo-output">
                        <span style={{ fontWeight: 600 }}>FORM 表单对象： </span>{' '}
                        {JSON.stringify(this.state.formData)}
                    </div>
                </Form>
            </div>
        );
    }
}`
    },
    {
        title: 'Disabled - 禁用',
        component: <Checkbox disabled>钵钵鸡已售罄</Checkbox>,
        info: '禁用状态',
        codeTxt: `<Checkbox disabled>钵钵鸡已售罄</Checkbox>`
    }
];

export default class CheckboxDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Checkbox 选择框';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>Checkbox 组件 选择框</div>
            </div>
        );
    }
}
