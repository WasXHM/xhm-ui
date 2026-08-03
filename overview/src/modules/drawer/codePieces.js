const demo1 = `
import React, { useState } from 'react';
import { Button, Drawer } from 'xhm-ui';

export default function Demo() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>打开抽屉</Button>
            <Drawer
                toggle={open}
                title="编辑资料"
                style={{ width: 'min(480px, 92vw)' }}
                onClosed={() => setOpen(false)}
            >
                <div>抽屉内容</div>
            </Drawer>
        </>
    );
}
`;

const demo2 = `
<Drawer
    toggle={open}
    title="编辑资料"
    buttonPosition="top"
    confirmText="保存"
    cancelText="取消"
    onClosed={() => setOpen(false)}
>
    <div>操作按钮位于标题栏右侧</div>
</Drawer>
`;

const demo3 = `
const [name, setName] = useState('');

<Drawer
    toggle={open}
    title="新建项目"
    buttonPosition="top"
    confirmEnable={Boolean(name.trim())}
    onClosed={() => setOpen(false)}
>
    <Input value={name} onChange={setName} />
</Drawer>
`;

const demo4 = `
const save = () => {
    setSavedName(name);
    return true;
};

<Drawer
    toggle={open}
    title="编辑项目"
    onConfirm={save}
    onClosed={() => setOpen(false)}
>
    <Input value={name} onChange={setName} />
</Drawer>
`;

const demo5 = `
const validate = () => {
    if (!name.trim()) {
        Message.error('请输入项目名称');
        return false;
    }
    return true;
};

<Drawer
    toggle={open}
    onConfirm={validate}
    onClosed={() => setOpen(false)}
>
    <Input value={name} onChange={setName} />
</Drawer>
`;

const demo6 = `
const checkName = () => new Promise(resolve => {
    window.setTimeout(() => {
        Message.warn('服务端校验：名称已存在');
        resolve(false);
    }, 1200);
});

<Drawer
    toggle={open}
    onConfirm={checkName}
    onClosed={() => setOpen(false)}
>
    异步校验内容
</Drawer>
`;

export default { demo1, demo2, demo3, demo4, demo5, demo6 };
