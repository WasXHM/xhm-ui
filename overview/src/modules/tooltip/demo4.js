import React, { Component } from 'react';

import { $ccTooltip } from 'xhm-ui';

const selector = '.overview-global-tooltip-target';

export default class GlobalTooltipDemo extends Component {
    componentDidMount() {
        $ccTooltip.appendTooltip(selector, 'auto');
    }

    componentWillUnmount() {
        $ccTooltip.removeTooltip(selector);
    }

    render() {
        const ellipsisStyle = {
            width: '240px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            marginTop: '10px'
        };

        return (
            <div style={{ padding: '10px' }}>
                <div className="overview-global-tooltip-target">短文本不会显示提示</div>
                <div className="overview-global-tooltip-target" style={ellipsisStyle}>
                    这是一段宽度受限并发生省略的长文本，全局管理器会显示它的完整 innerText。
                </div>
            </div>
        );
    }
}
