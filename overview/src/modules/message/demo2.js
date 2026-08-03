import React, { useState } from 'react';

import { Button, Message } from 'xhm-ui';

export default function MessageDurationDemo() {
    const [oneSecond, setOneSecond] = useState(false);
    const [twoSeconds, setTwoSeconds] = useState(false);
    const [fourSeconds, setFourSeconds] = useState(false);

    return (
        <div style={{ padding: '10px' }}>
            <Button onClick={() => setOneSecond(true)}>显示 1 秒</Button>
            <Button onClick={() => setTwoSeconds(true)}>显示 2 秒</Button>
            <Button onClick={() => setFourSeconds(true)}>显示 4 秒</Button>

            <Message toggle={oneSecond} displayTime={1000} onClosed={() => setOneSecond(false)}>
                这条消息显示 1 秒
            </Message>
            <Message toggle={twoSeconds} displayTime={2000} onClosed={() => setTwoSeconds(false)}>
                这条消息显示 2 秒
            </Message>
            <Message toggle={fourSeconds} displayTime={4000} onClosed={() => setFourSeconds(false)}>
                这条消息显示 4 秒
            </Message>
        </div>
    );
}
