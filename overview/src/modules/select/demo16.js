import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

export default function (props) {
    let [ selectedFoods, setSelectedFoods ] = useState([]);
    let [ foods, setFoods ] = useState([
        { value: 'hotPot-hotPot-hotPot', name: 'hotPot-hotPot-hotPot' },
        { value: 'hotPot', name: 'hotPot' },
        { value: 'boboChicken-boboChicken-boboChicken-boboChicken', name: 'boboChicken-boboChicken-boboChicken-boboChicken' },
        { value: 'fish', name: 'fish' },
        { value: 'milk', label: 'milk' },
        { value: 'milk2', label: 'milk2' },
        { value: 'milk3', label: 'milk3' },
        { value: 'milk4', label: 'milk4' },
        { value: 'milk5', label: 'milk5' },
    ]);

    return (
        <Select
            search
            multi
            bulk
            value={selectedFoods}
            onChange={setSelectedFoods}
        >
            { foods.map(food => (
                <Select.Option key={food.value} value={food.value}>{food.name || food.label}</Select.Option>
            )) }
        </Select>
    );
}
