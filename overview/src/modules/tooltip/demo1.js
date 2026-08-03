import React from 'react';

import { Tooltip } from 'xhm-ui';

export default function TooltipBasicDemo() {
    return (
        <div style={{ padding: '10px' }}>
            <span className="span-btn">悬浮查看说明</span>
            <Tooltip overlayStyle={{ maxWidth: '320px' }}>
                <div>这是一段不会改变原有 DOM 层级的提示内容。</div>
            </Tooltip>
        </div>
    );
}
