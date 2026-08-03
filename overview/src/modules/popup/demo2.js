import React from 'react';

import { Popup } from 'xhm-ui';

export default function PopupHoldDemo() {
    return (
        <div style={{ padding: '10px' }}>
            <span className="span-btn">悬浮后移入气泡</span>
            <Popup panelHold>
                <div style={{ maxWidth: '280px' }}>
                    panelHold 开启后，可以把鼠标移入这里阅读或选择内容。
                </div>
            </Popup>
        </div>
    );
}
