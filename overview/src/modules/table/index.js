import React, { Component } from 'react';

import DemoPage from './../../components/DemoPage';
import PropsTable from './../../components/PropsTable';

import { Table } from 'xhm-ui';

import CommonTable from './common';
import SizeTable from './size';
import SelectionTableDemo from './selection';
import DataSourceTableDemo from './dataSource';
import SortTableDemo from './sort';
import FilterTableDemo from './filter';
import ActiveTableDemo from './activeTable';

import CustomRowTableDemo from './customRow';

import codePieces from './codePieces';

const PropsInfoList = [
    {
        propsName: 'dataSource',
        desc: '数据源， 主体结构是数组格式， 理想情况下， 数组内元素可以为任何格式， 因为表格列的具体内容由columns属性描述映射关系',
        instancetType: 'Array[AnyThing]',
        codeExamples: ``
    },
    {
        propsName: 'columns',
        desc: '表格列详情配置， 详情见 Table Column 配置详情',
        instancetType: 'Array[Object]',
        codeExamples: ``
    },
    {
        propsName: 'rowSelection',
        desc: '行数据选择配置， 详情见 Table rowSelection 配置详情',
        instancetType: 'Object',
        codeExamples: `{ key: 'key' }`
    }
];

const ColumnInfoList = [
    {
        propsName: 'title',
        desc: '表格列 列头名称',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'key | dataKey | dataIndex',
        desc: '表格列 获取 dataSource对象内字段 映射 Field 配置',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'percentWidth',
        desc: '表格列 设置列宽占比。 （ 表格列宽逻辑： 列宽按percentWidth百分比计算， 未设置percentWidth的列会在剩下的宽度中平均分配 ）',
        instancetType: 'Number',
        codeExamples: ``
    },
    {
        propsName: 'data | computed',
        desc: '表格列 数据定制方法， 数据维度包装， 类似 vue computed 计算属性， ',
        instancetType: 'Function(rowData: 当前行数据)',
        codeExamples: (
            <div className="code-panel">
                <pre>
                    <code className="language-javascript line-numbers">{`data: function (data) {
    return data && data['nickName'] && 'WAS-' + data['nickName'];
}`}</code>
                </pre>
            </div>
        )
    },
    {
        propsName: 'render',
        desc: '表格列 内部组件定制方法',
        instancetType: 'Function(rowData: 当前行数据)',
        codeExamples: (
            <div className="code-panel">
                <pre>
                    <code className="language-javascript line-numbers">{`render: function (data) {
    return ( data && data['favorite'] &&
        data['favorite'].map((fa, idx) => (
        <span key={idx} className="favorite-tag" style={{}}>
            {fa}
        </span>
    )));
}`}</code>
                </pre>
            </div>
        )
    },
    {
        propsName: 'sort',
        desc: '数据列排序配置， 详细配置见 “排序详情配置”',
        instancetType: 'Object',
        codeExamples: (
            <div className="code-panel">
                <pre>
                    <code className="language-javascript line-numbers">{`{
    enable: true,
    direction: 'asc',
    onChange: sortDirection => {
        this.fetchDataList({ direction: sortDirection, field: 'age' });
    }
}`}</code>
                </pre>
            </div>
        )
    },
    {
        propsName: 'filter',
        desc: '数据列筛选配置， 详细配置见 “筛选详情配置”',
        instancetType: 'Object',
        codeExamples: (
            <div className="code-panel">
                <pre>
                    <code className="language-javascript line-numbers">{`{
    value: null,
    dataSource: [
        { name: '上海', value: '上海' },
        { name: '日本', value: '日本' }
    ],
    onChange: filterValue => {
            this.updateFilterOption('address', filterValue);
            this.fetchDataList();
    }
}`}</code>
                </pre>
            </div>
        )
    }
];

const ColumnSortInfoList = [
    {
        propsName: 'direction',
        desc: `排序初始方式传参， 枚举值包括： null|undefined-不排序 'asc'-正序 'desc'-倒叙`,
        instancetType: 'String',
        codeExamples: ''
    },
    {
        propsName: 'onChange',
        desc: `排序状态变化触发的回调（ 排序状态变化主动更新列表数据源的入口 ）`,
        instancetType: 'Function( direction: 排序方式枚举值 )'
    }
];

