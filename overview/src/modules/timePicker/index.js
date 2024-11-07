import React, { Component, useState, useEffect } from 'react';
import ReactDom from 'react-dom';

import DemoPage from './../../components/DemoPage';

import { Accordion, TimePicker } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '选中时刻（ 默认格式 HH:mm:ss ）',
        instancetType: 'String',
        codeExamples: `"05:07:06"`
    },
    {
        propsName: 'placeholder',
        desc: 'PlaceHolder',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'mode',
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
        codeExamples: `function (selectedTime) {}`
    }
];

const Demo = function (props) {
    let [ time, setTime ] = useState();

    return (
        <div>
            {/*<TimePicker value={time} onChange={setTime} min={"11:11:12"} max={"14:03:12"} />*/}
            <TimePicker value={time} onChange={setTime} />
            <span style={{ marginLeft: "8px" }}>{time}</span>
        </div>
    );
}

const ModeDemo = function (props) {
    let [ time1, setTime1 ] = useState();
    let [ time2, setTime2 ] = useState();
    let [ time3, setTime3 ] = useState();

    return (
        <div>
            <div style={{ margin: "8px 0" }}>
                <span style={{ width: "80px", marginRight: "8px", display: 'inline-block' }}>HH:mm:ss</span>
                <TimePicker value={time1} onChange={setTime1} />
                <span style={{ marginLeft: "8px" }}>{time1}</span>
            </div>
            <div style={{ margin: "8px 0" }}>
                <span style={{ width: "80px", marginRight: "8px", display: 'inline-block' }}>HH:mm</span>
                <TimePicker mode="HH:mm" value={time2} onChange={setTime2} />
                <span style={{ marginLeft: "8px" }}>{time2}</span>
            </div>
            <div style={{ margin: "8px 0" }}>
                <span style={{ width: "80px", marginRight: "8px", display: 'inline-block' }}>HH</span>
                <TimePicker mode="HH" value={time3} onChange={setTime3} style={{ width: "108px" }} />
                <span style={{ marginLeft: "8px" }}>{time3}</span>
            </div>
        </div>
    )
};

const SampleList = [
    {
        title: '默认',
        component: <Demo />,
        info: `常规用法`,
        codeTxt: `
    const Demo = function (props) {
        let [ time, setTime ] = useState();

        return (
            <div>
                <TimePicker value={time} onChange={setTime} />
                <span style={{ marginLeft: "8px" }}>{time}</span>
            </div>
        );
    };`
    },
    {
        title: 'Mode',
        component: <ModeDemo />,
        info: `精确度设置`,
        codeTxt: `
    const ModeDemo = function (props) {
        let [ time1, setTime1 ] = useState();
        let [ time2, setTime2 ] = useState();
        let [ time3, setTime3 ] = useState();

        return (
            <div>
                <div style={{ margin: "8px 0" }}>
                    <span style={{ width: "80px", marginRight: "8px", display: 'inline-block' }}>HH:mm:ss</span>
                    <TimePicker value={time1} onChange={setTime1} />
                    <span style={{ marginLeft: "8px" }}>{time1}</span>
                </div>
                <div style={{ margin: "8px 0" }}>
                    <span style={{ width: "80px", marginRight: "8px", display: 'inline-block' }}>HH:mm</span>
                    <TimePicker mode="HH:mm" value={time2} onChange={setTime2} />
                    <span style={{ marginLeft: "8px" }}>{time2}</span>
                </div>
                <div style={{ margin: "8px 0" }}>
                    <span style={{ width: "80px", marginRight: "8px", display: 'inline-block' }}>HH</span>
                    <TimePicker mode="HH" value={time3} onChange={setTime3} style={{ width: "108px" }} />
                    <span style={{ marginLeft: "8px" }}>{time3}</span>
                </div>
            </div>
        )
    };
`
    }
];

export default class DatePickerDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'TimePicker -- CCUI 时间选择组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>TimePicker 组件 时刻选择器</div>
            </div>
        );
    }
}
