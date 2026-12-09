import React, { Component } from 'react';

import DemoPage from './../../components/DemoPage';

import { Checkbox, CheckboxGenerator, CheckboxGroup } from 'xhm-ui';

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
        propsName: 'CheckboxGroup.options',
        desc: '数据源模式的选项集合。支持字符串、数字，或包含 value/key、label/name、disabled 的对象。',
        instancetType: 'Array',
        codeExamples: `[{ value: 'design', label: '设计' }]`
    },
    {
        propsName: 'CheckboxGroup.value',
        desc: '当前选中的 Checkbox value 数组；传入新数组可同步更新两种渲染模式的选中状态。',
        instancetType: 'Array',
        codeExamples: `['design', 'develop']`
    },
    {
        propsName: 'CheckboxGroup.onChange',
        desc: '任一选项变化时触发，接收当前选中的 value 数组。',
        instancetType: 'Function',
        codeExamples: `function (selectedValues) {}`
    },
    {
        propsName: 'CheckboxGroup.valueGetter',
        desc: '数据源模式下自定义选项值的读取方式。',
        instancetType: 'Function',
        codeExamples: `option => option.id`
    },
    {
        propsName: 'CheckboxGroup.labelGetter',
        desc: '数据源模式下自定义选项文案的读取方式。',
        instancetType: 'Function',
        codeExamples: `option => option.title`
    },
    {
        propsName: 'CheckboxGroup.disabledGetter',
        desc: '数据源模式下自定义禁用状态的读取方式。',
        instancetType: 'Function',
        codeExamples: `option => option.locked`
    },
    {
        propsName: 'CheckboxGroup.children',
        desc: '子组件模式下声明的 Checkbox 节点；每一项应提供唯一 value。',
        instancetType: 'ReactNode',
        codeExamples: `<Checkbox value="design">设计</Checkbox>`
    },
    {
        propsName: 'CheckboxGenerator(options, value)',
        desc: '创建一组共享选择状态的 Checkbox。options 需要是含唯一 value 的对象数组，value 用于设置初始选中项；建议在模块或组件实例初始化阶段只创建一次。',
        instancetType: 'Function',
        codeExamples: `CheckboxGenerator(options, ['develop'])`
    },
    {
        propsName: 'Generator.AllCheckbox',
        desc: '生成的全选组件。onChange 接收 (selected, null)，会同步更新同一生成器中的全部选项。',
        instancetType: 'ReactComponent',
        codeExamples: `<AllCheckbox>全选</AllCheckbox>`
    },
    {
        propsName: 'Generator.Checkbox',
        desc: '生成的单项组件。必须传入 options 中存在的 value；onChange 接收 (selected, value)。',
        instancetType: 'ReactComponent',
        codeExamples: `<GeneratedCheckbox value="develop">开发</GeneratedCheckbox>`
    },
    {
        propsName: 'Generator.observer',
        desc: '生成器返回的集合服务；getStatus() 可读取 all、indeterminate、allNot 与 selectedData。',
        instancetType: 'CheckboxCollectionService',
        codeExamples: `observer.getStatus().selectedData`
    }
];

const generatorOptions = [
    { value: 'design', label: '交互设计' },
    { value: 'develop', label: '组件开发' },
    { value: 'verify', label: '回归验证' }
];

const {
    AllCheckbox: GeneratedAllCheckbox,
    Checkbox: GeneratedCheckbox,
    observer: generatedCheckboxObserver
} = CheckboxGenerator(generatorOptions, ['develop']);

class CheckboxGeneratorDemo extends Component {
    constructor(props) {
        super(props);

        this.state = {
            selectedValues: generatedCheckboxObserver.getStatus().selectedData
        };
        this.handleChange = this.handleChange.bind(this);
    }

    handleChange() {
        this.setState({
            selectedValues: generatedCheckboxObserver.getStatus().selectedData
        });
    }

