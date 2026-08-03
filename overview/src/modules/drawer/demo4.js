import React, { useState } from 'react';

import { Button, Drawer, Input } from 'xhm-ui';

export default function DrawerSubmitDemo() {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('示例项目');
    const [savedName, setSavedName] = useState('');

    const save = () => {
        setSavedName(name);
        return true;
    };

    return (
        <div>
            <Button onClick={() => setOpen(true)}>编辑并提交</Button>
            {savedName && <span style={{ marginLeft: '12px' }}>最近提交：{savedName}</span>}
            <Drawer
                toggle={open}
                title="编辑项目"
                buttonPosition="top"
                style={{ width: 'min(480px, 92vw)' }}
                confirmEnable={Boolean(name.trim())}
                onConfirm={save}
                onClosed={() => setOpen(false)}
            >
                <div style={{ padding: '20px 0' }}>
                    <Input value={name} onChange={setName} placeholder="项目名称" />
                </div>
            </Drawer>
        </div>
    );
}
