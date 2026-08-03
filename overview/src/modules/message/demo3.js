import React, { useState } from 'react';

import { Button, Message } from 'xhm-ui';

export default function MessageTypesDemo() {
    const [successOpen, setSuccessOpen] = useState(false);
    const [warnOpen, setWarnOpen] = useState(false);
    const [errorOpen, setErrorOpen] = useState(false);

    return (
        <div style={{ padding: '10px' }}>
            <Button onClick={() => setSuccessOpen(true)}>成功</Button>
            <Button onClick={() => setWarnOpen(true)}>警告</Button>
            <Button onClick={() => setErrorOpen(true)}>错误</Button>

            <Message toggle={successOpen} type="success" onClosed={() => setSuccessOpen(false)}>
                保存成功
            </Message>
            <Message toggle={warnOpen} type="warn" onClosed={() => setWarnOpen(false)}>
                请检查输入
            </Message>
            <Message toggle={errorOpen} type="error" onClosed={() => setErrorOpen(false)}>
                保存失败
            </Message>
        </div>
    );
}
