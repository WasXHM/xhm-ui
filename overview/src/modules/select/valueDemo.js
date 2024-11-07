import React, { Component, useState } from 'react';

import { Button, SuperSelect as Select } from 'xhm-ui';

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

    let [dinner, setDinner] = useState('fish');

    let selectedDinner = options.find(function (opt) {
        return opt.value === dinner;
    });
    let 今晚吃什么 = selectedDinner ? selectedDinner.name : '待定';

    return (
        <div>
            <div style={{ margin: '4px -4px' }}>
                {options &&
                    options.map(opt => (
                        <Button
                            size="tiny"
                            key={opt.value}
                            onClick={function () {
                                setDinner(opt.value);
                            }}
                        >
                            {opt.name}
                        </Button>
                    ))}
            </div>
            <Select value={dinner} options={options} onChange={setDinner}></Select>
            <span>今晚吃什么: {今晚吃什么}</span>
        </div>
    );
}
