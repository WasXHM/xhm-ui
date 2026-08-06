import React from 'react';

import { render, screen } from '../../../../tests/test-utils';
import Empty from '../index';

describe('Empty', () => {
    it('展示自定义空状态文案和容器样式', () => {
        const { container } = render(
            <Empty message="没有匹配结果" style={{ minHeight: '160px' }} />
        );

        expect(screen.getByText('没有匹配结果')).toBeInTheDocument();
        expect(container.firstChild).toHaveClass('xhm-empty-wrapper');
        expect(container.firstChild).toHaveStyle({ minHeight: '160px' });
    });

    it('没有传入 message 时展示默认本地化文案', () => {
        render(<Empty />);

        expect(screen.getByText('暂无数据')).toBeInTheDocument();
    });

    it('icon 为 true 时展示默认空状态图标', () => {
        const { container } = render(<Empty icon message="暂无记录" />);
        const icon = container.querySelector('i');

        expect(icon).toBeInTheDocument();
        expect(icon).toHaveClass('iconfont', 'cuicon-a-enptystate');
    });

    it('未启用 icon 时不渲染图标元素', () => {
        const { container } = render(<Empty message="暂无记录" />);

        expect(container.querySelector('i')).not.toBeInTheDocument();
    });

    it.todo('字符串 icon 作为自定义图标类名应用到图标元素');
});
