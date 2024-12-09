import React, { Component } from 'react';

import DemoPage from './../../components/DemoPage';

import { Calendar } from 'xhm-ui';

import ModeDemo from './modeDemo';
import ChangeDemo from './changeDemo';
import TodayBtnDemo from './todayBtnDemo';
import EnableRangeDemo from './enableRangeDemo';
import WeekRowCountDemo from './weekRowCountDemo';
import ViewDate from './viewDate';

import codePieces from './codePieces';

const PropsInfoList = [
  {
    propsName: 'value',
    desc: '选中日期(YYYY-MM-DD)',
    instancetType: 'String',
    codeExamples: `'2020-03-11'`
  },
  {
    propsName: 'onChange',
    desc: '选中日期变化事件',
    instancetType: 'Function',
    codeExamples: `function (selectedDate) {}`
  },
  {
    propsName: 'selectMode',
    desc: `视图模式(天/月/年)`,
    instancetType: 'String',
    codeExamples: `'day': 天选择视图, 'month': 月选择视图, 'year': 年选择视图`
  },
  {
    propsName: 'onChangeMode',
    desc: `视图模式改变触发事件`,
    instancetType: 'Function',
    codeExamples: `function (mode) {}`
  },
  {
    propsName: 'withTodayBtn',
    desc: '底部是否需要跳转“今天”按钮',
    instancetType: 'Boolen',
    codeExamples: `默认 false`
  },
  {
    propsName: 'style',
    desc: 'Style',
    instancetType: 'Object',
    codeExamples: `针对Calendar组件最外层DOM的InlineStyle定制`
  },
  {
    propsName: 'viewDate',
    desc: '展示日期月份',
    instancetType: 'String',
    codeExamples: `'2020-03' (可只精确到月份)`
  },
  {
    propsName: 'onNav',
    desc: `展示月份日期变化触发事件`,
    instancetType: 'Function',
    codeExamples: `function (viewDate) {}`
  },
  {
    propsName: 'max',
    desc: '控制可选范围 - 最大值',
    instancetType: 'String',
    codeExamples: `'2020-03-01'`
  },
  {
    propsName: 'min',
    desc: '控制可选范围 - 最小值',
    instancetType: 'String',
    codeExamples: `'2020-01-01'`
  },
  {
    propsName: 'weekRowCount',
    desc: '月模式下， 配置固定周行数， （ 可用于多日历排布是，高度对齐 ）',
    instancetType: 'Number',
    codeExamples: `6`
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
  {
    title: '日历视图模式',
    component: <ModeDemo />,
    info: '日历组件支持“天/月/年”模式',
    codeTxt: codePieces.modeDemo
  },
  {
    title: '选中日期事件',
    component: <ChangeDemo />,
    info: 'onChange 事件',
    codeTxt: codePieces.changeDemo
  },
  {
    title: '底部“今天”按钮',
    component: <TodayBtnDemo />,
    info: '底部跳转“今天”按钮',
    codeTxt: codePieces.todayBtnDemo
  },
  {
    title: '展示特定月份面板',
    component: <ViewDate />,
    info: `初始展示日期月份坐标（可只精确到月份）`,
    codeTxt: codePieces.viewDate
  },
  {
    title: '控制可选范围',
    component: <EnableRangeDemo />,
    info: `通过提供 max， min 属性值， 控制日期可选范围。 
max: moment(moment().add(1, 'M').format('YYYY-MM') + '-01').add(-1, 'd'), // 当月最后一天
min: moment().format('YYYY-MM') + '-01' // 当月第一天
    `,
    codeTxt: codePieces.enableRangeDemo
  },
  {
    title: '控制固定周行数',
    component: <WeekRowCountDemo />,
    info: `固定行数设置 - 多日历模式可用于对齐版面`,
    codeTxt: codePieces.weekRowCountDemo
  }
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
