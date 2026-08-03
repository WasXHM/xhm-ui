const demo1 = `
import React, { useState } from 'react';
import { DropDown } from 'xhm-ui';

export default function Demo() {
    const [visible, setVisible] = useState(false);

    return (
        <div>
            <span>当前状态：{visible ? '已展开' : '已收起'}</span>
            <DropDown
                visible={visible}
                onVisibleChange={setVisible}
                trigger={['click']}
            >
                <button type="button">点击打开</button>
                <div className="menu-panel">下拉内容</div>
            </DropDown>
        </div>
    );
}
`;

const demo2 = `
import React, { useState } from 'react';
import { Button, DropDown } from 'xhm-ui';

export default function Demo() {
    const [visible, setVisible] = useState(false);

    return (
        <DropDown visible={visible} trigger={[]} preventHide withArrow>
            <Button onClick={() => setVisible(true)}>打开</Button>
            <div className="menu-panel">
                由业务代码控制的内容
                <Button onClick={() => setVisible(false)}>关闭</Button>
            </div>
        </DropDown>
    );
}
`;

const demo3 = `
import React from 'react';
import { DropDown } from 'xhm-ui';

export default function Demo() {
    return (
        <DropDown trigger={['click']} withArrow>
            <button type="button">点击打开</button>
            <div className="menu-panel">带方向箭头的内容</div>
        </DropDown>
    );
}
`;

const demo4 = `
import React from 'react';
import { DropDown } from 'xhm-ui';

export default function Demo() {
    const menu = <div className="menu-panel">通过 menu 传入的内容</div>;

    return (
        <DropDown menu={menu}>
            <button type="button">悬浮打开</button>
        </DropDown>
    );
}
`;

const demo5 = `
import React from 'react';
import { Button, DropDown, $ccDropDown } from 'xhm-ui';

export default function Demo() {
    return (
        <div>
            <DropDown id="profile-menu" trigger={['click']}>
                <button type="button">用户菜单</button>
                <div className="menu-panel">菜单内容</div>
            </DropDown>
            <Button onClick={() => $ccDropDown.open('profile-menu')}>打开</Button>
            <Button onClick={() => $ccDropDown.hide('profile-menu')}>关闭</Button>
        </div>
    );
}
`;

export default { demo1, demo2, demo3, demo4, demo5 };
