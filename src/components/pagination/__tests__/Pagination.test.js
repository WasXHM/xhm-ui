import React from 'react';

import Pagination from '../index';
import { fireEvent, render, screen, within } from '../../../../tests/test-utils';

jest.mock('../../select/super-select', () => {
    const React = require('react');
    const PropTypes = require('prop-types');

    function SelectMock({ value, options = [], onChange }) {
        const isPageSizeSelect =
            options.length === 5 &&
            options[0] === 5 &&
            options[1] === 10 &&
            options[options.length - 1] === 100;

        return (
            <select
                aria-label={isPageSizeSelect ? 'page-size' : 'page-index'}
                value={value}
                onChange={event => onChange(Number(event.target.value))}
            >
                {options.map(option => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        );
    }

    SelectMock.propTypes = {
        value: PropTypes.number,
        options: PropTypes.arrayOf(PropTypes.number),
        onChange: PropTypes.func
    };

    return SelectMock;
});

function getPreviousButton(container) {
    return container.querySelector('.cuicon-arrow-left').closest('.md-icon-button');
}

function getNextButton(container) {
    return container.querySelector('.cuicon-arrow-right1').closest('.md-icon-button');
}

describe('Pagination', () => {
    it('根据 total 和 pageSize 向页码选择器提供完整页数', () => {
        render(<Pagination total={95} pageIndex={1} pageSize={10} />);

        const pageIndexSelect = screen.getByLabelText('page-index');
        const pageOptions = within(pageIndexSelect).getAllByRole('option');

        expect(pageOptions).toHaveLength(10);
        expect(pageOptions.map(option => Number(option.value))).toEqual([
            1, 2, 3, 4, 5, 6, 7, 8, 9, 10
        ]);
    });

    it('上一页和下一页在首尾边界不触发越界回调', () => {
        const onChange = jest.fn();
        const { container } = render(
            <Pagination total={30} pageIndex={1} pageSize={10} onChange={onChange} />
        );
        const previousButton = getPreviousButton(container);
        const nextButton = getNextButton(container);

        fireEvent.click(previousButton);
        expect(onChange).not.toHaveBeenCalled();

        fireEvent.click(nextButton);
        expect(onChange).toHaveBeenLastCalledWith({ pageIndex: 2, pageSize: 10 });

        fireEvent.click(nextButton);
        expect(onChange).toHaveBeenLastCalledWith({ pageIndex: 3, pageSize: 10 });

        fireEvent.click(nextButton);
        expect(onChange).toHaveBeenCalledTimes(2);

        fireEvent.click(previousButton);
        expect(onChange).toHaveBeenLastCalledWith({ pageIndex: 2, pageSize: 10 });
    });

    it('选择页码时通过对象返回 pageIndex 和当前 pageSize', () => {
        const onChange = jest.fn();
        render(<Pagination total={80} pageIndex={1} pageSize={10} onChange={onChange} />);

        fireEvent.change(screen.getByLabelText('page-index'), { target: { value: '4' } });

        expect(screen.getByLabelText('page-index')).toHaveValue('4');
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith({ pageIndex: 4, pageSize: 10 });
    });

    it('修改 pageSize 时重置到第一页并返回新的分页对象', () => {
        const onChange = jest.fn();
        render(<Pagination total={95} pageIndex={3} pageSize={10} onChange={onChange} />);

        fireEvent.change(screen.getByLabelText('page-size'), { target: { value: '30' } });

        expect(screen.getByLabelText('page-size')).toHaveValue('30');
        expect(screen.getByLabelText('page-index')).toHaveValue('1');
        expect(within(screen.getByLabelText('page-index')).getAllByRole('option')).toHaveLength(4);
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith({ pageIndex: 1, pageSize: 30 });
    });

    it('同步外部 total、pageIndex 和 pageSize 更新且不额外触发回调', () => {
        const onChange = jest.fn();
        const { container, rerender } = render(
            <Pagination total={95} pageIndex={2} pageSize={10} onChange={onChange} />
        );

        rerender(<Pagination total={121} pageIndex={3} pageSize={30} onChange={onChange} />);

        expect(screen.getByLabelText('page-size')).toHaveValue('30');
        expect(screen.getByLabelText('page-index')).toHaveValue('3');
        expect(within(screen.getByLabelText('page-index')).getAllByRole('option')).toHaveLength(5);
        expect(container.querySelector('.total-current')).toHaveTextContent('121');
        expect(container.querySelector('.total-current')).toHaveTextContent('61-90');
        expect(onChange).not.toHaveBeenCalled();
    });

    it.todo('disabled 为 true 时禁止页码、pageSize 和上一页/下一页交互');
});
