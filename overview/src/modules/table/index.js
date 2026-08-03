import React from 'react';

import DemoPage from './../../components/DemoPage';

import CommonTable from './common';
import SizeTable from './size';
import SelectionTableDemo from './selection';
import DataSourceTableDemo from './dataSource';
import SortTableDemo from './sort';
import FilterTableDemo from './filter';
import CustomRowTableDemo from './customRow';

import codePieces from './codePieces';

const PropsInfoList = [
    {
        propsName: 'dataSource',
        desc: '行数据数组。每个对象代表一行，列配置负责读取和渲染字段。',
        instancetType: 'Array<Object>',
        codeExamples: "[{ id: 1, name: '小红帽' }]"
    },
    {
        propsName: 'columns',
        desc: '列定义数组，支持字段计算、自定义渲染、列宽、固定列、排序和筛选。',
        instancetType: 'Array<Column>',
        codeExamples: "[{ title: '姓名', key: 'name', data: row => row.name }]"
    },
    {
        propsName: 'loading',
        desc: '在表格内容上显示加载遮罩。',
        instancetType: 'Boolean',
        codeExamples: '默认 false'
    },
    {
        propsName: 'size',
        desc: '表格密度。当前样式提供 tiny 紧凑尺寸。',
        instancetType: "'tiny' | undefined",
        codeExamples: "size=\"tiny\""
    },
    {
        propsName: 'rowSelection',
        desc: '行多选配置。当前可运行实现为 checkbox，多选控件固定在第一列。',
        instancetType: 'RowSelection | undefined',
        codeExamples: "{ type: 'checkbox', key: 'id', onChange: setSelectedIds }"
    },
    {
        propsName: 'pagination',
        desc: '分页配置，原样传给 Pagination；未传时不显示分页器。',
        instancetType: 'Object',
        codeExamples: '{ total, pageIndex, pageSize, onChange }'
    },
    {
        propsName: 'expandRow',
        desc: '展开行配置。可通过 render、data、dataIndex 或 key 提供展开内容。',
        instancetType: 'Object',
        codeExamples: '{ initExpandedIndexes: [0], render: (row, rowIndex) => ... }'
    },
    {
        propsName: 'rowClassName',
        desc: '为数据行追加类名，可传固定字符串或按行计算。',
        instancetType: 'String | Function(row, rowIndex)',
        codeExamples: "(row, index) => index % 2 ? 'is-odd' : ''"
    },
    {
        propsName: 'rowStyle',
        desc: '为数据行追加样式，可传对象或按行计算。',
        instancetType: 'Object | Function(row, rowIndex)',
        codeExamples: '(row, index) => ({ background: index % 2 ? ... : ... })'
    },
    {
        propsName: 'className / style / id',
        desc: '附加到表格根节点的类名、行内样式和 DOM id。',
        instancetType: 'String | Object',
        codeExamples: '—'
    },
    {
        propsName: 'columns[].title / name',
        desc: '列头内容，优先读取 name，随后读取 title。',
        instancetType: 'ReactNode',
        codeExamples: "title: '姓名'"
    },
    {
        propsName: 'columns[].key / dataKey / dataIndex',
        desc: '行对象的字段索引。当前源码的直接取值分支存在已知运行时缺陷，修复前请同时使用 data 或 render。',
        instancetType: 'String',
        codeExamples: "key: 'name'"
    },
    {
        propsName: 'columns[].data / computed',
        desc: '计算单元格文本，参数为当前行和完整数据源。data 优先于 computed。',
        instancetType: 'Function(row, dataSource)',
        codeExamples: 'data: row => row.name'
    },
    {
        propsName: 'columns[].render',
        desc: '完全自定义单元格内容；优先级高于 data、computed 和字段索引。',
        instancetType: 'Function(row, rowIndex, columnIndex, dataSource)',
        codeExamples: 'render: row => <strong>{row.name}</strong>'
    },
    {
        propsName: 'columns[].percentWidth',
        desc: '百分比列宽；未设置的列会分配剩余空间。',
        instancetType: 'Number | numeric String',
        codeExamples: '30'
    },
    {
        propsName: 'columns[].cellStyle',
        desc: '应用到表头和该列数据单元格的行内样式，也可通过 width/minWidth 进入固定宽度模式。',
        instancetType: 'Object',
        codeExamples: "{ minWidth: 160, textAlign: 'left' }"
    },
    {
        propsName: 'columns[].fixed / fix',
        desc: '将列固定在横向滚动容器的一侧；支持 true、left 或 right。',
        instancetType: 'Boolean | String',
        codeExamples: "fixed: 'left'"
    },
    {
        propsName: 'columns[].sort',
        desc: '排序配置。点击时按 null → asc → desc → null 循环；无 onChange 时执行内置数值排序。',
        instancetType: 'SortOption',
        codeExamples: '{ enable: true, direction: null, onChange: direction => ... }'
    },
    {
        propsName: 'columns[].filter',
        desc: '筛选配置。可使用候选数据源、date-range 类型，或 render 返回自定义筛选组件。',
        instancetType: 'FilterOption',
        codeExamples: '{ value, dataSource, search: true, bulk: true, onChange }'
    },
    {
        propsName: 'sort.enable / direction / onChange',
        desc: '控制排序入口、初始方向和状态变化回调。direction 为 asc、desc 或 null。',
        instancetType: 'Boolean | String | Function',
        codeExamples: "{ enable: true, direction: 'asc', onChange }"
    },
    {
        propsName: 'filter.enable / value / onChange',
        desc: '控制筛选入口、当前筛选值与提交回调。数组为空时会以 null 提交。',
        instancetType: 'Boolean | Any | Function',
        codeExamples: '{ value: null, onChange: setFilterValue }'
    },
    {
        propsName: 'filter.dataSource / search / bulk',
        desc: '默认筛选面板的候选项，以及搜索、批量选择开关。',
        instancetType: 'Array<Object> | Boolean',
        codeExamples: "{ dataSource: [{ name: '上海', value: '上海' }], search: true }"
    },
    {
        propsName: 'filter.type / render',
        desc: "type='date-range' 使用日期范围筛选；render 可返回完全自定义的筛选组件。",
        instancetType: 'String | Function',
        codeExamples: "type: 'date-range'"
    },
    {
        propsName: 'rowSelection.key / dataIndex / data',
        desc: '生成每行的选择标识。优先读取 data 函数，其次 dataIndex 或 key。',
        instancetType: 'String | Function(row)',
        codeExamples: "key: 'id'"
    },
    {
        propsName: 'rowSelection.value',
        desc: '初始化或从外部同步的已选标识数组。',
        instancetType: 'Array',
        codeExamples: '[1, 3]'
    },
    {
        propsName: 'rowSelection.bulk',
        desc: '是否显示表头全选控件。',
        instancetType: 'Boolean',
        codeExamples: '默认 true'
    },
    {
        propsName: 'rowSelection.onChange',
        desc: '选择变化后触发，返回已选标识数组。行数据的 checkAble=false 可禁用该行。',
        instancetType: 'Function(selectedValues)',
        codeExamples: 'selectedValues => setSelectedValues(selectedValues)'
    }
];

