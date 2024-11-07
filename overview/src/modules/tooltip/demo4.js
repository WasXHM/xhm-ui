import React, { Component } from 'react';

import ReactDom from 'react-dom';

// import { Calendar, Table } from 'antd';

import { Tooltip, $ccTooltip, Table as CCTable } from 'xhm-ui';

export default class Lzf extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div style={{ padding: '10px' }}>
                <div style={{ padding: '10px', fontSize: '13px' }}>
                    <div style={{ paddingBottom: '4px', fontWeight: 500 }}>$ccTooltip 悬浮提示框全局实例， 用于动态挂载 tooltip 元素到任意Dom节点之上， 不依赖任何上下文渲染顺序， 不限制任意生命周期流程内配置。</div>
                    <div>实例提供两个方法 <span className="content-important">$ccTooltip.appendTooltip</span>, <span className="content-important">$ccTooltip.removeTooltip</span> 分别用于tooltip元素的挂载和卸载 </div>
                    <div>
                        appendTooltip 方法支持2个参数
                        <CCTable
                            columns={[{ key: 'name', title: '名称', percentWidth: 20 }, { key: 'instanceType', title: '数据类型', percentWidth: 20 }, { key: '描述', title: '描述' }]}
                            dataSource={[
                                { 'name': 'dom选择器', 'instanceType': 'STRING', '描述': '[ 必填 ]配置需要挂载的目标Dom节点选择器，格式参考标准dom选择器规范' },
                                { 'name': '模式',
                                    'instanceType': 'STRING',
                                    '描述': '参照Tooltip组件， 提供两种模式 "auto": "根据文本是否溢出自动检测是否需要展示tooltip", "visible": "不管文本是否溢出，始终展示tooltip"； 默认为 auto 模式' }
                            ]}
                            style={{ border: '1px solid #e0e0e0' }}
                        />
                        removeTooltip 方法支持1个参数
                        <CCTable
                            columns={[{ key: 'name', title: '名称', percentWidth: 20 }, { key: 'instanceType', title: '数据类型', percentWidth: 20 }, { key: '描述', title: '描述' }]}
                            dataSource={[
                                { 'name': 'dom选择器', 'instanceType': 'STRING', '描述': '[ 必填 ]配置需要卸载的目标Dom节点选择器，格式参考标准dom选择器规范' }
                            ]}
                            style={{ border: '1px solid #e0e0e0' }}
                        />
                    </div>

                </div>

                <div style={{ padding: '10px', fontSize: '13px' }}>
                    <div style={{ paddingBottom: '4px', fontWeight: 500 }}>基本用法： 为文本节点动态挂载tooltip</div>
                    <div className="any-special-class-selector-001">
                        一些简短的描述， 文本不溢出
                    </div>
                    <div className="any-special-class-selector-001" style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', width: '300px' }}>
                        一些很长的描述， 文本溢出， 一些很长的描述， 文本溢出， 一些很长的描述， 文本溢出， 一些很长的描述， 文本溢出， 一些很长的描述， 文本溢出， 一些很长的描述， 文本溢出， 一些很长的描述， 文本溢出， 一些很长的描述， 文本溢出， 一些很长的描述， 文本溢出， 一些很长的描述， 文本溢出， 一些很长的描述， 文本溢出，
                    </div>
                </div>
                {/*<div style={{ padding: '10px', fontSize: '13px' }}>
                    <div style={{ paddingBottom: '4px', fontWeight: 500 }}>为 AntDesign Calendar 中的日期数字加上强制显示的 Tooltip</div>
                    <div style={{ width: '60%', border: '1px solid #e0e0e0' }}><Calendar fullscreen={false} /></div>
                </div>

                <div style={{ padding: '10px', fontSize: '13px' }}>
                    <div style={{ paddingBottom: '4px', fontWeight: 500 }}>为 AntDesign Table 默认的筛选框可选项中的叶子节点挂载强制显示的 Tooltip</div>
                    <Table columns={columns} dataSource={data} onChange={onChange} />
                </div>*/}

            </div>
        );
    }

    componentDidMount () {
        $ccTooltip.appendTooltip('.any-special-class-selector-001');

        $ccTooltip.appendTooltip('.ant-picker-body .ant-picker-calendar-date-value', 'visible');

        $ccTooltip.appendTooltip('.ant-table-filter-dropdown .ant-tree-node-content-wrapper.ant-tree-node-content-wrapper-normal', 'visible');
    }

    componentWillUnmount() {
        $ccTooltip.removeTooltip('.any-special-class-selector-001');

        $ccTooltip.removeTooltip('.ant-picker-body .ant-picker-calendar-date-value');

        $ccTooltip.removeTooltip('.ant-table-filter-dropdown .ant-tree-node-content-wrapper.ant-tree-node-content-wrapper-normal');
    }
}

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    filters: [
      {
        text: 'Joe',
        value: 'Joe',
      },
      {
        text: 'Category 1',
        value: 'Category 1',
        children: [
          {
            text: 'Yellow',
            value: 'Yellow',
          },
          {
            text: 'Pink',
            value: 'Pink',
          },
        ],
      },
      {
        text: 'Category 2',
        value: 'Category 2',
        children: [
          {
            text: 'Green',
            value: 'Green',
          },
          {
            text: 'Black',
            value: 'Black',
          },
        ],
      },
    ],
    filterMode: 'tree',
    filterSearch: true,
    onFilter: (value, record) => record.name.includes(value),
    width: '30%',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    sorter: (a, b) => a.age - b.age,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    filters: [
      {
        text: 'London',
        value: 'London',
      },
      {
        text: 'New York',
        value: 'New York',
      },
    ],
    onFilter: (value, record) => record.address.startsWith(value),
    filterSearch: true,
    width: '40%',
  },
];
const data = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
  },
  {
    key: '4',
    name: 'Jim Red',
    age: 32,
    address: 'London No. 2 Lake Park',
  },
];
const onChange = (pagination, filters, sorter, extra) => {
  console.log('params', pagination, filters, sorter, extra);
};
