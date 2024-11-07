import React, { Component } from 'react';

import DemoPage from './../../components/DemoPage';

import { Calendar } from 'xhm-ui';

import ModeDemo from './modeDemo';
import ChangeDemo from './changeDemo';
import TodayBtnDemo from './todayBtnDemo';

import codePieces from './codePieces';

const PropsInfoList = [
  {
    propsName: 'value',
    desc: '选中日期(YYYY-MM-DD)',
    instancetType: 'String',
    codeExamples: `'2020-03-11'`
  },
  {
    propsName: 'selectMode',
    desc: `视图模式(天/月/年)`,
    instancetType: 'String',
    codeExamples: `'day': 天选择视图, 'month': 月选择视图, 'year': 年选择视图`
  },
  {
    propsName: 'onChange',
    desc: '选中日期变化事件',
    instancetType: 'Function',
    codeExamples: `function (selectedDate) {}`
  },
  {
    propsName: 'withTodayBtn',
    desc: '底部是否需要跳转“今天”按钮',
    instancetType: 'Boolen',
    codeExamples: `默认 false`
  },
  {
    propsName: '',
    desc: '',

  },
  {
    propsName: 'style',
    desc: 'Style',
    instancetType: 'Object',
    codeExamples: `针对Calendar组件最外层DOM的InlineStyle定制`
  }
];

const Demo1 = function (props) {
  return (
    <div style={{ textAlign: 'center' }}>
      <Calendar style={{ display: 'inline-block' }} />
    </div>
  );
};

const SampleList = [
  {
    title: '默认',
    component: <Demo1 />,
    info: '常规使用方式',
    codeTxt: `function (props) {
        return <Calendar />;
    }`
  },
  // {
  //   title: '日历视图模式',
  //   component: <ModeDemo />,
  //   info: '日历组件支持“天/月/年”模式',
  //   codeTxt: codePieces.modeDemo
  // },
  // {
  //   title: '选中日期事件',
  //   component: <ChangeDemo />,
  //   info: 'onChange 事件',
  //   codeTxt: codePieces.changeDemo
  // },
  // {
  //   title: 'TodayBtn',
  //   component: <TodayBtnDemo />,
  //   info: '底部跳转“今天”按钮',
  //   codeTxt: codePieces.todayBtnDemo
  // }
];

export default class DropDownDemoPage extends DemoPage {
  constructor(props) {
    super(props);

    this.PropsInfoList = PropsInfoList;
    this.DemoTitle = 'Calendar -- CCUI 日历 组件';

    this.SampleList = SampleList;
  }

  renderPageComments() {
    return (
      <div>
        <div>Calendar</div>
      </div>
    );
  }
}
