import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

const Option = Select.Option;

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
            <Option key={1}>darkviolet</Option>
            <Option key={2}>slateblue</Option>
            <Option key={3}>#f08080</Option>
            <Option key={4}>dodgerblue</Option>
            <Option key={5}>rgb(43, 149, 179)</Option>
            <Option key={6}>#1790E4</Option>
            <Option key={7}>gold</Option>
            <Option key={8}>darkorange</Option>
            <Option key={9}>rgb(0, 0, 0)</Option>
        </Select>
    );
}
