import React, { useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { Calendar, RangeCalendar } from 'xhm-ui';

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
    desc: 'Calendar 的选中日期，格式为 YYYY-MM-DD。',
    instancetType: 'String',
    codeExamples: `'2020-03-11'`
  },
  {
    propsName: 'onChange',
    desc: 'Calendar 选中日期变化时触发，接收 YYYY-MM-DD 日期字符串。',
    instancetType: 'Function',
    codeExamples: `function (selectedDate) {}`
  },
  {
    propsName: 'selectMode',
    desc: 'Calendar 的选择视图：日、月或年。',
    instancetType: `'day' | 'month' | 'year'`,
    codeExamples: `'day'`
  },
  {
    propsName: 'onChangeMode',
    desc: '选择视图变化时触发，接收新的 selectMode。',
    instancetType: 'Function',
    codeExamples: `function (mode) {}`
  },
  {
    propsName: 'withTodayBtn',
    desc: '是否在底部显示“今天”快捷入口。',
    instancetType: 'Boolean',
    codeExamples: `false`
  },
  {
    propsName: 'style',
    desc: '附加到 Calendar 最外层节点的内联样式。',
    instancetType: 'Object',
    codeExamples: `{{ width: 280 }}`
  },
  {
    propsName: 'viewDate',
    desc: '当前面板所展示的日期坐标，可只精确到月份。',
    instancetType: 'String',
    codeExamples: `'2020-03' (可只精确到月份)`
  },
  {
    propsName: 'onNav',
    desc: '通过头部按钮切换面板日期时触发，接收新的 viewDate。',
    instancetType: 'Function',
    codeExamples: `function (viewDate) {}`
  },
  {
    propsName: 'max',
    desc: 'Calendar 可选日期的最大值。',
    instancetType: 'String',
    codeExamples: `'2020-03-01'`
  },
  {
    propsName: 'min',
    desc: 'Calendar 可选日期的最小值。',
    instancetType: 'String',
    codeExamples: `'2020-01-01'`
  },
  {
    propsName: 'weekRowCount',
    desc: '日视图固定展示的周行数，多日历并排时可用于高度对齐。',
    instancetType: 'Number',
    codeExamples: `6`
  },
  {
    propsName: 'RangeCalendar.value',
    desc: '范围日历的已选区间。第一次选择后结束值为 null，第二次选择后会自动按日期先后排序。',
    instancetType: 'Array<String>',
    codeExamples: `['2024-05-08', '2024-05-14']`
  },
  {
    propsName: 'RangeCalendar.onChange',
    desc: '区间变化时触发，接收 [startDate, endDate]；区间尚未完成时 endDate 为 null。',
    instancetType: 'Function',
    codeExamples: `dateRange => {}`
  },
  {
    propsName: 'RangeCalendar.onHoverChange',
    desc: '选择起点后移动指针时触发，返回当前预览区间；离开日期单元格时返回 [null, null]。',
    instancetType: 'Function',
    codeExamples: `hoverRange => {}`
  },
  {
    propsName: 'RangeCalendar.hoverSelectedStartDate',
    desc: '外部指定的区间预览起点，主要用于多个 RangeCalendar 之间同步悬停效果。',
    instancetType: 'String',
    codeExamples: `'2024-05-08'`
  },
  {
    propsName: 'RangeCalendar.hoverSelectedEndDate',
    desc: '外部指定的区间预览终点，通常与 hoverSelectedStartDate 配套使用。',
    instancetType: 'String',
    codeExamples: `'2024-05-14'`
  }
];

const Demo1 = function (props) {
  return (
    <div style={{ textAlign: 'center' }}>
      <Calendar style={{ display: 'inline-block' }} />
    </div>
  );
};

const RangeCalendarDemo = function () {
  const [value, setValue] = useState(['2024-05-08', '2024-05-14']);
  const [hoverValue, setHoverValue] = useState([null, null]);
  const formatRange = range => (range || []).filter(Boolean).join(' 至 ') || '请选择起止日期';

  return (
    <div className="docs-demo-stack">
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <RangeCalendar
          value={value}
          viewDate="2024-05"
          hoverSelectedStartDate={hoverValue[0]}
          hoverSelectedEndDate={hoverValue[1]}
          onChange={setValue}
          onHoverChange={setHoverValue}
          style={{ display: 'inline-block' }}
        />
      </div>
      <div className="docs-demo-output" style={{ marginTop: 16, color: '#454b54', lineHeight: 1.7 }}>
        <div><strong>已选区间：</strong>{formatRange(value)}</div>
        <div><strong>悬停预览：</strong>{formatRange(hoverValue)}</div>
      </div>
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
    title: 'RangeCalendar 日期区间',
    component: <RangeCalendarDemo />,
    info: 'RangeCalendar 复用 Calendar 的导航与视图能力，并将 value、onChange 扩展为起止日期数组。首次点击确定起点，再次点击完成区间。',
    codeTxt: `function RangeCalendarDemo() {
  const [value, setValue] = useState(['2024-05-08', '2024-05-14']);
  const [hoverValue, setHoverValue] = useState([null, null]);

  return (
    <RangeCalendar
      value={value}
      viewDate="2024-05"
      hoverSelectedStartDate={hoverValue[0]}
      hoverSelectedEndDate={hoverValue[1]}
      onChange={setValue}
      onHoverChange={setHoverValue}
    />
  );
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

export default class CalendarDemoPage extends DemoPage {
  constructor(props) {
    super(props);

    this.PropsInfoList = PropsInfoList;
    this.DemoTitle = 'Calendar 日历';

    this.SampleList = SampleList;
  }

  renderPageComments() {
    return (
      <div>
        <p>
          Calendar 提供日、月、年三种选择视图，以及面板导航、日期边界和固定周行数配置。
          适合在日期选择器之外独立展示日历面板。
        </p>
        <p>
          同一组件家族还导出 <code>RangeCalendar</code>。它使用两个日期组成 value，
          并通过悬停预览帮助用户确认连续区间。
        </p>
      </div>
    );
  }
}
