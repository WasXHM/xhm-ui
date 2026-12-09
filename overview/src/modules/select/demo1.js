import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    // return [];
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

const MakeDataList2 = function () {
    return [
        {
            value: 'ABC',
            label: 'ABC'
        },
        {
            value: 'DEF',
            label: 'DEF'
        },
        {
            value: 'EFG',
            label: 'EFG'
        },
        {
            value: 'HI',
            label: 'HI'
        },
        {
            value: 'JK',
            label: 'JK'
        }
    ];
};

export default function (props) {
    let [ options, setOptions ] = useState(MakeDataList());
    let [loading, setLoading] = useState();
    let [dinner, setDinner] = useState();
    let [ selectedDinner, setSelectedDinner ] = useState();
    let [toggle, setToggle] = useState(false);

    let changeDinner = function (value, dinnerData) {
        console.log(value);
        setDinner(value);
        setSelectedDinner(dinnerData);
    };

    let 今晚吃什么 = selectedDinner ? selectedDinner.label : '待定';

    let change = function () {
        // setLoading(true);
        // setTimeout(function () {
        //     let options2 = MakeDataList();
        //     options2 = [{ value: 'ABC', label: 'ABC' }].concat(options2);
        //     setOptions(options2);
        //     // setDinner(options2[0].value);
        //     // setLoading(false);
        // }, 2000);

        setDinner(null);

    };

    console.log(' --- RENDER - COMPONENT --- ');
    return (
        <div className="docs-demo-stack">
            {loading && <div>LOADING...</div>}
            <Select
                value={dinner}
                options={options}
                onChange={changeDinner}
                popupClassName="custom-popup-classname"
                toggle={toggle}
                onVisibleChange={setToggle}
            ></Select>
            <div className="docs-demo-output">
                <span style={{ marginLeft: '10px' }} onClick={function () { setToggle(true); }}>今晚吃什么</span>: {今晚吃什么}
            </div>
            {/* <div>
                <span>
                    <span style={{ marginLeft: '10px' }} onClick={function () { change(true); }}>CLEAR</span>
                </span>
            </div> */}
        </div>
    );
}
