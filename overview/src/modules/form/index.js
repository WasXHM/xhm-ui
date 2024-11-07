import React, { useState, useEffect } from 'react';

import {
    Accordion,
    Calendar,
    DatePicker,
    Timer,
    TimePicker,
    DateTimePicker,
    Tree,
    Radiobox,
    RadioboxGroup,
    Checkbox,
    CheckboxGroup,
    Form,
    Input,
    SuperSelect as Select,
    Button,
    Textarea
} from 'xhm-ui';

import { MakeSegmentGroupList } from './../select/data';

const SegmentGroups = MakeSegmentGroupList();

const Options = [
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

export default function (props) {
    let [tagName, setTagName] = useState(null);
    let [segmentName, setSegmentName] = useState();
    let [food, setFood] = useState('');

    let [totalData, setTotalData] = useState({});

    let [invalid, setInvalid] = useState(false);

    let [loading, setLoading] = useState(false);

    let [groups, setGroups] = useState([]);

    let formChanged = function (value, invalid) {
        setTotalData(value);
        setInvalid(invalid);
    };

    useEffect(
        function () {
            console.log(' --- EFFECT --- ');
        },
        [props.id]
    );

    return (
        <div style={{ padding: '10px' }}>
            <Form onChange={formChanged}>
                <div className="cc-form-row">
                    <span className="cc-form-label require">标签名称</span>
                    <div className="cc-form-input-container">
                        <Input
                            require
                            name="tagName"
                            value={tagName}
                            maxLength={8}
                            onChange={function (value) {
                                setTagName(value);
                            }}
                        />
                    </div>
                </div>
                <div className="cc-form-row">
                    <span className="cc-form-label require">人群名称</span>
                    <div className="cc-form-input-container">
                        <Input
                            require
                            name="segmentName"
                            value={segmentName}
                            maxLength={8}
                            pattern={new RegExp("^[^\\\\:/?['*\\]]+$")}
                            patternInvalidMsg="不允许使用:/?\\*[]'等特殊字符"
                            onChange={function (value) {
                                setSegmentName(value);
                            }}
                        />
                    </div>
                </div>
                <div className="cc-form-row">
                    <span className="cc-form-label">人群分组</span>
                    <div className="cc-form-input-container">
                        <Select
                            require
                            name="groups"
                            multi
                            checkStrictly
                            bulk
                            value={groups}
                            options={SegmentGroups}
                            onChange={setGroups}
                            style={{ width: '300px' }}
                        ></Select>
                    </div>
                </div>
                <div className="cc-form-row" style={{ textAlign: 'right', width: '500px' }}>
                    <Button type="primary" onSubmit={console.log} disabled={!!invalid}>
                        SUBMIT
                    </Button>
                </div>
            </Form>
            {totalData && JSON.stringify(totalData)}
            {JSON.stringify(invalid)}
        </div>
    );
}
