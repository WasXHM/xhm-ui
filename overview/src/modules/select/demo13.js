import React, { useState } from 'react';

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
    const [segmentGroupIds, setSegmentGroupIds] = useState(['boboChicken', 'rice']);

    return (
        <div className="docs-demo-stack">
            <Select
                value={segmentGroupIds}
                options={MakeSegmentGroupList()}
                onChange={setSegmentGroupIds}
                multi
                mode="tag"
                style={{ width: '300px' }}
            ></Select>
            <div className="docs-demo-output" style={{ marginTop: '8px' }}>当前值：{segmentGroupIds.join(', ') || '暂无'}</div>
        </div>
    );
}
