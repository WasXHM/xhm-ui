import React, { Component } from 'react';
import { Tabs } from 'xhm-ui';

import DemoPage from './../../components/DemoPage';
import PropsTable from './../../components/PropsTable';
import SampleBox from './../../components/SampleBox';

import Demo1 from './demo1';
import ValueDemo from './valueDemo';
import DisabledDemo from './disabledDemo';
import Demo2 from './demo2';
import SearchDemo from './searchDemo';
import TreeDemo from './treeDemo';
import Demo3 from './demo3';
import Demo4 from './demo4';
import Demo5 from './demo5';
import LoadingDemo from './loadingDemo';
import IconDemo from './iconDemo';
import SuffixIconDemo from './suffixIconDemo';
import ToggleDemo from './toggleDemo';

import Playground from './playground';

import codePieces from './codePieces';


import Demo6 from './demo6';
import Demo7 from './demo7';
import Demo8 from './demo8';
import Demo9 from './demo9';
import Demo10 from './demo10';
import Demo11 from './demo11';
import Demo12 from './demo12';
import Demo13 from './demo13';
import Demo14 from './demo14';
import Demo15 from './demo15';
import Demo16 from './demo16';
import Demo17 from './demo17';
import Demo18 from './demo18';

const PropsInfoList = [
    {
        propsName: 'options',
        desc: '数据源, 数组类型, 内部元素 支持多种格式。',
        instancetType: 'Array',
        codeExamples: `Array[String]: 选中value与元素值本身关联，\r\nArray[{ value: String, label: String }]: 选中值与 value 字段关联， \r\nArray[{ id: String, name: String, parentId: String }]: 支持嵌套结构， 选中值与id字段关联`
    },
    {
        propsName: 'value',
        desc: '选中值',
        instancetType: 'String 或 Array[String] (多选模式下)',
        codeExamples: ``
    },
    {
        propsName: 'placeholder',
        desc: '就是 PLACEHOLDER',
        instancetType: 'String',
        codeExamples: `默认 "请选择"`
    },
    {
        propsName: 'disabled',
        desc: 'Disable 状态',
        instancetType: 'Boolen',
        codeExamples: ``
    },
    {
        propsName: 'search',
        desc: '是否显示搜索框， 默认不显示',
        instancetType: 'Boolean',
        codeExamples: `默认 false `
    },
    {
        propsName: 'multi',
        desc: '是否多选',
        instancetType: 'Boolean',
        codeExamples: `默认 false `
    },
    {
        propsName: 'checkStrictly',
        desc: '多选模式下， 嵌套结构数据源， 父子节点各自的选中是否需要相互关联',
        instancetType: 'Boolean',
        codeExamples: `默认 false - 关联父子选中动作 `
    },
    {
        propsName: 'bulk',
        desc: '多选模式下, 是否支持“全选/取消”选中操作, 默认隐藏',
        instancetType: 'Boolean',
        codeExamples: `默认 false `
    },
    {
        propsName: 'loading',
        desc: 'Loading状态标识， 数据源异步载入需要外部控制加载状态时使用。',
        instancetType: 'Boolean',
        codeExamples: `默认 false `
    },
    {
        propsName: 'mode',
        desc: '选中元素展示模式， null|`text`: 文本, `tags`: 标签(带有删除按钮的方格)',
        instancetType: 'String',
        codeExamples: `默认 null `,
        todo: true
    },
    {
        propsName: 'maxTagCount',
        desc: 'mode: `tags` 的模式下， 最大标签展示数量， number: 数量, `responsive`: 单行内动态调整',
        instancetType: 'String',
        codeExamples: `默认 null `,
        todo: true
    },
    {
        propsName: 'noDataDescription',
        desc: '空数据文案',
        instancetType: 'String',
        codeExamples: `默认 null `
    },
    {
        propsName: 'onChange',
        desc: 'Change事件, 传入参数为当前被选中值',
        instancetType: 'Function',
        codeExamples: `function (value) {}`
    },
    {
        propsName: 'toggle',
        desc: '下拉展开收起控制',
        instancetType: 'Boolean',
        codeExamples: `默认: false`
    },
    {
        propsName: 'onVisibleChange',
        desc: '展开收起行为事件回调',
        instancetType: 'Function',
        codeExamples: `function (currentToggle) { setToggle(currentToggle); }`
    },
    {
        propsName: 'customRenderer.selectedValue',
        desc: "customRenderer系列： 自定义选中元素DOM展示",
        instancetType: 'Function|ReactNode|String',
        codeExamples: `
        <Select
            value={action} options={options} onChange={setAction}
            style={{ width: '300px' }}
            customRenderer={{
                selectedValue: function (defaultComponent, dataSourceList) {
                    return selectedAction ? <>
                        {selectedAction.objectName && <span style={{ padding: '10px 4px', background: '#F3F6FB', borderRadius: '2px', marginRight: '4px', color: primaryColor }}>{selectedAction.objectName}</span>}
                        {defaultComponent}
                    </> : null
                }
            }}
        ></Select>
        `
    },
    {
        propsName: 'customRenderer.options',
        desc: "customRenderer系列： 自定义下拉框中的选项选择集合",
        instancetType: 'Function|ReactNode|String',
        codeExamples: `
        <Select
            value={action} options={options} onChange={setAction}
            style={{ width: '300px' }}
            customRenderer={{
                options: function (defaultComponent) {
                    return (
                        <div style={{ display: 'flex' }}>
                            <TypeSelector value={type} onChange={setType} />
                            {defaultComponent}
                            <AttrDetail attrId={attrId} type={type} />
                        </div>
                    );
                }
            }}
        ></Select>
        `
    }
];