const ColumnFilterInfoList = [
    {
        propsName: 'render',
        desc: '筛选弹出框定制组件（ 筛选功能定制化方式多种多样， 故而主推这种全定制化方式， 后续会以 type 方式 逐步推出 ‘date’‘dateRange’... 等标准功能 ）',
        instancetType: 'React Component',
        codeExamples: ''
    },
    {
        propsName: 'search',
        desc: `筛选下拉框是否支持关键字搜索`,
        instancetType: 'boolean',
        codeExamples: ``
    },
    {
        propsName: 'bulk',
        desc: `筛选下拉框是否支持批量选择`,
        instancetType: 'boolean',
        codeExamples: ``
    },
    {
        propsName: 'value',
        desc: `筛选功能 关联值`,
        instancetType: 'AnyThing',
        codeExamples: ``
    },
    {
        propsName: 'dataSource',
        desc: '默认筛选模式下的 筛选框数据源配置',
        instancetType: `Array[{ name: '选项字面值', value: '选项数据值' }...]`,
        codeExamples: ``
    },
    {
        propsName: 'onChange',
        desc: '默认筛选模式下 提交筛选关联值的回调',
        instancetType: 'Function(value: 筛选框提交回调值)',
        codeExamples: ``
    }
];

const RowSelectionInfoList = [
    {
        propsName: 'type',
        desc: `行选择类型： 'checkbox'-多选/'radiobox'-单选 (当前只完成了 Checkbox 的功能开发)`,
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'key',
        desc: `选择关联字段映射数据`,
        instancetType: 'String'
    },
    {
        propsName: 'columnIdx',
        desc: `选择按钮放置于Table列数索引(尚未支持)`,
        todo: true
    }
];

const SampleList = [
    {
        title: '默认',
        component: <CommonTable />,
        info: '常规使用方式',
        codeTxt: codePieces.commonTable
    },
    {
        title: '小尺寸',
        component: <SizeTable />,
        info: `通过 size 属性置为 'tiny',  设置小尺寸表格`,
        codeTxt: codePieces.size
    },
    // {
    //     title: 'Selection 选择模式',
    //     component: <SelectionTableDemo />,
    //     info: '行选择',
    //     codeTxt: codePieces.rowSelection
    // },
    {
        title: 'DataSource Loading',
        component: <DataSourceTableDemo />,
        info: '数据异步加载',
        codeTxt: codePieces.dataSource
    },
    {
        title: '排序',
        component: <SortTableDemo />,
        info: 'Column配置支持排序',
        codeTxt: codePieces.sort
    },
    {
        title: '过滤',
        component: <FilterTableDemo />,
        info: 'Column配置支持过滤',
        codeTxt: codePieces.filter
    },
    {
        title: '自定义列宽',
        component: <CustomRowTableDemo />
    }
    // {
    //     title: '动态改变 DataSource 以及 内部字段内容',
    //     component: <ActiveTableDemo />,
    //     info: '',
    //     codeTxt: codePieces.activeTable
    // }
];

export default class InputDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.ColumnInfoList = ColumnInfoList;
        this.ColumnSortInfoList = ColumnSortInfoList;
        this.ColumnFilterInfoList = ColumnFilterInfoList;
        this.RowSelectionInfoList = RowSelectionInfoList;

        this.DemoTitle = 'Table -- CCUI 表格';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>Table 表格组件， 用于结构化数据展示</div>
                <div>提供多种基础功能： 分页机制， 多选， 排序， 过滤... 等</div>
                <div>
                    当前table组件创建 只支持 “数据配置” 方式， 需要以 dataSource 属性 传入数据源
                    columns 属性 配置每一列的数据映射以及展示方式
                </div>
            </div>
        );
    }

    render() {
        // return (<div style={{ padding: '20px' }}><SortTableDemo /></div>);
        // return (<div style={{ padding: '20px' }}><FilterTableDemo /></div>);

        return (
            <div className="cc-table-demo-page">
                <div className="page">
                    <div className="page-title"> {this.DemoTitle} </div>

                    <div className="page-description">
                        <div className="page-content-title">概述</div>
                        <div className="page-content-body">
                            <div className="content-pg">{this.renderPageComments()}</div>
                        </div>

                        <div className="page-content-title">示例</div>
                        <div className="page-content-body">
                            <div className="content-pg">{this.renderSamples()}</div>
                        </div>

                        <div className="page-content-title">属性Api描述</div>
                        <div className="page-content-body">
                            <div className="props-desc-table">
                                <PropsTable data={this.PropsInfoList} />
                            </div>
                        </div>

                        <div className="page-content-title">Column 配置字段详情</div>
                        <div className="page-content-body">
                            <div className="props-desc-table">
                                <PropsTable data={this.ColumnInfoList} />
                            </div>
                        </div>

                        <div className="page-content-title">排序详情配置</div>
                        <div className="page-content-body">
                            <div className="props-desc-table">
                                <PropsTable data={this.ColumnSortInfoList} />
                            </div>
                        </div>

                        <div className="page-content-title">过滤详情配置</div>
                        <div className="page-content-body">
                            <div className="props-desc-table">
                                <PropsTable data={this.ColumnFilterInfoList} />
                            </div>
                        </div>

                        <div className="page-content-title">行选择配置</div>
                        <div className="page-content-body">
                            <div className="props-desc-table">
                                <PropsTable data={this.RowSelectionInfoList} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}
