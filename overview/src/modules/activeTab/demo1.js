import React from 'react';
import { ActiveTabs } from 'xhm-ui';

const Demo = function (props) {
    const onTabClick = v => {
        console.log('activeTabId', v);
    };
    return (
        <ActiveTabs active="boboChicken" onTabClick={onTabClick}>
            <ActiveTabs.Content tabId="boboChicken" title="boboChicken" status="loading">
                <div>钵钵鸡制作步骤... </div>
            </ActiveTabs.Content>
            <ActiveTabs.Content tabId="fish" title="烤鱼" status="success">
                <div>烤鱼制作步骤... </div>
            </ActiveTabs.Content>
            <ActiveTabs.Content tabId="riceNoodle" title="螺狮粉" status="error">
                <div>螺狮粉制作步骤... </div>
            </ActiveTabs.Content>
        </ActiveTabs>
    );
};

export default Demo;
