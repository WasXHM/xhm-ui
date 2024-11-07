import React, { Component } from 'react';

import DemoPage from './../../components/DemoPage';
import PropsTable from './../../components/PropsTable';
import SampleBox from './../../components/SampleBox';

import codePieces from './codePieces';
import Demo from './demo';
import IconDemo from './iconDemo';
import OtherInfoDemo from './otherInfoDemo';
import LoadingDemo from './loadingDemo';
import SearchDemo from './searchDemo';
import ContextMenuDemo from './contextMenuDemo';
import ContextMenuDemo2 from './contextMenuDemo2';
import ContextMenuDemo3 from './contextMenuDemo3';
import ContextMenuDemo4 from './contextMenuDemo4';
import ContextMenuDemo5 from './contextMenuDemo5';
import ContextMenuOperationEnableDemo from './contextMenuOperationEnableDemo';
import AsyncAppendDemo from './asyncAppendDemo';
import HugeDataListDemo from './hugeDataListDemo';

import CheckableTreeDemo from './checkableDemo';
import CheckableTreeStrictlyDemo from './checkableStrictly';
import BulkDemo from './bulkDemo';

import DraggableTreeDemo from './draggableTreeDemo';
import DraggableTreeEventsDemo from './draggableEventsDemo';

import NodeRenderDemo from './nodeRenderDemo';

const SampleList = [
    {
        title: '默认',
        component: <Demo />,
        info: '常规使用方式',
        codeTxt: codePieces.demo1
    },
    {
        title: '节点图标',
        component: <IconDemo />,
        info: '节点图标提供基本的定制方式',
        codeTxt: codePieces.iconDemo
    },
    {
        title: '额外信息',
        component: <OtherInfoDemo />,
        info: '较多场景总结的定制功能， 快速渲染节点的额外附属信息',
        codeTxt: codePieces.otherInfoDemo
    },
    {
        title: 'Loading状态控制',
        component: <LoadingDemo />,
        info: '“加载中”状态管理',
        codeTxt: codePieces.loadingDemo
    },
    {
        title: '搜索',
        component: <SearchDemo />,
        info: '开启搜索功能',
        codeTxt: codePieces.searchDemo
    },
    {
        title: '节点增删改 - 开启默认操作弹框',
        component: <ContextMenuDemo />,
        info: '节点右侧提供针对该节点的操作按钮， 包括“新建”子节点，“编辑”当前节点， “删除”当前节点',
        codeTxt: codePieces.contextMenuDemo
    },
    {
        title: '节点增删改 - 指定默认弹出框中可用操作',
        component: <ContextMenuOperationEnableDemo />,
        info: '设置针对该节点的可用操作范围',
        codeTxt: codePieces.contextMenuOperationEnableDemo
    },
    {
        title: '节点增删改 - 默认操作弹框下 静态节点以及层级限制',
        component: <ContextMenuDemo2 />,
        info: '实际场景下“全部”节点不可改变',
        codeTxt: codePieces.contextMenuDemo2
    },
    {
        title: '节点增删改 - 定制实际业务逻辑操作',
        component: <ContextMenuDemo3 />,
        info: '实际业务场景下， 针对树形节点的操作多数需要对接API， 比如， 创建页面节点之前需要先获取服务端创建新节点的ID， 删除节点时， 可能需要服务端返回删除是否真正成功 等。 所以Tree组件需要提供通用的前置操作入口， 定制操作的实际动作， 获取相应信息后再执行树的增删改',
        codeTxt: codePieces.contextMenuDemo3
    },
    {
        title: '节点增删改 - 阻止动作行为，异常结果展示',
        component: <ContextMenuDemo4 />,
        info: '定制的增删改行为本质上是树形组件操作节点的前置行为， 通过返回false， 或 抛出异常， 可中断操作并且展示异常状态',
        codeTxt: codePieces.contextMenuDemo4
    },
    {
        title: '节点增删改 - 定制操作弹框',
        component: <ContextMenuDemo5 />,
        info: '操作弹出框接受完全定制， contextMenu 属性 render 字段接收 组件类/方法， 实例化时， 增删改方法会以属性的方式传入定制组件。',
        codeTxt: [
            {
                title: 'demo.js',
                codeTxt: codePieces.contextMenuDemo5
            },
            {
                title: 'CustomContextMenu.js',
                codeTxt: codePieces.CustomContextMenu
            }
        ]
    },
    {
        title: '数据源异步加载更新',
        component: <AsyncAppendDemo />,
        info: '异步加载的实现本质上是依赖某些时机动态改变整个 Tree 的 数据源内容， 依赖Tree 本身的一些状态维护， 在不改变节点对象基本字段的情况下， 可以保持原有节点的状态。',
        codeTxt: codePieces.asyncAppendDemo
    },
    {
        title: '海量数据异步渲染未展开子节点',
        component: <HugeDataListDemo />,
        info: '如果数据量庞大并且每层数据分散相对均匀， 可以通过设置未展开子节点异步创建的方式， 提升组件渲染效率',
        codeTxt: codePieces.hugeDataListDemo
    }
];

