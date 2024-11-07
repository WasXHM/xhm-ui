import React, { Component } from 'react';
import ReactDom from 'react-dom';

import DemoPage from './../../components/DemoPage';

import { Accordion, DatePicker } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '选中日期（ YYYY-MM-DD ）',
        instancetType: 'String'
    },
    {
        propsName: 'placeholder',
        desc: 'PlaceHolder',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'require',
        desc: `标识是否必填`,
        instancetType: 'Boolen',
        codeExamples: `默认 false`
    },
    {
        propsName: 'onChange',
        desc: 'Change事件, 传入参数为当前被选中的日期字符串',
        instancetType: 'Function',
        codeExamples: `function (selectedDate) {}`
    }
];

const SampleList = [
    {
        title: '默认',
        component: (
            <div>
                <DatePicker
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
    {
        title: 'Require 标识',
        component: (
            <div style={{ textAlign: 'center' }}>
                <DatePicker require />
            </div>
        ),
        info: '标识是否必填',
        codeTxt: `function (props) {
            return (
                <div style={{ textAlign: 'center', paddingBottom: '20px' }}>
                    <DatePicker placeholder="Input Date" require />
                </div>
            );
        }`
    }
];

export default class DatePickerDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'DatePicker -- CCUI 日期选择器 组件';

        this.SampleList = SampleList;

        this.state = {
            someState: ''
        };
    }

    componentDidMount() {
        // DemoPage.prototype.componentDidMount.call(this);

        setTimeout(() => {
            this.setState({ someState: 'newWord' });
        }, 2000);
    }

    renderPageComments() {
        return (
            <div>
                <div>DatePicker 组件 日期选择器 {this.state.someState}</div>
            </div>
        );
    }
}