const customRendererPropsInfoList = [

]

const OptionPropsInfoList = [
    {
        propsName: 'value',
        desc: '选项 Value值 标识',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'selected',
        desc: '是否选中',
        instancetType: 'Boolean',
        codeExamples: ``
    }
];

const SampleList = [
    {
        title: '默认',
        component: <Demo1 />,
        info: '常规用法， 传入标准格式数据源数组， 通过 value 以及 onChange 事件控制数据状态变化',
        codeTxt: codePieces.demo1
    },
    {
        title: 'Value 双向绑定',
        component: <ValueDemo />,
        info: 'value 属性可主动控住 Select 组件选中状态',
        codeTxt: codePieces.valueDemo
    },
    {
        title: '禁用状态',
        component: <DisabledDemo />,
        info: 'Select 整体以及选项禁用状态',
        codeTxt: codePieces.disabledDemo
    },
    {
        title: '极简数据源',
        component: <Demo2 />,
        info: '数据源可接受最基本的 String 数组， 同一节点的 id/value/label/name 都由当前 String 值描述',
        codeTxt: codePieces.demo2
    },
    {
        title: '嵌套数据源',
        component: <TreeDemo />,
        info: '数据源可接受用 parentId 描述嵌套结构的 对象数组， 下拉框中将以树形结构展现可选节点',
        codeTxt: codePieces.treeDemo
    },
    {
        title: '搜索可选值',
        component: <SearchDemo />,
        info: 'Select组件支持搜索',
        codeTxt: [
            {
                title: 'data.js',
                codeTxt: codePieces.data
            },
            {
                title: 'demo4.js',
                codeTxt: codePieces.searchDemo
            }
        ]
    },
    {
        title: '多选',
        component: <Demo3 />,
        info: 'Select 组件支持多选， 多选模式下， value 属性接受数组结构的字段， onChange 事件回调函数参数也为"id/value"标识数组',
        codeTxt: codePieces.demo3
    },
    {
        title: '多选 - CheckStrictly',
        component: <Demo4 />,
        info: 'Select 数据源为嵌套结构， 且使用多选模式时， 通过 checkStrictly 属性， 控制父子节点选中行为的联动， 明确设置 checkStrictly=false 时， 断开联动',
        codeTxt: [
            {
                title: 'data.js',
                codeTxt: codePieces.data
            },
            {
                title: 'demo4.js',
                codeTxt: codePieces.demo4
            }
        ]
    },
    {
        title: '多选 - Bulk',
        component: <Demo5 />,
        info: '多选模式 支持 批量选中以及反选',
        codeTxt: [
            {
                title: 'data.js',
                codeTxt: codePieces.data
            },
            {
                title: 'demo5.js',
                codeTxt: codePieces.demo5
            }
        ]
    },
    {
        title: '选项图标',
        component: <IconDemo />,
        info: '选项图标可定制',
        codeTxt: codePieces.iconDemo
    },
    {
        title: '右侧下拉图标',
        component: <SuffixIconDemo />,
        codeTxt: codePieces.suffixIconDemo
    },
    {
        title: 'Loading 状态',
        component: <LoadingDemo />,
        codeTxt: [
            {
                title: 'data.js',
                codeTxt: codePieces.data
            },
            {
                title: 'loadingDemo.js',
                codeTxt: codePieces.loadingDemo
            }
        ]
    },
    {
        title: 'Toggle 行为控制',
        component: <ToggleDemo />,
        info: '展开收起行为可通过传入属性控制， 并且提供改变事件响应组件状态变化',
        codeTxt: codePieces.toggleDemo
    },
    {
        title: '标签模式',
        component: <Demo13 />,
        info: '选中值展示实现标签模式',
        codeTxt: codePieces.demo13
    },
    {
        title: 'CustomRenderer系列： selectedValue',
        component: <Demo14 />,
        info: '自定义选中值组件',
        codeTxt: codePieces.demo14
    }
];

