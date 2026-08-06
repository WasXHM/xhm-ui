import React from 'react';

import { render, screen, within } from '../../../../tests/test-utils';
import Steps from '../index';

const stepDataList = [
    { id: 'account', name: '创建账号' },
    { id: 'profile', name: '完善资料' },
    { id: 'finish', name: '完成' }
];

describe('Steps', () => {
    it('按照当前位置渲染已完成、当前和后续步骤', () => {
        const { container } = render(<Steps currentStepId={2} stepDataList={stepDataList} />);
        const steps = container.querySelectorAll('.xhm-step');

        expect(steps).toHaveLength(3);
        expect(steps[0]).toHaveClass('finished');
        expect(steps[1]).toHaveClass('current');
        expect(steps[2]).toHaveClass('behind');
        expect(within(steps[0]).getByText('创建账号')).toBeInTheDocument();
        expect(within(steps[1]).getByText('完善资料')).toBeInTheDocument();
        expect(within(steps[2]).getByText('完成')).toBeInTheDocument();
    });

    it('已完成步骤使用完成图标，当前和后续步骤保留序号', () => {
        const { container } = render(<Steps currentStepId={2} stepDataList={stepDataList} />);
        const steps = container.querySelectorAll('.xhm-step');

        expect(steps[0].querySelector('.cuicon-Submission')).toBeInTheDocument();
        expect(within(steps[1]).getByText('2')).toBeInTheDocument();
        expect(within(steps[2]).getByText('3')).toBeInTheDocument();
    });

    it('currentStepId 更新后刷新各步骤状态', () => {
        const { container, rerender } = render(
            <Steps currentStepId={1} stepDataList={stepDataList} />
        );

        rerender(<Steps currentStepId={3} stepDataList={stepDataList} />);

        const steps = container.querySelectorAll('.xhm-step');
        expect(steps[0]).toHaveClass('finished');
        expect(steps[1]).toHaveClass('finished');
        expect(steps[2]).toHaveClass('current');
    });

    it('空数据列表渲染空的步骤容器', () => {
        const { container } = render(<Steps currentStepId={1} stepDataList={[]} />);

        expect(container.querySelector('.xhm-steps')).toBeInTheDocument();
        expect(container.querySelectorAll('.xhm-step')).toHaveLength(0);
        expect(screen.queryByText('创建账号')).not.toBeInTheDocument();
    });

    it.todo('支持使用 stepDataList 条目的 id 指定当前步骤');
});
