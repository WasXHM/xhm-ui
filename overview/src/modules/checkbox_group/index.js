import React, { Component } from 'react';

import DemoPage from './../../components/DemoPage';

import { Checkbox, CheckboxGroup, Form } from 'xhm-ui';

import codePieces from './codePieces';
import 七分甜 from './../../assets/images/7.jpeg';
import 奈雪 from './../../assets/images/snow.jpeg';
import 桂源铺 from './../../assets/images/桂源铺.png';
import boboChicken from './../../assets/images/boboChicken.png';
import fish from './../../assets/images/fish.png';

const ImgSrcMap = {
    七分甜,
    奈雪,
    桂源铺,
    boboChicken,
    fish
};

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '内部被选中的checkbox value的数组',
        instancetType: 'Array'
    },
    {
        propsName: 'disabled',
        desc: '不可用状态',
        instancetType: 'Boolean',
        codeExamples: ``,
        todo: true
    },
    {
        propsName: 'onChange',
        desc: 'Change事件, 传入参数为当前被选中的checkbox value的数组',
        instancetType: 'Function',
        codeExamples: `function (selectedValues) {}`
    }
];

class Demo1 extends Component {
    constructor(props) {
        super(props);

        this.foodList = [
            {
                key: 'boboChicken',
                name: '钵钵鸡'
            },
            {
                key: 'fish',
                name: '烤鱼'
            }
        ];

        this.milkTeaList = ['七分甜', '奈雪', '桂源铺'];

        this.state = {
            selectedFoods: ['fish'],
            selectedTeas: ['奈雪']
        };

        this.selectedChanged = this.selectedChanged.bind(this);
        this.selectedTeasChanged = this.selectedTeasChanged.bind(this);
    }

    selectedChanged(value) {
        this.setState({ selectedFoods: value });
    }
    selectedTeasChanged(value) {
        this.setState({ selectedTeas: value });
    }

    render() {
        return (
            <div>
                <div>
                    <span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                    <CheckboxGroup
                        options={this.foodList}
                        value={this.state.selectedFoods}
                        onChange={this.selectedChanged}
                    ></CheckboxGroup>
                </div>
                <div>
                    <span style={{ fontWeight: 600 }}>吃： </span>
                    {this.foodList
                        .filter(data => this.state.selectedFoods.indexOf(data.key) > -1)
                        .map(data => data.name)
                        .join(' 和 ')}
                    <span style={{ fontWeight: 600 }}> 吧</span>
                </div>

                <div style={{ marginTop: '10px' }}>
                    <span style={{ fontWeight: 600 }}>那下午喝什么： </span>
                    <CheckboxGroup
                        options={this.milkTeaList}
                        value={this.state.selectedTeas}
                        onChange={this.selectedTeasChanged}
                    ></CheckboxGroup>
                </div>
                <div>
                    <span style={{ fontWeight: 600 }}>就喝： </span>
                    {this.milkTeaList
                        .filter(data => this.state.selectedTeas.indexOf(data) > -1)
                        .join(' 和 ')}
                    <span style={{ fontWeight: 600 }}> 呐</span>
                </div>
            </div>
        );
    }
}

class Demo2 extends Component {
    constructor(props) {
        super(props);

        this.foodList = [
            {
                key: 'boboChicken',
                name: '钵钵鸡'
            },
            {
                key: 'fish',
                name: '烤鱼'
            }
        ];

        this.milkTeaList = ['七分甜', '奈雪', '桂源铺'];

        this.imgSrcMap = ImgSrcMap;

        this.state = {
            selectedFoods: ['fish'],
            selectedTeas: ['奈雪']
        };

        this.selectedChanged = this.selectedChanged.bind(this);
        this.selectedTeasChanged = this.selectedTeasChanged.bind(this);
    }

    selectedChanged(value) {
        this.setState({ selectedFoods: value });
    }
    selectedTeasChanged(value) {
        this.setState({ selectedTeas: value });
    }

    render() {
        return (
            <div>
                <div>
                    <span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                    <CheckboxGroup value={this.state.selectedFoods} onChange={this.selectedChanged}>
                        {this.foodList.map((food, index) => (
                            <span key={food.key}>
                                <Checkbox value={food.key + index}>
                                    <img
                                        className=""
                                        style={{
                                            width: '130px',
                                            height: '80px',
                                            cursor: 'pointer',
                                            borderRadius: '4px'
                                        }}
                                        src={this.imgSrcMap[food.key]}
                                    ></img>
                                </Checkbox>
                            </span>
                        ))}
                    </CheckboxGroup>
                </div>
                <div>
                    <span style={{ fontWeight: 600 }}>吃： </span>
                    {this.foodList
                        .filter(data => this.state.selectedFoods.indexOf(data.key) > -1)
                        .map(data => data.name)
                        .join(' 和 ')}
                    <span style={{ fontWeight: 600 }}> 吧</span>
                </div>

                <div style={{ marginTop: '10px' }}>
                    <span style={{ fontWeight: 600 }}>那下午喝什么： </span>
                    <CheckboxGroup
                        value={this.state.selectedTeas}
                        onChange={this.selectedTeasChanged}
                    >
                        {this.milkTeaList.map(milkTea => (
                            <span key={milkTea}>
                                <Checkbox value={milkTea}>
                                    <img
                                        className=""
                                        style={{
                                            width: '80px',
                                            height: '80px',
                                            cursor: 'pointer',
                                            borderRadius: '60%'
                                        }}
                                        src={this.imgSrcMap[milkTea]}
                                    ></img>
                                </Checkbox>
                            </span>
                        ))}
                    </CheckboxGroup>
                </div>
                <div>
                    <span style={{ fontWeight: 600 }}>就喝： </span>
                    {this.milkTeaList
                        .filter(data => this.state.selectedTeas.indexOf(data) > -1)
                        .join(' 和 ')}
                    <span style={{ fontWeight: 600 }}> 呐</span>
                </div>
            </div>
        );
    }
}

const SampleList = [
    {
        title: 'Options 属性数据数据源模式',
        component: <Demo1 />,
        info: `options属性接收数据源自动创建内部checkbox组件集合， 支持的数据源类型格式如下： [... { key: 'boboChicken', name: '钵钵鸡' } ...], [ '七分甜', '奈雪', '桂源铺' ] 同样支持一些更复杂的数据格式， 后续逐步放开(或抽象成 通用dataSource 类)`,
        codeTxt: codePieces.demo1
    },
    {
        title: '子组件独立渲染模式',
        component: <Demo2 />,
        info: `checkbox 组件渲染独立于容器， 可最大程度定制子组件排布方式， 但凡出现在 CheckboxGroup 中的 Checkbox 都会被注册内置的change事件， 触发单个Checkbox状态变化 同样会触发 Group 组件状态 onChange `,
        codeTxt: codePieces.demo2
    },
    {
        title: 'Disabled - 禁用 ( TODO )',
        component: (
            <CheckboxGroup disabled>
                <Checkbox>钵钵鸡已售罄</Checkbox>
            </CheckboxGroup>
        ),
        info: '禁用状态',
        codeTxt: `<Checkbox disabled>钵钵鸡已售罄</Checkbox>`
    }
];

export default class CheckboxDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'CheckboxGroup -- CCUI 选择框分组统一管理 组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>CheckboxGroup 组件 选择框容器</div>
            </div>
        );
    }
}
