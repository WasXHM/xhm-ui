import React from 'react';

import { Button, Message } from 'xhm-ui';

export default function MessageStaticDemo() {
    return (
        <div style={{ padding: '10px' }}>
            <Button onClick={() => Message.alert('普通提示')}>普通</Button>
            <Button onClick={() => Message.success('保存成功')}>成功</Button>
            <Button onClick={() => Message.warn('请检查输入')}>警告</Button>
            <Button onClick={() => Message.error('保存失败')}>错误</Button>
        </div>
    );
}
