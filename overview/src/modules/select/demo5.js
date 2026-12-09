import React, { Component, useState,useEffect } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

import { MakeSegmentGroupList } from './data';

const SegmentGroups = MakeSegmentGroupList();

export default function (props) {
    const options = SegmentGroups;

    let [groups, setGroups] = useState([]);

    let selectedGroups = options.filter(function (opt) {
        return groups.indexOf(opt.id) > -1;
    });
    let selectedGroupNames =
        selectedGroups && selectedGroups.length > 0
            ? selectedGroups.map(d => d.name).join(' , ')
            : '';

    useEffect(()=>{
        console.log(groups)
    },[groups]);

    return (
        <div className="docs-demo-stack">
            <Select
                search
                multi
                checkStrictly
                bulk
                value={groups}
                options={options}
                onChange={setGroups}
            ></Select>
            <span className="docs-demo-output">选中人群分组: {selectedGroupNames}</span>
        </div>
    );
}
