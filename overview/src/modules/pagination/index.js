import React, { Component , useState } from 'react';
import { Pagination,Button } from 'xhm-ui';
import DemoPage from './../../components/DemoPage';
import codePieces from "../button/codePieces";

const PropsInfoList = [
  {
    propsName: 'total',
    desc: '总条数',
    instancetType: 'Number',
    codeExamples: '必填'
  },
  {
    propsName: 'pageSize',
    desc: '每页条目数',
    instancetType: 'Number',
    codeExamples: '必填'
  },
  {
    propsName: 'pageIndex',
    desc: '当前页码',
    instancetType: 'Number',
    codeExamples: '非必填，最小值“1”'
  },
  {
    propsName: 'onChange',
    desc: '分页改变回调',
    instancetType: 'Function',
    codeExamples: `接受 1 个对象解构参数， {pageIndex, pageSize}。 示例： function ({pageIndex, pageSize}) {}`
  },
  {
    propsName: 'disabled',
    desc: '不可用状态',
    instancetType: 'Boolean',
    codeExamples: `默认 false`
  }
];

const Demo1 = function (props) {
    let [paginationInfo, setPaginationInfo] = useState({
      total:100,
      pageSize:10,
      pageIndex:1
    });
    let handle = function (props) {
       const info = {
         total:50,
         pageIndex:1,
         pageSize:30

       }
      setPaginationInfo(info);
    }
    return (
      <div style={{ textAlign: 'center' }}>
         <Button  type="primary" onClick={handle}>点击更改pageIndex</Button>
         <Pagination
           total={paginationInfo.total}
           pageSize={paginationInfo.pageSize}
           pageIndex={paginationInfo.pageIndex}
           onChange={paginationInfo.onChange}
         >分页 </Pagination>
      </div>
    );
}

const SampleList = [
    {
        title: '默认',
        component: <Demo1 />,
        info: '常规使用方式',
        codeTxt: `function (props) {
        return <Pagination ></Pagination>;
       }`
    },
]



export default class PaginationDemoPage extends DemoPage {
  constructor(props) {
    super(props);

    this.PropsInfoList = PropsInfoList;
    this.DemoTitle = 'Pagination -- CCUI 分页 组件';

    this.SampleList = SampleList;
  }

  renderPageComments() {
    return (
      <div>
        <div>Pagination 组件 分页</div>
      </div>
    );
  }
}
