import React from 'react';

import { render, screen, userEvent } from '../../../../tests/test-utils';
import Accordion from '../index';

function createAccordion(props = {}) {
    return (
        <Accordion {...props}>
            <Accordion.Item title="基础信息">基础内容</Accordion.Item>
            <Accordion.Item title="高级配置">高级内容</Accordion.Item>
            <Accordion.Item title="运行记录">记录内容</Accordion.Item>
        </Accordion>
    );
}

function getItemWrap(title) {
    return screen.getByText(title).closest('.xhm-accordion-item-wrap');
}

describe('Accordion', () => {
    it('在单选模式下展示初始项并切换活动项', () => {
        render(createAccordion({ activeIndex: 0 }));

        expect(getItemWrap('基础信息')).toHaveClass('active');
        expect(getItemWrap('高级配置')).not.toHaveClass('active');

        userEvent.click(screen.getByText('高级配置'));

        expect(getItemWrap('基础信息')).not.toHaveClass('active');
        expect(getItemWrap('高级配置')).toHaveClass('active');
    });

    it('在多选模式下独立展开和收起多个项目', () => {
        render(createAccordion({ isMulti: true, activeIndexes: [0] }));

        userEvent.click(screen.getByText('高级配置'));
        expect(getItemWrap('基础信息')).toHaveClass('active');
        expect(getItemWrap('高级配置')).toHaveClass('active');

        userEvent.click(screen.getByText('基础信息'));
        expect(getItemWrap('基础信息')).not.toHaveClass('active');
        expect(getItemWrap('高级配置')).toHaveClass('active');
    });

    it('只把 Accordion.Item 渲染为折叠项目', () => {
        render(
            <Accordion activeIndex={0}>
                <span>普通内容</span>
                <Accordion.Item title="有效项目">有效内容</Accordion.Item>
            </Accordion>
        );

        expect(screen.queryByText('普通内容')).not.toBeInTheDocument();
        expect(screen.getByText('有效项目')).toBeInTheDocument();
        expect(getItemWrap('有效项目')).toHaveClass('active');
    });

    it.todo('点击 React 节点形式标题中的内部元素时也能切换项目');
    it.todo('父组件更新 activeIndex 或 activeIndexes 时同步展开状态');
});