const SampleList = [
    {
        title: '基础表格',
        component: <CommonTable />,
        info: '通过 dataSource 提供行，通过 columns 的 data 或 render 定义每个单元格。',
        codeTxt: codePieces.commonTable
    },
    {
        title: '紧凑尺寸',
        component: <SizeTable />,
        info: "设置 size='tiny' 减少单元格留白，适合信息密度较高的区域。",
        codeTxt: codePieces.size
    },
    {
        title: '行选择',
        component: <SelectionTableDemo />,
        info: 'rowSelection 在第一列注入复选框，并通过 onChange 返回完整的已选标识数组。',
        codeTxt: codePieces.rowSelection
    },
    {
        title: '异步加载与分页',
        component: <DataSourceTableDemo />,
        info: 'loading 负责加载遮罩，pagination 配置负责页码与页容量切换。',
        codeTxt: codePieces.dataSource
    },
    {
        title: '列排序',
        component: <SortTableDemo />,
        info: 'sort 可使用内置数值排序，也可在 onChange 中请求新的服务端数据。',
        codeTxt: codePieces.sort
    },
    {
        title: '列筛选',
        component: <FilterTableDemo />,
        info: 'filter 支持候选项筛选、搜索、多选和日期范围模式。',
        codeTxt: codePieces.filter
    },
    {
        title: '固定列与自适应列宽',
        component: <CustomRowTableDemo />,
        info: 'percentWidth、cellStyle 与 fix/fixed 可组合出固定列和横向滚动布局。'
    }
];

export default class TableDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Table 表格';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Table 用 dataSource 与 columns 展示结构化数据，并提供加载、分页、选择、排序、筛选、展开行和固定列能力。</p>
                <p>列的 render 和 data/computed 是当前最稳定的数据映射入口；复杂交互建议把状态保留在页面层，并通过回调更新数据源。</p>
            </div>
        );
    }
}
