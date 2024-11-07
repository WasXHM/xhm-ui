import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeSegmentGroupList = function () {
    return [
        {
            value: 'boboChicken',
            label: '钵钵鸡'
        },
        {
            value: 0,
            label: '烤鱼'
        },
        {
            value: 'hot',
            label: '火锅'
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
    let [segmentGroupId, setSegmentGroupId] = useState();

    return (
        <div>
            <Select
                value={segmentGroupId}
                options={MakeSegmentGroupList()}
                onChange={setSegmentGroupId}
                style={{ width: '220px' }}
                multi
                mode="tag"
                style={{width: '300px'}}
            ></Select>
            <span>选中人群分组ID: {segmentGroupId}</span>
        </div>
    );
}
