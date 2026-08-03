import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

const Option = Select.Option;


export default function (props) {
    // let [ themePrimaryColor, setThemePrimaryColor ] = useState();
    let [ themePrimaryColor, setThemePrimaryColor ] = useState('red');

    useEffect(function () {
        Utils.deployTheme({ 'primary-color': themePrimaryColor });
    }, [ themePrimaryColor ]);

    return (
        <Select
            placeholder="请选择主题色"
            value={themePrimaryColor}
            onChange={setThemePrimaryColor}
            search
        >
            <Option key={1} value="red">RED</Option>
            <Option key={2}  value="gold">GOLD</Option>
            <Option key={3}  value="dodgerblue">BLUE</Option>
            <Option key={4} value="rgb(0, 0, 0)">BLACK</Option>
            <Option key={5} value="rgb(43, 149, 179)">rgb(43, 149, 179)</Option>
            <Option key={6} value="rgb(227, 174, 0)">百威黄</Option>
        </Select>
    );
}
