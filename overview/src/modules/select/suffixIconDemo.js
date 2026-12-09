import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            value: 'boboChicken',
            name: '钵钵鸡'
        },
        {
            value: 'fish',
            name: '烤鱼'
        },
        {
            value: 'hot',
            name: '火锅'
        },
        {
            value: 'noodle',
            name: '面条'
        },
        {
            value: 'rice',
            name: '扬州炒饭'
        }
    ];
};

export default function (props) {
    const options = MakeDataList();

    // let [ dinner, setDinner ] = useState(options[0].value);
    let [dinner, setDinner] = useState();

    let selectedDinner = options.find(function (opt) {
        return opt.value === dinner;
    }); //.name;
    let 今晚吃什么 = selectedDinner ? selectedDinner.name : '待定';

    return (
        <div className="docs-demo-stack">
        <div>
            <Select
                value={dinner}
                options={options}
                onChange={setDinner}
                suffixIcon={'cuicon-folder1'}
            ></Select>
        </div>
        <span className="docs-demo-output">今晚吃什么: {今晚吃什么}</span>
        <div>
            <Select
                value={dinner}
                options={options}
                onChange={setDinner}
                suffixIcon={
                    <span className="icon-drop iconfont cuicon-expand_filled"></span>
                }
            ></Select>
        </div>
        <span className="docs-demo-output">今晚吃什么: {今晚吃什么}</span>
        <div>
            <Select
                value={dinner}
                options={options}
                onChange={setDinner}
                suffixIcon={
                    function () { return <span className="icon-drop iconfont cuicon-info"></span>; }
                }
                style={{width: '100px'}}
            ></Select>
        </div>
        <span className="docs-demo-output">今晚吃什么: {今晚吃什么}</span>
        </div>
    );
}
