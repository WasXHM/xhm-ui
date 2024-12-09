import React, { Component } from 'react';

import DemoPage from './../../components/DemoPage';

import { Calendar, CalendarGroup } from 'xhm-ui';

// import ModeDemo from './modeDemo';
// import ChangeDemo from './changeDemo';
// import TodayBtnDemo from './todayBtnDemo';

// import codePieces from './codePieces';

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
      <CalendarGroup count={6} style={{ display: 'inline-block' }} />
    </div>
  );
};

const CalendarDemo = function (props) {
    return (
        <div style={{ textAlign: 'center' }}>
            <Calendar viewDate={'2022-03'} style={{ display: 'inline-block' }} />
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
  }, {
    
    title: '默认',
    component: <CalendarDemo />,
    info: '常规使用方式',
    codeTxt: `function (props) {
        return <Calendar />;
    }`
  }
];

export default class DropDownDemoPage extends DemoPage {
  constructor(props) {
    super(props);

    this.PropsInfoList = PropsInfoList;
    this.DemoTitle = 'CalendarGroup -- CCUI 日历组合 组件';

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
