import React, { useState } from 'react';

import { Button, Message } from 'xhm-ui';

export default function MessageBasicDemo() {
    const [open, setOpen] = useState(false);

    return (
        <div style={{ padding: '10px' }}>
            <Button onClick={() => setOpen(true)}>显示消息</Button>
            <Message toggle={open} displayTime={2000} onClosed={() => setOpen(false)}>
                操作已完成
            </Message>
        </div>
    );
}
