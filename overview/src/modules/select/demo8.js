import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

const Option = Select.Option;

const themeColors = [{
    value: 'red', label: 'RED', icon: 'cuicon-night'
}, {
    value: 'gold', label: 'GOLD',
}, {
    value: 'dodgerblue', label: 'BLUE',
}, {
    value: 'black', label: 'BLACK',
}, {
    value: 'rgb(43, 149, 179)', label: 'rgb(43, 149, 179)',
}, {
    value: 'rgb(227, 174, 0)', label: '百威黄',
}];

export default function (props) {
    let [ themePrimaryColor, setThemePrimaryColor ] = useState(Utils.getThemeColors()['primary-color']);

    useEffect(function () {
        Utils.deployTheme({ 'primary-color': themePrimaryColor });
    }, [ themePrimaryColor ]);

    return (
        <Select
            placeholder="请选择主题色"
            value={themePrimaryColor}
            onChange={setThemePrimaryColor}
        >
            {
                themeColors.map(themeColor => (
                    <Option key={themeColor.value} value={themeColor.value}>
                        <span style={{ color: themeColor.value }}>
                            <span className="iconfont cuicon-night" style={{ fontSize: '20px', verticalAlign: 'middle', paddingRight: '10px' }}></span>
                            <span style={{ verticalAlign: 'middle' }}>{themeColor.label}</span>
                            <span className="iconfont cuicon-night" style={{ fontSize: '20px', verticalAlign: 'middle', paddingLeft: '10px' }}></span>
                        </span>
                    </Option>
                ))
            }
        </Select>
    );
}
