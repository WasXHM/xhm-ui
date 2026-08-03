import React, { useState } from 'react';

import { Button, Drawer, Input } from 'xhm-ui';

export default function DrawerConfirmStateDemo() {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('');

    return (
        <div>
            <Button onClick={() => setOpen(true)}>打开抽屉</Button>
            <Drawer
                toggle={open}
                title="新建项目"
                buttonPosition="top"
                style={{ width: 'min(480px, 92vw)' }}
                confirmEnable={Boolean(name.trim())}
                onClosed={() => setOpen(false)}
            >
                <div style={{ padding: '20px 0' }}>
                    <div style={{ marginBottom: '8px' }}>输入项目名称后确认按钮才可用：</div>
                    <Input value={name} onChange={setName} placeholder="项目名称" />
                </div>
            </Drawer>
        </div>
    );
}