const ComponentSampleList = [
    {
        title: '常规使用方式',
        component: <Demo6 />,
        info: '常规用法， 传入标准格式数据源数组， 通过 value 以及 onChange 事件控制数据状态变化',
        codeTxt: codePieces.demo6
    },
    {
        title: '极简配置',
        component: <Demo7 />,
        info: 'Option组件内部文本 作为选项唯一标识',
        codeTxt: codePieces.demo7
    },
    {
        title: '禁用状态',
        component: <Demo12 />,
        info: 'Select 整体以及选项禁用状态',
        codeTxt: codePieces.demo12
    },
    {
        title: '定制 Option 内部组件',
        component: <Demo8 />,
        info: '遍历数据源生成Option组件集合， 并且定制 Option 内部组件',
        codeTxt: codePieces.demo8
    },
    {
        title: '选项分组 Option Group',
        component: <Demo9 />,
        info: '选项可用分组罗列',
        codeTxt: codePieces.demo9
    },
    {
        title: '搜索',
        component: <Demo10 />,
        info: '支持搜索',
        codeTxt: codePieces.demo10
    },
    {
        title: '多选',
        component: <Demo11 />,
        info: '支持多选',
        codeTxt: codePieces.demo11
    },
    {
        title: '多选-批量选择',
        component: <Demo16 />,
        info: '支持多选',
        codeTxt: codePieces.demo16
    }
];