    render() {
        const selectedLabels = generatorOptions
            .filter(option => this.state.selectedValues.indexOf(option.value) > -1)
            .map(option => option.label);

        return (
            <div className="docs-demo-stack">
                <div>
                    <GeneratedAllCheckbox onChange={this.handleChange}>全选任务</GeneratedAllCheckbox>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                    {generatorOptions.map(option => (
                        <GeneratedCheckbox
                            value={option.value}
                            onChange={this.handleChange}
                            key={option.value}
                        >
                            {option.label}
                        </GeneratedCheckbox>
                    ))}
                </div>
                <div className="docs-demo-output" style={{ marginTop: 14, color: '#454b54' }}>
                    当前选择：{selectedLabels.join('、') || '暂无'}
                </div>
            </div>
        );
    }
}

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
            <div className="docs-demo-stack">
                <div>
                    <span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                    <CheckboxGroup
                        options={this.foodList}
                        value={this.state.selectedFoods}
                        onChange={this.selectedChanged}
                    ></CheckboxGroup>
                </div>
                <div className="docs-demo-output">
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
                <div className="docs-demo-output">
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
            <div className="docs-demo-stack">
                <div>
                    <span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                    <CheckboxGroup value={this.state.selectedFoods} onChange={this.selectedChanged}>
                        {this.foodList.map(food => (
                            <span key={food.key}>
                                <Checkbox value={food.key}>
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
                <div className="docs-demo-output">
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
                <div className="docs-demo-output">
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
        title: 'Options 数据源模式',
        component: <Demo1 />,
        info: '传入 options 后，CheckboxGroup 会自动生成选项。字符串和数字直接作为 label、value；对象默认读取 value/key 与 label/name，也可用 getter 自定义字段。',
        codeTxt: codePieces.demo1
    },
    {
        title: '子组件独立渲染模式',
        component: <Demo2 />,
        info: '直接提供 Checkbox 子组件可以自由安排内容与布局。每个 Checkbox 的 value 会被容器收集，单项变化后统一触发 CheckboxGroup.onChange。',
        codeTxt: codePieces.demo2
    },
    {
        title: '逐项禁用',
        component: (
            <CheckboxGroup>
                <Checkbox value="archived" disabled>已归档选项</Checkbox>
                <Checkbox value="available">可用选项</Checkbox>
            </CheckboxGroup>
        ),
        info: '子组件模式在具体 Checkbox 上设置 disabled；数据源模式可在选项对象中声明 disabled，或提供 disabledGetter。',
        codeTxt: `<CheckboxGroup>
  <Checkbox value="archived" disabled>已归档选项</Checkbox>
  <Checkbox value="available">可用选项</Checkbox>
</CheckboxGroup>`
    },
    {
        title: 'CheckboxGenerator 全选联动',
        component: <CheckboxGeneratorDemo />,
        info: 'CheckboxGenerator 为固定选项集合创建共享 observer、全选组件和单项组件。生成器应保持稳定，不要在每次 render 中重复创建。',
        codeTxt: `const options = [
  { value: 'design', label: '交互设计' },
  { value: 'develop', label: '组件开发' },
  { value: 'verify', label: '回归验证' }
];

const { AllCheckbox, Checkbox: GeneratedCheckbox, observer } =
  CheckboxGenerator(options, ['develop']);

function handleChange() {
  const selectedValues = observer.getStatus().selectedData;
  console.log(selectedValues);
}

<AllCheckbox onChange={handleChange}>全选任务</AllCheckbox>
{options.map(option => (
  <GeneratedCheckbox
    key={option.value}
    value={option.value}
    onChange={handleChange}
  >
    {option.label}
  </GeneratedCheckbox>
))}`
    }
];

export default class CheckboxDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'CheckboxGroup 选择框分组';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>
                    CheckboxGroup 用数组统一管理一组 Checkbox，既支持 options 数据源，也支持直接组合子组件。
                    前者适合标准列表，后者适合图片、说明文字等自定义内容。
                </p>
                <p>
                    <code>CheckboxGenerator</code> 是同一家族的观察者模式工具，适合需要“全选 / 半选 / 单项”
                    联动且选项集合固定的场景。
                </p>
            </div>
        );
    }
}
