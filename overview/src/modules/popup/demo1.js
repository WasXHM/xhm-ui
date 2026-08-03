import React from 'react';

import { Popup } from 'xhm-ui';

export default function PopupBasicDemo() {
    return (
        <div style={{ padding: '10px' }}>
            <span className="span-btn">将鼠标移到这里</span>
            <Popup overlayStyle={{ maxWidth: '320px' }}>
                <div>这是通过 Portal 挂载到页面 body 的完整内容。</div>
            </Popup>
        </div>
    );
}
