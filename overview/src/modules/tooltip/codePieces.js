const demo1 = `
import React from 'react';
import { Tooltip } from 'xhm-ui';

export default function Demo() {
    return (
        <div>
            <span>悬浮查看说明</span>
            <Tooltip overlayStyle={{ maxWidth: 320 }}>
                <div>完整的提示内容</div>
            </Tooltip>
        </div>
    );
}
`;

const demo2 = `
<span>悬浮后移入提示层</span>
<Tooltip panelHold>
    <div>鼠标进入提示层后会维持显示</div>
</Tooltip>
`;

const demo3 = `
<span>带偏移的提示</span>
<Tooltip offset={{ top: 20, left: 20 }}>
    <div>向下、向右各偏移 20px</div>
</Tooltip>
`;

const autoDemo = `
import React, { useState } from 'react';
import { Input, Tooltip } from 'xhm-ui';

export default function Demo() {
    const [content, setContent] = useState('改变文本长度，查看自适应效果');
    const ellipsisStyle = {
        display: 'inline-block',
        width: 150,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis'
    };

    return (
        <div>
            <Input value={content} onChange={setContent} />
            <span style={ellipsisStyle}>{content}</span>
            <Tooltip mode="auto">{content}</Tooltip>
        </div>
    );
}
`;

export default { demo1, demo2, demo3, autoDemo };
