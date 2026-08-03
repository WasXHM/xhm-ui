import React, { useState } from 'react';

import { Button, Drawer } from 'xhm-ui';

export default function DrawerBasicDemo() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>打开抽屉</Button>
            <Drawer
                toggle={open}
                title="编辑资料"
                style={{ width: 'min(480px, 92vw)' }}
                onClosed={() => setOpen(false)}
            >
                <div style={{ padding: '20px 0' }}>这里可以放置表单、详情或分步任务。</div>
            </Drawer>
        </div>
    );
}
