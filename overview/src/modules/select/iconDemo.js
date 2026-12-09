import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            value: 'segment',
            name: '人群交并差',
            icon: 'cuicon-crowd'
        },
        {
            value: 'attr',
            name: '标签/属性',
            icon: 'cuicon-folder1'
        },
        {
            value: 'action',
            name: '行为模型',
            icon: 'cuicon-calendar'
        },
        {
            value: 'objectRelation',
            name: '对象关系',
            icon: 'cuicon-rubbish'
        },
        {
            value: 'sql',
            name: 'SQL执行',
            icon: 'cuicon-code'
        },
        {
            value: 'other',
            name: '其他方式'
        },
        {
            value: 'waiting',
            name: '敬请期待'
        }
    ];
};

export default function (props) {
    const options = MakeDataList();

    let [value, setValue] = useState();

    let selectedValue = options.find(function (opt) {
        return opt.value === value;
    });
    let name = selectedValue ? selectedValue.name : '待定';

    return (
        <div className="docs-demo-stack">
            <Select
                value={value}
                options={options}
                onChange={setValue}
                icon={'cuicon-night'}
            ></Select>
            <span className="docs-demo-output">人群构建方式: {name}</span>
        </div>
    );
}
