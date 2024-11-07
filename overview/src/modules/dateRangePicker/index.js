import React, { useState, Component } from 'react';
import ReactDom from 'react-dom';
import moment from 'moment';

import DemoPage from './../../components/DemoPage';

import { Accordion, Button, DatePicker, DateRangePicker } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '选中日期范围:  [ startDate, endDate ]',
        instancetType: 'Array[String]',
        codeExamples: `[ '2020-03-11', '2021-11-13' ]`
    },
    {
        propsName: 'onChange',
        desc: 'Change事件, 传入参数为当前被选中的日期字符串',
        instancetType: 'Function',
        codeExamples: `function (selectedDate) {}`
    }
];

const CommonDemo = function (props) {
    var [dateRange, setDateRange] = useState(['2020-03-11', '2021-11-13']);

    let changeDateRange = function (value) {
        setDateRange(value);
    };

    return (
        <div>
            <DateRangePicker value={dateRange} onChange={value => changeDateRange(value)} disabled/>
            <span style={{ marginLeft: '20px' }}>
                {' '}
                Value: {dateRange && `${dateRange[0]}~${dateRange[1]}`}
            </span>
        </div>
    );
};

const SickDemo = function (props) {
    var [dateRange, setDateRange] = useState();

    return (
        <div>
            <DateRangePicker value={dateRange} />
            <Button
                style={{ marginLeft: '20px' }}
                onClick={() => {
                    setDateRange([
                        moment().format('YYYY-MM-DD'),
                        moment().add(100, 'years').format('YYYY-MM-DD')
                    ]);
                }}
            >
                {' '}
                百年多病独登台{' '}
            </Button>
        </div>
    );
};

const SampleList = [
    {
        title: '默认',
        component: <CommonDemo />,
        info: `常规用法`,
        codeTxt: `function (props) {
            var [ dateRange, setDateRange ] = useState();

            return (
                <div>
                    <DateRangePicker value={dateRange} onChange={value => setDateRange(value)} />
                    <span style={{ marginLeft: '20px' }}> Value: {dateRange}</span>
                </div>
            )
        }`
    }
];

export default class DatePickerDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'DateRangePicker -- CCUI 日期范围选择器 组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>DateRangePicker 组件 日期范围选择器</div>
            </div>
        );
    }
}
