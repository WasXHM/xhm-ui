import React, { useState, useEffect } from 'react';

import { SuperSelect as Select, Utils } from 'xhm-ui';

import { MakeSegmentGroupList } from './data';

const findArrayValue = Utils.findArrayValue;

export default function (props) {
    let [loading, setLoading] = useState(false);

    let [segmentGroupId, setSegmentGroupId] = useState(null);
    let [segmentGroupList, setSegmentGroupList] = useState([]);

    useEffect(function () {
        setLoading(true);

        setTimeout(function () {
            setSegmentGroupList(MakeSegmentGroupList());
            setLoading(false);
        }, 3000);
    }, []);

    return (
        <div>
            <Select
                loading={loading}
                options={segmentGroupList}
                value={segmentGroupId}
                onChange={function (value) {
                    setSegmentGroupId(value);
                }}
            ></Select>
            <div>
                选中人群分组名称： {findArrayValue(MakeSegmentGroupList(), segmentGroupId, 'name')}
            </div>
        </div>
    );
}
