import React, { useState } from 'react';

import { Button, Drawer } from 'xhm-ui';

export default function DrawerTopActionsDemo() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>打开顶部操作抽屉</Button>
            <Drawer
                toggle={open}
                title="编辑资料"
                buttonPosition="top"
                style={{ width: 'min(480px, 92vw)' }}
                confirmText="保存"
                cancelText="取消"
                onClosed={() => setOpen(false)}
            >
                <div style={{ padding: '20px 0' }}>操作按钮位于标题栏右侧。</div>
            </Drawer>
        </div>
    );
}