const PropsInfoList = [
    {
        propsName: 'list',
        desc: '输入数据源， 对象数组平级结构， 使用 parentId 描述嵌套关系',
        instancetType: 'Array[Object]',
        codeExamples: `[{ id: "FTG_01", name: "标签分组1", parentId: null }, { id: "FTG_01-1", name: "标签分组1-1", parentId: "FTG_01" }...]`
    },
    {
        propsName: 'loading',
        desc: 'Loading状态控制 支持外部写入',
        instancetType: 'Boolean',
        codeExamples: ``
    },
    {
        propsName: 'selectedId',
        desc: '选中节点ID',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'onSelect',
        desc: '选中行为触发事件',
        instancetType: 'Function(当前选中节点)',
        codeExamples: `onSelect={function (node) { node && setSelectedId(node.id); }}`
    },
    {
        propsName: 'icon',
        desc: '全局设置节点Icon',
        instancetType: 'String ( iconfont class name )',
        codeExamples: `<Tree list={treeDataList1} icon={'cuicon-night'}></Tree>`
    },
    {
        propsName: 'contextMenu',
        desc: '节点右侧操作弹框配置',
        instancetType: 'Boolean/Object',
        codeExamples: `Boolean设置true标识开启默认弹框支持默认操作行为， Object支持详细配置以及定制化`
    },
    {
        propsName: 'actions',
        desc: '定制节点“增删改”逻辑功能',
        instancetType: `Object{ 'create': function, 'update': function, 'delete': function }`,
        codeExamples: ``
    },
    {
        propsName: 'maxLevel',
        desc: '最大层级限制， 影响 创建子节点功能可用',
        instancetType: 'Number',
        codeExamples: ``
    },
    {
        propsName: 'search',
        desc: '开启搜索功能',
        instancetType: 'Boolean',
        codeExamples: ``
    },
    {
        propsName: 'searchPlaceholder',
        desc: '搜索框placeholder',
        instancetType: 'String',
        codeExamples: ``
    }
];

