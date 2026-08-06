import React from 'react';

import TransferBox from '../index';
import { fireEvent, render, waitFor, within } from '../../../../tests/test-utils';

jest.mock(
    '../../tooltip',
    () =>
        function TooltipMock() {
            return null;
        }
);

jest.mock(
    '../../form/input/searchInput',
    () =>
        function SearchInputMock() {
            return null;
        }
);

const initialOptions = [
    { value: 'alpha', label: 'Alpha' },
    { value: 'beta', label: 'Beta' }
];

function getPanels(container) {
    return {
        left: container.querySelector('.xhm-transfer-left'),
        right: container.querySelector('.xhm-transfer-right')
    };
}

function getOption(panel, name) {
    return within(panel).getByText(name).closest('.option-item');
}

describe('TransferBox', () => {
    it('外部 options 更新时刷新展示项且不污染 value 或触发 onChange', () => {
        const value = ['beta'];
        const onChange = jest.fn();
        const { container, rerender } = render(
            <TransferBox
                searchAble={false}
                value={value}
                options={initialOptions}
                onChange={onChange}
            />
        );
        const panels = getPanels(container);

        expect(getOption(panels.left, 'Beta')).toHaveClass('disabled');
        expect(getOption(panels.right, 'Beta')).toHaveStyle({ display: 'block' });

        const nextOptions = [
            { value: 'beta', label: 'Beta（更新）' },
            { value: 'gamma', label: 'Gamma' }
        ];
        rerender(
            <TransferBox
                searchAble={false}
                value={value}
                options={nextOptions}
                onChange={onChange}
            />
        );

        expect(within(panels.left).queryByText('Alpha')).not.toBeInTheDocument();
        expect(getOption(panels.left, 'Beta（更新）')).toHaveClass('disabled');
        expect(getOption(panels.left, 'Gamma')).not.toHaveClass('disabled');
        expect(getOption(panels.right, 'Beta（更新）')).toHaveStyle({ display: 'block' });
        expect(getOption(panels.right, 'Gamma')).toHaveStyle({ display: 'none' });
        expect(value).toEqual(['beta']);
        expect(onChange).not.toHaveBeenCalled();
    });

    it('用户添加选项时通过 onChange 返回完整的已选 id 列表', async () => {
        const onChange = jest.fn();
        const { container } = render(
            <TransferBox
                searchAble={false}
                value={['beta']}
                options={initialOptions}
                onChange={onChange}
            />
        );
        const { left, right } = getPanels(container);

        fireEvent.click(getOption(left, 'Alpha').querySelector('.cuicon-add_form'));

        await waitFor(() => {
            expect(onChange).toHaveBeenCalledTimes(1);
        });
        expect(onChange).toHaveBeenCalledWith(['beta', 'alpha']);
        expect(getOption(left, 'Alpha')).toHaveClass('disabled');
        expect(getOption(right, 'Alpha')).toHaveStyle({ display: 'block' });
    });
});
