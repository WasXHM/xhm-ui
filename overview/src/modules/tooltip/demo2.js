import React from 'react';

import { Tooltip } from 'xhm-ui';

export default function TooltipHoldDemo() {
    return (
        <div style={{ padding: '10px' }}>
            <span className="span-btn">悬浮后移入提示层</span>
            <Tooltip panelHold>
                <div style={{ maxWidth: '280px' }}>
                    panelHold 开启后，可以把鼠标移到这段较长的说明上继续阅读。
                </div>
            </Tooltip>
        </div>
    );
}
