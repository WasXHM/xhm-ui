import React, { useState } from 'react';

import { Button, Drawer, Message } from 'xhm-ui';

export default function DrawerAsyncValidationDemo() {
    const [open, setOpen] = useState(false);

    const checkName = () => new Promise(resolve => {
        window.setTimeout(() => {
            Message.warn('服务端校验：名称已存在');
            resolve(false);
        }, 1200);
    });

    return (
        <div>
            <Button onClick={() => setOpen(true)}>演示异步校验</Button>
            <Drawer
                toggle={open}
                title="异步提交"
                buttonPosition="top"
                style={{ width: 'min(480px, 92vw)' }}
                onConfirm={checkName}
                onClosed={() => setOpen(false)}
            >
                <div style={{ padding: '20px 0' }}>
                    点击确认后等待 1.2 秒；校验返回 false，抽屉保持打开。
                </div>
            </Drawer>
        </div>
    );
}
