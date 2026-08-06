import React from 'react';

import { render, screen, userEvent } from '../../../../tests/test-utils';
import Tabs from '../index';

function createTabs(props = {}) {
    return (
        <Tabs activeTabId="details" {...props}>
            <Tabs.TabContent id="overview" title="概览">
                概览内容
            </Tabs.TabContent>
            <Tabs.TabContent id="details" title="详情">
                详情内容
            </Tabs.TabContent>
            <Tabs.TabContent id="history" title="历史">
                历史内容
            </Tabs.TabContent>
        </Tabs>
    );
}

describe('Tabs', () => {
    it('根据 activeTabId 标记初始活动标签和内容', () => {
        render(createTabs());

        expect(screen.getByText('详情')).toHaveClass('active');
        expect(screen.getByText('详情内容').closest('.tabs-content-wrapper')).toHaveClass('active');
        expect(screen.getByText('概览')).not.toHaveClass('active');
        expect(screen.getByText('概览内容').closest('.tabs-content-wrapper')).not.toHaveClass(
            'active'
        );
    });

    it('点击标签后切换活动内容并反馈标签 id', () => {
        const onChange = jest.fn();
        render(createTabs({ onChange }));

        userEvent.click(screen.getByText('历史'));

        expect(screen.getByText('历史')).toHaveClass('active');
        expect(screen.getByText('历史内容').closest('.tabs-content-wrapper')).toHaveClass('active');
        expect(screen.getByText('详情')).not.toHaveClass('active');
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('history');
    });

    it('将自定义 className 和 style 应用于根容器', () => {
        const { container } = render(
            createTabs({ className: 'account-tabs', style: { maxWidth: '640px' } })
        );

        expect(container.firstChild).toHaveClass('xhm-tabs', 'account-tabs');
        expect(container.firstChild).toHaveStyle({ maxWidth: '640px' });
    });

    it.todo('父组件更新 activeTabId 时同步当前活动标签');
    it.todo('disabled 标签不可被激活');
});