const NodeInfoList = [
    {
        propsName: 'id',
        desc: '节点ID',
        instancetType: 'String(优先推荐)|Number',
        codeExamples: ` id: 'ID_3' `
    },
    {
        propsName: 'name',
        desc: '节点名称',
        instancetType: 'String',
        codeExamples: ` name: '一级分类C' `
    },
    {
        propsName: 'parentId',
        desc: '父节点ID, 数据结构支持嵌套关系的核心字段, 注意父节点ID的需要满足基本的合法性： 如果 parentId 不为 NUll， 那该ID值必须在全量列表中存在对应ID的节点对象',
        instancetType: 'String|Number',
        codeExamples: ` parentId: 'ID_3' `
    },
    {
        propsName: 'expanded',
        desc: '初始状态节点是否展开显示所有子节点',
        instancetType: 'Boolean',
    },
    {
        propsName: 'icon',
        desc: '特殊定制当前节点Icon',
        instancetType: 'String ( iconfont class name )',
        codeExamples: ``
    },
    {
        propsName: 'otherInfo',
        desc: '额外信息： 较多场景总结的定制功能， 快速渲染节点的额外附属信息',
        instancetType: 'String',
        codeExamples: `otherInfo: '(30)'`
    },
    {
        propsName: 'selectAble',
        desc: '节点是否可被选中， 默认 true',
        instancetType: 'Boolean',
    },
    {
        propsName: 'addAble',
        desc: '特殊指定当前节点是否支持添加子节点， 默认 true， 注： 只能约束默认ContextMenu提供的编辑按钮， 对定制的Action功能不做主动拦截',
        instancetType: 'Boolean',
    },
    {
        propsName: 'updateAble',
        desc: '特殊指定当前节点是否支持修改名称， 默认 true， 注： 只能约束默认ContextMenu提供的编辑按钮， 对定制的Action功能不做主动拦截',
        instancetType: 'Boolean',
    },
    {
        propsName: 'deleteAble',
        desc: '特殊指定当前节点是否支持删除， 默认 true， 注： 只能约束默认ContextMenu提供的编辑按钮， 对定制的Action功能不做主动拦截',
        instancetType: 'Boolean',
    },
    {
        propsName: 'expandAble',
        desc: '主动标识节点是否需要展开按钮， 如果不设置， 会默认按照当前节点是否存在子节点来控制展开箭头图标的显示隐藏。 注： 该属性多用于异步加载子节点数据时， 强制指定父节点在还没有子节点的情况下， 也能显示展开按钮， 用于触发展开动作， 提供异步添加子节点的时机。',
        instancetType: 'Boolean',
        codeExamples: `expandAble: item.count > 1 // 用 count 之类的标识， 提前获知当前节点是否会有子节点`
    }
];

const CheckableTreeSampleList = [
    {
        title: '多选',
        component: <CheckableTreeDemo />,
        info: '',
        codeTxt: codePieces.checkableTreeDemo
    },
    {
        title: 'CheckStrictly',
        component: <CheckableTreeStrictlyDemo />,
        info: '',
        codeTxt: codePieces.checkableTreeStrictlyDemo
    },
    {
        title: '批量操作',
        component: <BulkDemo />,
        info: '',
        codeTxt: codePieces.bulkDemo
    }
];

const CheckableTreePropsInfoList = [
    {
        propsName: 'checkedIds',
        desc: '选中节点ID列表',
        instancetType: 'Array[String]',
        codeExamples: ``
    },
    {
        propsName: 'onCheckChanged',
        desc: '选中状态发生变化触发回调',
        instancetType: 'Function',
        codeExamples: ``
    },
    {
        propsName: 'checkStrictly',
        desc: '父子节点各自的选中行为是否需要相互关联',
        instancetType: 'Boolean',
        codeExamples: ``
    },
    {
        propsName: 'bulk',
        desc: '是否支持批量选中/取消选中',
        instancetType: 'Boolean',
        codeExamples: ``
    }
];

const DraggableTreeSampleList = [
    {
        title: '拖拽',
        component: <DraggableTreeDemo />,
        info: '',
        codeTxt: codePieces.draggableTreeDemo
    },
    {
        title: '拖拽事件监控',
        component: <DraggableTreeEventsDemo />,
        info: '',
        codeTxt: codePieces.draggableTreeEventsDemo
    }
];

const DraggableTreePropsInfoList = [
    {
        propsName: 'onDragStart',
        desc: '拖拽开始事件',
        instancetType: 'Function(拖拽的节点)',
        codeExamples: `function (dragNode) { ... }`
    },
    {
        propsName: 'onDragEnd',
        desc: '拖拽结束事件',
        instancetType: 'Function(拖拽的节点)',
        codeExamples: `function (dragNode) { ... }`
    },
    {
        propsName: 'onDrop',
        desc: '拖拽放置成功事件',
        instancetType: 'Function(拖拽放置行为信息)',
        codeExamples: `function ({ dropPostion: 'inner', dragNode: '拖拽节点', dropNode: '放置行为相关节点' }) { ... }`
    }
];

