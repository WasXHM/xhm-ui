import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

export default function (props) {
    let [ themePrimaryColor, setThemePrimaryColor ] = useState(Utils.getThemeColors()['primary-color']);

    useEffect(function () {
        Utils.deployTheme({ 'primary-color': themePrimaryColor });
    }, [ themePrimaryColor ]);

    return (
        <Select
            search
            placeholder="请选择主题色"
            value={themePrimaryColor}
            onChange={setThemePrimaryColor}
        >
            <Select.OptGroup label="HEX">
            {
                [
                    '#f08080',
                    '#1790E4'
                ].map(color => (
                    <Select.Option key={color} value={color}><span style={{color: color}}>{color}</span></Select.Option>
                ))
            }
            </Select.OptGroup>
            <Select.OptGroup label="Color Name">
            {
                [
                    'darkviolet',
                    'slateblue',
                    'dodgerblue',
                    'turquoise',
                    'gold',
                    'darkorange'
                ].map(color => (
                    <Select.Option key={color} value={color}><span style={{color: color}}>{color}</span></Select.Option>
                ))
            }
            </Select.OptGroup>
            <Select.OptGroup label="RGB">
            {
                [
                    'rgb(43, 149, 179)',
                    'rgb(0, 0, 0)'
                ].map(color => (
                    <Select.Option key={color} value={color}><span style={{color: color}}>{color}</span></Select.Option>
                ))
            }
            </Select.OptGroup>
        </Select>
    );
}
