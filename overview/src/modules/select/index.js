import React from 'react';

import DemoPage from './../../components/DemoPage';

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
import Demo16 from './demo16';
import Demo17 from './demo17';
import Demo18 from './demo18';

const PropsInfoList = [
    {
        propsName: 'options',
        desc: '数据源模式的候选项。支持基础值、value/label 对象，以及由 id/name/parentId 描述的树形数据。',
        instancetType: 'Array<String | Number | Object>',
        codeExamples: "[{ value: 'fish', label: '烤鱼' }]"
    },
    {
        propsName: 'value',
        desc: '当前选中标识；multi=true 时使用数组。',
        instancetType: 'String | Number | Array',
        codeExamples: "'fish' 或 ['fish', 'rice']"
    },
    {
        propsName: 'children',
        desc: '组件模式的候选项，由 Select.Option 或 Select.OptGroup 组成。传入 options 时优先使用数据源模式。',
        instancetType: 'ReactNode',
        codeExamples: '<Select.Option value="fish">烤鱼</Select.Option>'
    },
    {
        propsName: 'placeholder',
        desc: '尚未选择时显示的提示文案。',
        instancetType: 'String',
        codeExamples: '默认使用当前语言的“请选择”'
    },
    {
        propsName: 'disabled',
        desc: '禁用整个选择器。选项对象和 Select.Option 也支持 disabled。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'search',
        desc: '在下拉面板中启用候选项搜索。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'multi',
        desc: '启用多选；value 与 onChange 的第一个参数随之变为数组。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'checkStrictly',
        desc: '树形多选时是否让父子节点独立选择。false 表示父子联动，true 表示互不影响。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'bulk',
        desc: '在多选模式中显示全选与清空操作。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'loading',
        desc: '显示数据加载状态，适合异步取得候选项时由外部控制。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'mode',
        desc: '多选值的展示方式。tag 会将每个已选项渲染为可移除标签，其余值使用文本拼接。',
        instancetType: "'tag' | undefined",
        codeExamples: "mode=\"tag\""
    },
    {
        propsName: 'noDataDescription',
        desc: '候选项为空时显示的文案。',
        instancetType: 'String',
        codeExamples: '默认使用当前语言的空数据文案'
    },
    {
        propsName: 'onChange',
        desc: '选择改变后触发。第二个参数是当前选中项数据；多选时为数组。',
        instancetType: 'Function(value, selectedData)',
        codeExamples: '(value, selectedData) => setValue(value)'
    },
    {
        propsName: 'toggle',
        desc: '从外部同步下拉面板的展开状态。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'onVisibleChange',
        desc: '下拉面板展开或收起时触发。',
        instancetType: 'Function(visible)',
        codeExamples: 'visible => setToggle(visible)'
    },
    {
        propsName: 'suffixIcon',
        desc: '替换选择器右侧图标，可传图标类名、ReactNode 或返回 ReactNode 的函数。',
        instancetType: 'String | ReactNode | Function',
        codeExamples: "'cuicon-expand'"
    },
    {
        propsName: 'popupClassName',
        desc: '附加到下拉面板的类名。',
        instancetType: 'String',
        codeExamples: '—'
    },
    {
        propsName: 'inheritWidth',
        desc: '下拉面板是否继承触发器宽度。',
        instancetType: 'Boolean',
        codeExamples: '默认 true'
    },
    {
        propsName: 'selectedHold',
        desc: '单选后是否保持下拉面板展开。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'treeProps',
        desc: '数据源模式下透传给 Tree 或 CheckableTree 的附加属性。',
        instancetType: 'Object',
        codeExamples: '—'
    },
    {
        propsName: 'className / style',
        desc: '附加到选择器触发区域的类名与行内样式。',
        instancetType: 'String | Object',
        codeExamples: "style={{ width: 240 }}"
    },
    {
        propsName: 'customRenderer.selectedValue',
        desc: '替换已选值区域。函数参数依次为默认内容和规范化后的数据源。',
        instancetType: 'Function(defaultNode, dataSourceList) | ReactNode',
        codeExamples: '(defaultNode) => <strong>{defaultNode}</strong>'
    },
    {
        propsName: 'customRenderer.options',
        desc: '替换下拉选项区域。函数参数依次为默认面板和规范化后的数据源。',
        instancetType: 'Function(defaultNode, dataSourceList) | ReactNode',
        codeExamples: '(defaultNode) => <aside>{defaultNode}</aside>'
    },
    {
        propsName: 'Select.Option.value',
        desc: '组件模式下的选项标识；未传时依次回退到 id、label、name 或文本内容。',
        instancetType: 'String | Number',
        codeExamples: "value=\"fish\""
    },
    {
        propsName: 'Select.Option.disabled',
        desc: '禁用单个选项。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'Select.Option.children',
        desc: '选项展示内容，也会在未提供 label/name 时参与生成选项文本。',
        instancetType: 'ReactNode',
        codeExamples: '烤鱼'
    },
    {
        propsName: 'Select.Option.label / name',
        desc: '显式提供选项显示文案，优先于从 children 提取文本。',
        instancetType: 'String',
        codeExamples: "label=\"烤鱼\""
    },
    {
        propsName: 'Select.OptGroup.label',
        desc: '组件模式下的选项分组标题。',
        instancetType: 'ReactNode',
        codeExamples: '主食'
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
        title: '受控 value',
        component: <ValueDemo />,
        info: 'value 与 onChange 组合成受控选择器，外部按钮和下拉选择共享同一份状态。',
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
        info: 'multi=true 时 value 与 onChange 的第一个参数均为选项标识数组。',
        codeTxt: codePieces.demo3
    },
    {
        title: '多选 - CheckStrictly',
        component: <Demo4 />,
        info: '树形数据开启多选时，checkStrictly=false 会联动父子节点；设为 true 后各节点独立选择。',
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
        info: 'multi 与 bulk 组合后提供全选与清空操作。',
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
        info: '右侧下拉图标可定制',
        codeTxt: codePieces.suffixIconDemo
    },
    {
        title: 'Loading 状态',
        component: <LoadingDemo />,
        info: '数据源Loading状态',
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
        title: '自定义已选值',
        component: <Demo14 />,
        info: 'customRenderer.selectedValue 可在默认文本外组合额外标签或业务信息。',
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
    },
];

const CustomOptionsSampleList = [
    {
        title: '多选-自定义选项右侧面板',
        component: <Demo17 />,
        info: '为选项构建右侧详情查看面板',
        codeTxt: codePieces.demo17
    },
    {
        title: '自定义选项左侧分组',
        component: <Demo18 />,
        info: '为选项构建左侧分组级联',
        codeTxt: codePieces.demo18
    },
]

const AllSampleList = [
    ...SampleList.map(sample => ({ ...sample, title: `数据源 · ${sample.title}` })),
    ...ComponentSampleList.map(sample => ({ ...sample, title: `子组件 · ${sample.title}` })),
    ...CustomOptionsSampleList.map(sample => ({ ...sample, title: `高度自定义 · ${sample.title}` }))
];

export default class SelectDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Select 下拉选择';
        this.SampleList = AllSampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Select 同时支持单选、多选、搜索、树形选项与批量操作，并可由外部 value/onChange 管理选择状态。</p>
                <p>
                    简单场景优先使用 <code>options</code> 数据源模式；需要完全定制候选项结构时，使用
                    <code>Select.Option</code> / <code>Select.OptGroup</code> 子组件模式。数据源模式还可通过
                    <code>customRenderer</code> 替换已选值或整个下拉面板。
                </p>
            </div>
        );
    }
}
