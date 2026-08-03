import React from 'react';

import { Button, DropDown, $ccDropDown } from 'xhm-ui';

const panelStyle = {
    width: 'min(320px, 80vw)',
    padding: '16px',
    background: '#fff',
    border: '1px solid #e2e6e9'
};

export default function DropDownManagerDemo() {
    return (
        <div>
            <div style={{ marginBottom: '12px' }}>
                <Button onClick={() => $ccDropDown.open('profile-menu')}>按 id 打开</Button>
                <Button onClick={() => $ccDropDown.hide('profile-menu')}>按 id 关闭</Button>
            </div>
            <DropDown id="profile-menu" trigger={['click']}>
                <span className="span-btn">用户菜单</span>
                <div className="popup-container" style={panelStyle}>
                    <div style={{ marginBottom: '12px' }}>该实例注册为 profile-menu。</div>
                    <Button onClick={() => $ccDropDown.hide()}>关闭最近打开的实例</Button>
                </div>
            </DropDown>
        </div>
    );
}
