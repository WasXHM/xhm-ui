import React from 'react';

import Checkbox from '../checkbox';
import { fireEvent, render, screen } from '../../../../../tests/test-utils';

function getCheckbox(label) {
    return screen.getByText(label).closest('.xhm-checkbox');
}

describe('Checkbox', () => {
    it('renders its selected state and label', () => {
        render(
            <Checkbox selected value="terms">
                接受条款
            </Checkbox>
        );

        const checkbox = getCheckbox('接受条款');
        expect(checkbox).toHaveClass('selected');
        expect(checkbox.querySelector('.check-icon')).toHaveClass('cuicon-selected');
        expect(screen.getByText('接受条款')).toHaveClass('xhm-check-label-content');
    });

    it('toggles selection and reports selected and value through onChange', () => {
        const onChange = jest.fn();
        render(
            <Checkbox value="email" onChange={onChange}>
                邮件通知
            </Checkbox>
        );
        const checkbox = getCheckbox('邮件通知');

        fireEvent.click(checkbox);
        expect(checkbox).toHaveClass('selected');
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange.mock.calls[0].slice(0, 2)).toEqual([true, 'email']);

        fireEvent.click(checkbox);
        expect(checkbox).not.toHaveClass('selected');
        expect(onChange).toHaveBeenCalledTimes(2);
        expect(onChange.mock.calls[1].slice(0, 2)).toEqual([false, 'email']);
    });

    it('clears indeterminate state when selected by the user', () => {
        const onChange = jest.fn();
        render(
            <Checkbox indeterminate value="partial" onChange={onChange}>
                部分选择
            </Checkbox>
        );
        const checkbox = getCheckbox('部分选择');

        expect(checkbox).toHaveClass('selectedsome');
        expect(checkbox.querySelector('.check-icon')).toHaveClass('cuicon-selectedsome');

        fireEvent.click(checkbox);

        expect(checkbox).toHaveClass('selected');
        expect(checkbox).not.toHaveClass('selectedsome');
        expect(onChange.mock.calls[0].slice(0, 2)).toEqual([true, 'partial']);
    });

    it('ignores clicks while disabled', () => {
        const onChange = jest.fn();
        render(
            <Checkbox disabled value="locked" onChange={onChange}>
                不可修改
            </Checkbox>
        );
        const checkbox = getCheckbox('不可修改');

        fireEvent.click(checkbox);

        expect(checkbox).toHaveClass('disabled');
        expect(checkbox).not.toHaveClass('selected');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('synchronizes selected, disabled, and indeterminate updates from props', () => {
        const { rerender } = render(<Checkbox value="sync">同步状态</Checkbox>);
        const checkbox = getCheckbox('同步状态');

        rerender(
            <Checkbox value="sync" selected disabled indeterminate>
                同步状态
            </Checkbox>
        );

        expect(checkbox).toHaveClass('selected', 'selectedsome', 'disabled');
        expect(checkbox.querySelector('.check-icon')).toHaveClass(
            'cuicon-selectedsome',
            'disabled'
        );
    });

    it.todo('the root should expose native checkbox, focus, and keyboard semantics');
});
