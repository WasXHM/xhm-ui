import React, { Component } from 'react';

import PropsTable from './PropsTable';
import SampleBox from './SampleBox';
import { TranslateWrapper as Tw } from 'xhm-ui';

// const PropsInfoList = [
//     {
//         propsName: 'toggle',
//         desc: '下拉开关',
//         instancetType: 'Boolean',
//         codeExamples: `默认: false`
//     },
//     {
//         propsName: 'toggleMode',
//         desc: `下拉展开模式，'show'-“显隐” / 'if'-“创建销毁”`,
//         instancetType: 'String',
//         codeExamples: `默认: 'show'`
//     },
//     {
//         propsName: 'outsideClick',
//         desc: '下拉框外点击事件, 只有该下拉框组件在打开的时候， 该事件才会激活',
//         instancetType: 'Function',
//         codeExamples: `function () { this.setState({ toggle: false }); }`
//     },
//     {
//         propsName: 'style',
//         desc: 'Style',
//         instancetType: 'Object',
//         codeExamples: `针对DropDown组件最外层DOM的InlineStyle定制`
//     }
// ]

export default class DemoPage extends Component {
  constructor(props) {
    super(props);

    this.PropsInfoList = [];

    this.DemoTitle = '';

    this.SampleList = [];
  }

  renderPageComments() {
    return <div>COMMENTS</div>;
  }

  renderSamples(sampleList) {
    return (sampleList || this.SampleList).map((sample, idx) => <SampleBox key={idx} {...sample}></SampleBox>);
  }

  render() {
    return (
      <div className="page">
        <div className="page-title"> <Tw>{this.DemoTitle}</Tw> </div>

        <div className="page-description">
          <div className="page-content-title"><Tw>概述</Tw></div>
          <div className="page-content-body">
            <div className="content-pg">{this.renderPageComments()}</div>
          </div>

          <div className="page-content-title"><Tw>示例</Tw></div>
          <div className="page-content-body">
            <div className="content-pg">{this.renderSamples()}</div>
          </div>

          <div className="page-content-title"><Tw>属性Api描述</Tw></div>
          <div className="page-content-body">
            <div className="props-desc-table">
              <PropsTable data={this.PropsInfoList} />
            </div>
          </div>
        </div>
      </div>
    );
  }
}
