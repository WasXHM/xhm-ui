import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

export default function (props) {
    let [ selectedFoods, setSelectedFoods ] = useState(['fish', 'milk3']);
    let [ foods, setFoods ] = useState([
        { value: 'hotPot-hotPot-hotPot', name: 'hotPot-hotPot-hotPot' },
        { value: 'hotPot', name: 'hotPot', disabled: true },
        { value: 'boboChicken-boboChicken-boboChicken-boboChicken', name: 'boboChicken-boboChicken-boboChicken-boboChicken' },
        { value: 'fish', name: 'fish' },
        { value: 'milk', label: 'milk' },
        { value: 'milk2', label: 'milk2' },
        { value: 'milk3', label: 'milk3', disabled: true },
        { value: 'milk4', label: 'milk4', disabled: true },
        { value: 'milk5', label: 'milk5' },
    ]);

    return (
        <>
        <div>
            <span style={{ fontSize: '13px', marginRight: '10px' }}> 整体禁用： </span>
            <Select
                search
                multi
                disabled
                value={selectedFoods}
                onChange={setSelectedFoods}
            >
                { foods.map(food => (
                    <Select.Option key={food.value} value={food.value}>{food.name || food.label}</Select.Option>
                )) }
            </Select>
        </div>
        <div>
            <span style={{ fontSize: '13px', marginRight: '10px' }}> 选项禁用： </span>
            <Select
                search
                multi
                mode="tag"
                value={selectedFoods}
                onChange={setSelectedFoods}
                style={{ width: "300px" }}
            >
                { foods.map(food => (
                    <Select.Option key={food.value} value={food.value} disabled={food.disabled}>{food.name || food.label}</Select.Option>
                )) }
            </Select>
        </div>
        </>
    );
}
