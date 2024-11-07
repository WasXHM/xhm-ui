import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            value: 'boboChicken',
            label: '钵钵鸡',
            disabled: true
        },
        {
            value: 0,
            label: '烤鱼'
        },
        {
            value: 'hot',
            label: '火锅',
            disabled: true
        },
        {
            value: 'noodle',
            label: '面条'
        },
        {
            value: 'rice',
            label: '扬州炒饭'
        }
    ];
};

export default function (props) {
    const options = MakeDataList();

    let [dinner, setDinner] = useState();
    let [ selectedDinner, setSelectedDinner ] = useState();
    let [toggle, setToggle] = useState(false);

    let changeDinner = function (value, dinnerData) {
        setDinner(value);
        setSelectedDinner(dinnerData);
    };

    let 今晚吃什么 = selectedDinner ? selectedDinner.label : '待定';

    return (
        <>
        <div>
            <span style={{ fontSize: '13px', marginRight: '10px' }}> 整体禁用： </span>
            <Select
                value={dinner}
                options={options}
                onChange={changeDinner}
                popupClassName="custom-popup-classname"
                disabled
            ></Select>
        </div>
        <div>
            <span style={{ fontSize: '13px', marginRight: '10px' }}> 选项禁用： </span>
            <Select
                value={dinner}
                options={options}
                onChange={changeDinner}
                popupClassName="custom-popup-classname"
            ></Select>
        </div>
        </>
    );
}