const CustomlizeComponentSampleList = [
    {
        title: '特征主题行为模型选择器',
        component: <Demo15 />,
        info: '模拟Audience时序规则中， 选择特征主题行为模型功能组件， 还原高保真： https://app.mockplus.cn/app/bT1Z-sXc7AB/develop/design/vs_YMnqH-K',
        codeTxt: [
            {
                title: 'demo.js',
                codeTxt: codePieces.demo15.demoJs
            },
            {
                title: 'demo.json',
                codeTxt: codePieces.demo15.demoJson
            },
            {
                title: 'demo.css',
                codeTxt: codePieces.demo15.demoCss
            }
        ]
    },
    {
        title: '对象ID类型选择器',
        component: <Demo17 />,
        info: '模拟Audience选择对象ID类型， 下拉框左右结构， 右边描述ID类型详情， 还原高保真： https://app.mockplus.cn/app/bT1Z-sXc7AB/develop/design/6psbFCm8tlsR',
        codeTxt: [
            {
                title: 'demo.js',
                codeTxt: codePieces.demo17.demoJs
            },
            {
                title: 'demo.json',
                codeTxt: codePieces.demo17.demoJson
            },
            {
                title: 'demo.css',
                codeTxt: codePieces.demo17.demoCss
            }
        ]
    },
    {
        title: '属性基础标识',
        component: <Demo18 />,
        info: 'ObjectModeling 属性配置各类下拉框， 使用CustomRenderer.options 属性支持， 还原高保真： https://app.mockplus.cn/app/vjGmsxiITo/interaction/design/kylfxqQxxX3',
        codeTxt: [
            {
                title: 'demo.js',
                codeTxt: codePieces.demo18.demoJs
            },
            {
                title: 'demoJson.js',
                codeTxt: codePieces.demo18.demoJson
            },
            {
                title: 'demo.css',
                codeTxt: codePieces.demo18.demoCss
            }
        ]
    }
]

