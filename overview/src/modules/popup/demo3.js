import React from 'react';

import { Popup } from 'xhm-ui';

export default function PopupOffsetDemo() {
    return (
        <div style={{ padding: '10px' }}>
            <span className="span-btn">带偏移的气泡</span>
            <Popup offset={{ top: 20, left: 20 }}>
                <div>向下、向右各偏移 20px。</div>
            </Popup>
        </div>
    );
}
