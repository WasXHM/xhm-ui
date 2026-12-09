import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    return ['钵钵鸡', '烤鱼', '火锅', '面条', '扬州炒饭'];
};

export default function (props) {
    let [dinner, setDinner] = useState();

    let 今晚吃什么 = dinner || '待定';

    return (
        <div className="docs-demo-stack">
            <Select options={MakeDataList()} value={dinner} onChange={setDinner}></Select>
            <div className="docs-demo-output"><span>今晚吃什么: {今晚吃什么}</span></div>
        </div>
    );
}
