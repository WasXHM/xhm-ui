import React, { Component, useState } from 'react';

import { SuperSelect as Select, Button } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            value: 'segment',
            label: '人群交并差'
        },
        {
            value: 'action',
            label: '行为规则'
        }
    ];
};

export default function (props) {
    const options = MakeDataList();

    let [value, setValue] = useState();
    let [toggle, setToggle] = useState(false);

    let selectedOption = options.find(opt => (opt.value == value));

    return (
        <div className="docs-demo-stack">
            <Select
                placeholder="请选择构建方式"
                value={value}
                options={options}
                onChange={setValue}
                popupClassName="custom-popup-classname"
                toggle={toggle}
                onVisibleChange={setToggle}
            ></Select>
            <span>
                <Button onClick={function () { setToggle(true); }}>{ toggle ? '已开启' : '开启'}</Button>
            </span>
            <span className="docs-demo-output">
                { selectedOption && <span style={{ marginLeft: '10px' }} onClick={function () { setToggle(true); }}>构建方式选用:  {selectedOption.label}</span> }
            </span>
        </div>
    );
}
