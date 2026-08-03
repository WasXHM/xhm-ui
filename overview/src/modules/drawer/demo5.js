import React, { useState } from 'react';

import { Button, Drawer, Input, Message } from 'xhm-ui';

export default function DrawerPreventCloseDemo() {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('');

    const validate = () => {
        if (!name.trim()) {
            Message.error('请输入项目名称');
            return false;
        }
        return true;
    };

    return (
        <div>
            <Button onClick={() => setOpen(true)}>演示同步校验</Button>
            <Drawer
                toggle={open}
                title="提交校验"
                buttonPosition="top"
                style={{ width: 'min(480px, 92vw)' }}
                onConfirm={validate}
                onClosed={() => setOpen(false)}
            >
                <div style={{ padding: '20px 0' }}>
                    <Input value={name} onChange={setName} placeholder="必填：项目名称" />
                </div>
            </Drawer>
        </div>
    );
}
