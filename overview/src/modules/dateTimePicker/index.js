import React, { Component } from 'react';
import ReactDom from 'react-dom';

import DemoPage from './../../components/DemoPage';
import moment from 'moment';

import { Accordion, DatePicker, DateTimePicker } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '选中日期时刻',
        instancetType: 'String',
        codeExamples: `"2021-07-16 05:07:06"`
    },
    {
        propsName: 'placeholder',
        desc: 'PlaceHolder',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'timeMode',
        desc: '时间精确度设置， 通过标准时刻 Format 控制 时间精确度, 默认 HH:mm:ss',
        instancetType: 'String',
        codeExamples: `"HH:mm:ss", "HH:mm", "HH", "mm:ss"`
    },
    {
        propsName: 'require',
        desc: `标识是否必填`,
        instancetType: 'Boolen',
        codeExamples: `默认 false`
    },
    {
        propsName: 'onChange',
        desc: 'Change事件, 传入参数为当前被选中的日期时刻字符串',
        instancetType: 'Function',
        codeExamples: `function (selectedDateTime) {}`
    }
];

const SampleList = [
    {
        title: '默认',
        component: (
            <div>
                <DateTimePicker
                    min={'2022-09-15 01:59:59'}
                    max={'2022-09-18 12:20:20'}
                    nowBtn={false}
                    onChange={value =>
                        (document.getElementById('J_valueReceiver').innerHTML = value)
                    }
                />
                <span style={{ marginLeft: '20px' }}>
                    {' '}
                    Value: <span id="J_valueReceiver"></span>
                </span>
            </div>
        ),
        info: `常规用法`,
        codeTxt: `function (props) {
            return (<div>
                <DatePicker onChange={value => (document.getElementById('J_valueReceiver').innerHTML = value)} />
                <span style={{ marginLeft: '20px' }}> Value: <span id="J_valueReceiver"></span></span>
            </div>);
        }`
    },
    // {
    //     title: '时间格式',
    //     component: (
    //         <div>
    //             <DateTimePicker
    //                 onChange={value =>
    //                     (document.getElementById('J_valueReceiver2').innerHTML = value)
    //                 }
    //                 timeMode="HH"
    //             />
    //             <span style={{ marginLeft: '20px' }}>
    //                 {' '}
    //                 Value: <span id="J_valueReceiver2"></span>
    //             </span>
    //         </div>
    //     ),
    //     info: `定制时间精确度`,
    //     codeTxt: `function (props) {
    //         return (<div>
    //             <DatePicker timeMode="HH:mm" onChange={value => (document.getElementById('J_valueReceiver').innerHTML = value)} />
    //             <span style={{ marginLeft: '20px' }}> Value: <span id="J_valueReceiver"></span></span>
    //         </div>);
    //     }`
    // },
    // {
    //     title: 'Require 标识',
    //     component: (
    //         <div style={{ textAlign: 'center', paddingBottom: '20px' }}>
    //             <DateTimePicker placeholder="请选择具体日期时刻" require />
    //         </div>
    //     ),
    //     info: '标识是否必填',
    //     codeTxt: `function (props) {
    //         return (
    //             <div style={{ textAlign: 'center', paddingBottom: '20px' }}>
    //                 <DatePicker placeholder="Input Date" require />
    //             </div>
    //         );
    //     }`
    // }
];

export default class DatePickerDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'DateTimePicker -- CCUI 日期时刻选择器 组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>DateTimePicker 组件 日期时刻选择器</div>
            </div>
        );
    }
}
