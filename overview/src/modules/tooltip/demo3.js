import React from 'react';

import { Tooltip } from 'xhm-ui';

export default function TooltipOffsetDemo() {
    return (
        <div style={{ padding: '10px' }}>
            <span className="span-btn">带偏移的提示</span>
            <Tooltip offset={{ top: 20, left: 20 }}>
                <div>向下、向右各偏移 20px。</div>
            </Tooltip>
        </div>
    );
}
