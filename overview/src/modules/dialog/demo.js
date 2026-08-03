import React, { useState } from 'react';

import { Button, Dialog, useDialog, useConfirmDialog } from 'xhm-ui';

const dialogStyle = { width: 'min(520px, 90vw)' };

function BasicDemo() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <Button onClick={() => setOpen(true)}>打开对话框</Button>
            <Dialog
                title="基本对话框"
                toggle={open}
                style={dialogStyle}
                confirmText="保存"
                cancelText="取消"
                onConfirm={() => true}
                onClosed={() => setOpen(false)}
            >
                <p>确认或取消后，onClosed 会同步页面中的 open 状态。</p>
            </Dialog>
        </div>
    );
}

const basicCode = `
import React, { useState } from 'react';
import { Button, Dialog } from 'xhm-ui';

export default function Demo() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>打开对话框</Button>
            <Dialog
                title="基本对话框"
                toggle={open}
                confirmText="保存"
                cancelText="取消"
                onConfirm={() => true}
                onClosed={() => setOpen(false)}
            >
                <p>对话框内容</p>
            </Dialog>
        </>
    );
}
`;

function AsyncConfirmDemo() {
    const [open, setOpen] = useState(false);

    const save = () => new Promise(resolve => {
        window.setTimeout(() => resolve(true), 1200);
    });

    return (
        <div>
            <Button onClick={() => setOpen(true)}>打开异步确认</Button>
            <Dialog
                title="异步保存"
                toggle={open}
                style={dialogStyle}
                onConfirm={save}
                onClosed={() => setOpen(false)}
            >
                <p>确认后按钮会进入 loading，Promise resolve 后关闭。</p>
            </Dialog>
        </div>
    );
}

const asyncCode = `
const save = () => new Promise(resolve => {
    window.setTimeout(() => resolve(true), 1200);
});

<Dialog
    title="异步保存"
    toggle={open}
    onConfirm={save}
    onClosed={() => setOpen(false)}
>
    <p>保存内容</p>
</Dialog>
`;

function PreventCloseDemo() {
    const [open, setOpen] = useState(false);

    const validate = () => new Promise(resolve => {
        window.setTimeout(() => resolve(false), 1000);
    });

    return (
        <div>
            <Button onClick={() => setOpen(true)}>演示校验失败</Button>
            <Dialog
                title="提交校验"
                toggle={open}
                style={dialogStyle}
                onConfirm={validate}
                onClosed={() => setOpen(false)}
            >
                <p>确认回调 resolve(false)，因此对话框会保持打开；可点击取消关闭。</p>
            </Dialog>
        </div>
    );
}

const preventCode = `
const validate = () => new Promise(resolve => {
    window.setTimeout(() => resolve(false), 1000);
});

<Dialog
    toggle={open}
    onConfirm={validate}
    onClosed={() => setOpen(false)}
>
    <p>校验失败时保持打开</p>
</Dialog>
`;

function HooksDemo() {
    const dialogControls = useDialog({
        title: 'Hook 对话框',
        style: dialogStyle,
        render: <p>useDialog 返回可直接放入 JSX 的 dialogNode。</p>
    });
    const confirmControls = useConfirmDialog();
    const openDialog = dialogControls[0];
    const dialogNode = dialogControls[2];
    const openConfirm = confirmControls[0];
    const confirmNode = confirmControls[2];

    const askBeforeDelete = () => {
        openConfirm({
            title: '删除这条记录？',
            message: '删除后无法恢复。',
            confirmText: '删除',
            cancelText: '保留',
            onConfirm: () => true
        });
    };

    return (
        <div>
            <Button onClick={openDialog}>useDialog</Button>
            <Button onClick={askBeforeDelete}>useConfirmDialog</Button>
            {dialogNode}
            {confirmNode}
        </div>
    );
}

const hooksCode = `
const [openDialog, closeDialog, dialogNode] = useDialog({
    title: 'Hook 对话框',
    render: <p>对话框内容</p>
});

const [openConfirm, closeConfirm, confirmNode] = useConfirmDialog();

openConfirm({
    title: '删除这条记录？',
    message: '删除后无法恢复。',
    confirmText: '删除',
    onConfirm: () => true
});

return <>{dialogNode}{confirmNode}</>;
`;

function StaticMethodsDemo() {
    const [result, setResult] = useState('尚未操作');

    const confirm = () => {
        Dialog.confirm({
            title: '发布当前版本？',
            message: '确认后将进入发布流程。',
            confirmText: '发布',
            cancelText: '暂不'
        })
            .then(() => setResult('已确认发布'))
            .catch(() => setResult('已取消'));
    };

    return (
        <div>
            <Button onClick={confirm}>Dialog.confirm</Button>
            <Button onClick={() => Dialog.alert({ title: '提示', message: '内容已保存。' })}>
                Dialog.alert
            </Button>
            <span style={{ marginLeft: '12px' }}>{result}</span>
        </div>
    );
}

const staticCode = `
Dialog.confirm({
    title: '发布当前版本？',
    message: '确认后将进入发布流程。',
    confirmText: '发布',
    cancelText: '暂不'
})
    .then(() => console.log('confirmed'))
    .catch(() => console.log('cancelled'));

Dialog.alert({ title: '提示', message: '内容已保存。' });
`;

export default [
    {
        title: '基本受控用法',
        component: <BasicDemo />,
        info: '外部状态负责打开，组件完成关闭后通过 onClosed 通知外部同步。',
        codeTxt: basicCode
    },
    {
        title: '异步确认',
        component: <AsyncConfirmDemo />,
        info: 'onConfirm 返回 Promise 时，确认按钮会保持 loading，直到 Promise resolve。',
        codeTxt: asyncCode
    },
    {
        title: '阻止关闭',
        component: <PreventCloseDemo />,
        info: '回调返回 false 或 Promise.resolve(false) 时，组件恢复按钮状态并保持打开。',
        codeTxt: preventCode
    },
    {
        title: 'Hooks 控制',
        component: <HooksDemo />,
        info: 'useDialog 适合局部复用；useConfirmDialog 支持在每次打开时覆盖确认内容。',
        codeTxt: hooksCode
    },
    {
        title: '命令式方法',
        component: <StaticMethodsDemo />,
        info: 'Dialog.confirm 返回 Promise；Dialog.alert 创建一个无 footer 的提醒框。',
        codeTxt: staticCode
    }
];