export default class SelectDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.OptionPropsInfoList = OptionPropsInfoList;
        this.DemoTitle = 'Select -- CCUI 下拉选择 组件';

        this.SampleList = SampleList;

        this.ComponentSampleList = ComponentSampleList;
        this.CustomlizeComponentSampleList = CustomlizeComponentSampleList;
    }

    renderPlay() {
        return <Playground />;
        // return <Demo3 />;
    }

    render() {
        // return this.renderPlay();
        // return (<Demo12 />);
        // return (<Demo13 />);
        // return (<Demo14 />);
        // return (<Demo15 />);
        // return (<Demo6 />);
        // return (<Demo9 />);
        // return (<Demo17 />);
        // return (<Demo1 />)
        // return (<Demo18 />);

        return (
            <div className="page">
                <div className="page-title"> {this.DemoTitle} </div>

                <div className="page-description">
                    <div className="page-content-title">概述</div>
                    <div className="page-content-body">
                        <div className="content-pg">{this.renderPageComments()}</div>
                    </div>

                    <div className="page-content-title">两种模式详细说明</div>
                    <div className="page-content-body">
                        <div className="content-pg">
                            <div style={{ fontSize: '13px', marginBottom: '8px' }}>
                                数据源模式，将可选选项数据 以 <span className="content-important">options</span> 属性的方式直接传给 Select 组件，组件使用内置默认样式渲染下拉菜单。
                                <div>优点在于配置简单直接，开发只需要关注数据本身。</div>
                                <div>缺点在于内部样式无法支持高度定制。 （ <span className="content-important">customRenderer</span> 属性提供有限范围内局部模块的定制能力， 用以稍微弥补该不足 ）</div>
                            </div>
                            <div style={{ fontSize: '13px', marginBottom: '8px' }}>
                                组件模式，提供 <span className="content-important">Option</span> 组件用以渲染单个选项， Select作为父容器组件同一管理内部交互状态。
                                <div>优点在于可高度定制下拉框中的布局样式，以及定制内部各种交互逻辑
                                （ 比如建立自定义的<span className="content-important">分组体系</span>，<span className="content-important">筛选机制</span>
                                ，<span className="content-important">搜索机制</span> 等... ）。</div>
                                <div>缺点在于内部组件需要开发自行组织，没有数据源模式简洁直接。</div>
                            </div>
                            <div>
                                <span className="content-important">内部实现机制角度：</span>
                                <div style={{ padding: "8px 20px" }}>
                                    <div>数据源模式采用 <span className="content-important">Tree/CheckableTree</span> 组件渲染下拉框中选项列表， 天然支持由parentId描述的层级嵌套结构， 搜索， 批量选择等功能也是直接由 Tree 相关组件提供。</div>
                                    <div>组件模式需要开发自行排布下拉框中的所有选项， 选项组件细节 Option 组件实现， <span className="content-important">在细节渲染上和 数据源模式有些微差别</span>， 搜索， 批量选择等功能也是由Select 组件自身代码逻辑实现。
                                    另外， 组件模式尚未约定选项本身嵌套层级结构的具体排布模式， 故而目前无法直接干预数据源嵌套逻辑。</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="page-content-title">示例</div>
                    <div className="page-content-body">
                        <Tabs activeTabId={'boboChicken'}>
                            <Tabs.TabContent id={'boboChicken'} title={'数据源模式'}>
                                <div className="content-pg">

                                    {this.renderSamples()}
                                </div>
                            </Tabs.TabContent>
                            <Tabs.TabContent id={'boboChicken1'} title={'组件模式'}>
                                <div className="content-pg">

                                    {this.renderSamples(this.ComponentSampleList)}
                                </div>
                            </Tabs.TabContent>
                            <Tabs.TabContent id={'boboChicken2'} title={'定制化样例'}>
                                <div className="content-pg">

                                    {this.renderSamples(this.CustomlizeComponentSampleList)}
                                </div>
                            </Tabs.TabContent>
                        </Tabs>
                    </div>

                    <div className="page-content-title">Select 属性Api描述</div>
                    <div className="page-content-body">
                        <div className="props-desc-table">
                            <PropsTable data={this.PropsInfoList} />
                        </div>
                    </div>
                    <div className="page-content-title">Option 属性Api描述</div>
                    <div className="page-content-body">
                        <div className="props-desc-table">
                            <PropsTable data={this.OptionPropsInfoList} />
                        </div>
                    </div>
                </div>
                <SuffixIconDemo />
            </div>
        );
    }

    renderPageComments() {
        return (
            <div>
                <div>Select 下拉选择组件</div>
                <div>
                    针对批量数据元素的选择提供两种模式
                    <div className="unorder-list-container">
                        <div>
                            1. <span className="content-important">单选</span>
                        </div>
                        <div>
                            2. <span className="content-important">多选功能</span>
                        </div>
                    </div>
                    组件提供两种可选元素配置方式
                    <div className="unorder-list-container">
                        <div>1. 数据源模式</div>
                        <div>
                            Select 组件 options 属性接收数组格式数据源作为可选选项。 例如：
                            <span className="content-important">
                                <code>

                                    {`<Select options={[ '钵钵鸡', '烤鱼' ]}></Select>`}
                                </code>
                            </span>
                        </div>
                        <div>
                            当前<span className="content-important">推荐此种模式</span>， 原因在于
                            1). api设置简单 2). 组件自动支持数据源中的
                            <span className="content-important">嵌套关系结构</span>。 3).
                            组件内选项元素等由组件本身接管，所有状态管理，渲染流程统一高效，有较强的维护性。
                        </div>
                        <div>2. Option子组件模式</div>
                        <div>
                            Option 组件作为 Select 子组件， 直接在 Select 组件中渲染， 同时作为
                            Select 可选选项数据来源。 例如：
                            <span className="content-important">
                                <code>
                                    {`<Select><Option>钵钵鸡</Option><Option>烤鱼</Option></Select>`}
                                </code>
                            </span>
                        </div>
                        <div>
                            子组件模式的优点在于， Option组件内的渲染样式或者任何内容都是自由的，
                            可以定制任何形式的元素作为下拉选项。 比如：
                            <span className="content-important">
                                <code>
                                    {`<Option value={'xhm'}><span style={{ color: 'red' }}></span></Option>`}
                                </code>
                            </span>
                        </div>
                        <div>
                            <span className="content-important">当前Option组件只能接管平级数据源</span>
                        </div>
                    </div>
                    <div>
                        组件功能实现依赖CCUI一系列其他组件， 如：
                        <span className="content-important">Dropdown</span>,
                        <span className="content-important">Tree</span>,
                        <span className="content-important">Checkbox</span>,
                        <span className="content-important">Input</span> 等 ～
                    </div>
                </div>
            </div>
        );
    }
}
