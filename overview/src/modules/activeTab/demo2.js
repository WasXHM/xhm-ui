import React, { Component, useState } from 'react';
import { ActiveTabs } from 'xhm-ui';

const defaultList = [
    {
        id: 'boboChicken',
        title: '钵钵鸡',
        status: 'loading',
        content: <div>钵钵鸡制作步骤... </div>
    },
    {
        id: 'fish',
        title: '烤鱼',
        status: 'success',
        content: <div>烤鱼制作步骤... </div>
    },
    {
        id: 'riceNoodle1',
        title: '很长很长很长很长很长很长的螺蛳粉',
        status: 'error',
        content: <div>螺狮粉制作步骤... </div>
    }
];

const Demo = function (props) {
    const [list, setList] = useState(defaultList);

    const onAdd = () => {
        const id = `${Date.now()}`;
        const temp = {
            id,
            title: `新标签页${id}`,
            content: <div>新增了一个选项卡 {id} </div>
        };
        setList(list.concat([temp]));
        // 返回值会作为 activeTabId 来更新 tabs
        return temp.id;
    };

    const onClose = v => {
        const temp = [];
        list.forEach(x => {
            if (x.id === v) return;
            temp.push(x);
        });
        setList(temp);
    };

    return (
        <ActiveTabs onClose={onClose} onAdd={onAdd}>
            {list.map(x => (
                <ActiveTabs.Content key={x.id} tabId={x.id} title={x.title} status={x.status}>
                    {x.content}
                </ActiveTabs.Content>
            ))}
        </ActiveTabs>
    );
};

export default Demo;
