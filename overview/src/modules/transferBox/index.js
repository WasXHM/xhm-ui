import React, { Component, useState, useEffect } from 'react';
import ReactDom from 'react-dom';

import DemoPage from './../../components/DemoPage';

import { Piece, TransferBox } from 'xhm-ui';


const PropsInfoList = [
    {
        propsName: 'value',
        desc: '选中值列表',
        instancetType: 'Array',
        codeExamples: `[ "EN1", "EN3" ... ]`
    },
    {
        propsName: 'options',
        desc: '可选对象列表, 数据源, 数组类型, 内部元素 支持多种格式。',
        instancetType: 'Array',
        codeExamples: `Array[String]: 选中value与元素值本身关联，\r\nArray[{ value/id/key: String, label/name: String }]: 选中值与 value 字段关联`
    },
    {
        propsName: 'searchAble',
        desc: `是否支持搜索`,
        instancetType: 'Boolen',
        codeExamples: `默认 true`
    },
    {
        propsName: 'onChange',
        desc: 'Change事件, 传入参数为当前被选中值',
        instancetType: 'Function',
        codeExamples: `function (newSelectedValues) {}`
    }
];

const Demo = function (props) {
    let [ selectedFoods, setSelectedFoods ] = useState([]);
    let [ foods, setFoods ] = useState([
        { value: 'hotPot-hotPot-hotPot', name: 'hotPot-hotPot-hotPot' },
        { value: 'hotPot', name: 'hotPot' },
        { value: 'boboChicken-boboChicken-boboChicken-boboChicken', name: 'boboChicken-boboChicken-boboChicken-boboChicken' },
        { value: 'fish', name: 'fish' },
        { value: 'milk', label: 'milk' },
        { value: 'milk2', label: 'milk2' },
        { value: 'milk3', label: 'milk3' },
        { value: 'milk4', label: 'milk4' },
        { value: 'milk5', label: 'milk5' },
    ]);

    return (
        <div>
            <TransferBox value={selectedFoods} options={foods} onChange={setSelectedFoods} />

            <div style={{ marginTop: '8px' }}>
            {
                selectedFoods && selectedFoods.map(foodId => (
                    <Piece key={foodId}>{foodId}</Piece>
                ))
            }
            </div>
        </div>
    );
}

const SampleList = [
    {
        title: '默认',
        component: <Demo />,
        info: `常规用法`,
        codeTxt: `
const Demo = function (props) {
    let [ selectedFoods, setSelectedFoods ] = useState([]);
    let [ foods, setFoods ] = useState([
        { value: 'hotPot-hotPot-hotPot', name: 'hotPot-hotPot-hotPot' },
        { value: 'hotPot', name: 'hotPot' },
        { value: 'boboChicken-boboChicken-boboChicken-boboChicken', name: 'boboChicken-boboChicken-boboChicken-boboChicken' },
        { value: 'fish', name: 'fish' },
        { value: 'milk', label: 'milk' },
        { value: 'milk2', label: 'milk2' },
        { value: 'milk3', label: 'milk3' },
        { value: 'milk4', label: 'milk4' },
        { value: 'milk5', label: 'milk5' },
    ]);

    return (
        <div>
            <TransferBox value={selectedFoods} options={foods} onChange={setSelectedFoods} />
        </div>
    );
}
        `
    }
];

export default class DatePickerDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'TransferBox -- CCUI 穿梭框 组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>TransferBox 组件 穿梭框</div>
            </div>
        );
    }
}
