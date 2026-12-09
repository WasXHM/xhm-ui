import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

import { MakeSegmentGroupList } from './data';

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

const SegmentGroups = MakeSegmentGroupList();

export default function (props) {
    const options = SegmentGroups;

    let [groups, setGroups] = useState([]);

    let selectedGroups = options.filter(function (opt) {
        return groups.indexOf(opt.id) > -1;
    }); //.name;
    let selectedGroupNames =
        selectedGroups && selectedGroups.length > 0
            ? selectedGroups.map(d => d.name).join(' , ')
            : '';

    return (
        <div className="docs-demo-stack">
            <Select multi value={groups} options={options} onChange={setGroups}></Select>
            <div className="docs-demo-output">选中人群分组: {selectedGroupNames}</div>
        </div>
    );
}