export default class TreeDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.NodeInfoList = NodeInfoList;
        this.CheckableTreePropsInfoList = CheckableTreePropsInfoList;
        this.DraggableTreePropsInfoList = DraggableTreePropsInfoList;
        this.DemoTitle = 'Tree -- CCUI 树形 组件';

        this.SampleList = SampleList;
        this.CheckableTreeSampleList = CheckableTreeSampleList;
        this.DraggableTreeSampleList = DraggableTreeSampleList;
    }

    renderCheckableTreeSamples() {
        return this.CheckableTreeSampleList.map((sample, idx) => (
            <SampleBox key={idx} {...sample}></SampleBox>
        ));
    }

    renderDraggableTreeSamples() {
        return this.DraggableTreeSampleList.map((sample, idx) => (
            <SampleBox key={idx} {...sample}></SampleBox>
        ));
    }

    renderPageComments() {
        return (
            <div>
                Tree 组件 提供 嵌套数据结构的可视化表达。 用在各类{' '}
                <span className="content-important">分组列表展示</span>，{' '}
                <span className="content-important">从属关系描述</span>，{' '}
                <span className="content-important">附属数据展开收起</span>等 典型场景。
                <div>
                    当前树形组件套装主要提供 N 种功能， 输出为继承派生的三个类组件：
                    <div className="unorder-list-container">
                        <div>
                            1. 基础功能 <span className="content-important">Tree</span>
                        </div>
                        <div>
                            2. Checkbox 多选{' '}
                            <span className="content-important">CheckableTree</span>
                        </div>
                        <div>
                            3. 拖拽重排 <span className="content-important">DraggableTree</span>
                        </div>
                    </div>
                </div>
                <div>
                    CCANT 下拉框组件 Select 使用 Tree 和 CheckableTree 实现 单选 和 多选模式 功能。
                    只要有嵌套数据源表达需求， 都可以使用 Tree 的 能力作为基础逻辑支持。
                </div>
            </div>
        );
    }

    render() {
        // return <CheckableTreeDemo />
        // return <Demo />
        // return <DraggableTreeDemo />;
        // return <AsyncAppendDemo />

        // return <NodeRenderDemo />;

        return (
            <div className="page">
                <div className="page-title"> {this.DemoTitle} </div>

                <div className="page-description">
                    <div className="page-content-title">概述</div>
                    <div className="page-content-body">
                        <div className="content-pg">{this.renderPageComments()}</div>
                    </div>

                    <div className="page-content-title">Tree示例</div>
                    <div className="page-content-body">
                        <div className="content-pg">{this.renderSamples()}</div>
                    </div>

                    <div className="page-content-title">Tree属性Api描述</div>
                    <div className="page-content-body">
                        <div className="props-desc-table">
                            <PropsTable data={this.PropsInfoList} />
                        </div>
                    </div>

                    <div className="page-content-title">节点对象字段功能约定</div>
                    <div className="page-content-body">
                        <div className="props-desc-table">
                            <PropsTable data={this.NodeInfoList} />
                        </div>
                    </div>

                    <div className="page-content-title">CheckableTree示例</div>
                    <div className="page-content-body">
                        <div className="content-pg">{this.renderCheckableTreeSamples()}</div>
                    </div>

                    <div className="page-content-title">CheckableTree属性Api描述</div>
                    <div className="page-content-body">
                        <div className="props-desc-table">
                            <PropsTable data={this.CheckableTreePropsInfoList} />
                        </div>
                    </div>

                    <div className="page-content-title">DraggableTree示例</div>
                    <div className="page-content-body">
                        <div className="content-pg">{this.renderDraggableTreeSamples()}</div>
                    </div>

                    <div className="page-content-title">DraggableTree属性Api描述</div>
                    <div className="page-content-body">
                        <div className="props-desc-table">
                            <PropsTable data={this.DraggableTreePropsInfoList} />
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}
