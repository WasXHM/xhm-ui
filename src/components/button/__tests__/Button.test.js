import React from 'react';

import Button from '../index';
import { act, createDeferred, fireEvent, render, screen } from '../../../../tests/test-utils';

describe('Button', () => {
    it('renders its label and supported visual variants', () => {
        render(
            <Button type="primary" size="tiny" className="save-action" data-testid="save-button">
                保存
            </Button>
        );

        expect(screen.getByText('保存')).toBeInTheDocument();
        expect(screen.getByTestId('save-button')).toHaveClass(
            'xhm-btn',
            'type-primary',
            'size-tiny',
            'save-action'
        );
    });

    it('calls onClick with the click event', () => {
        const onClick = jest.fn();
        render(<Button onClick={onClick}>执行</Button>);

        fireEvent.click(screen.getByText('执行'));

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(onClick.mock.calls[0][0]).toEqual(expect.objectContaining({ type: 'click' }));
    });

    it('ignores clicks while disabled or externally loading', () => {
        const disabledClick = jest.fn();
        const loadingClick = jest.fn();
        render(
            <>
                <Button disabled onClick={disabledClick} data-testid="disabled-button">
                    已禁用
                </Button>
                <Button loading onClick={loadingClick} data-testid="loading-button">
                    正在保存
                </Button>
            </>
        );

        fireEvent.click(screen.getByText('已禁用'));
        fireEvent.click(screen.getByText('正在保存'));

        expect(disabledClick).not.toHaveBeenCalled();
        expect(loadingClick).not.toHaveBeenCalled();
        expect(screen.getByTestId('disabled-button')).toHaveClass('disabled');
        expect(
            screen.getByTestId('loading-button').querySelector('.cuicon-loadingOuter')
        ).toBeInTheDocument();
    });

    it('tracks a returned Promise and prevents duplicate clicks until it settles', async () => {
        const deferred = createDeferred();
        const onClick = jest.fn(() => deferred.promise);
        render(
            <Button onClick={onClick} data-testid="async-button">
                发布
            </Button>
        );

        const button = screen.getByTestId('async-button');
        fireEvent.click(button);

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(button).toHaveClass('loading');
        expect(button.querySelector('.cuicon-loadingOuter')).toBeInTheDocument();

        fireEvent.click(button);
        expect(onClick).toHaveBeenCalledTimes(1);

        await act(async () => {
            deferred.resolve('published');
            await deferred.promise;
        });

        expect(button).not.toHaveClass('loading');
        expect(button.querySelector('.cuicon-loadingOuter')).not.toBeInTheDocument();
    });

    it.todo('external loading should expose the same loading class as Promise loading');
    it.todo('the root should provide native button and keyboard semantics');
    it.todo('Promise-like values should participate in automatic loading state');
});
