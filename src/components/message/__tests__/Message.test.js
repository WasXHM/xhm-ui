import React from 'react';

import Message, { message as globalMessageManager } from '../index';
import { act, cleanup, render, screen } from '../../../../tests/test-utils';

function resetGlobalMessageManager() {
    if (globalMessageManager.updateTimeoutFlag !== null) {
        clearTimeout(globalMessageManager.updateTimeoutFlag);
    }
    globalMessageManager.updateTimeoutFlag = null;
    globalMessageManager.map = {};
    globalMessageManager.list = [];
    globalMessageManager.instanceList = [];
}

describe('Message', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        jest.spyOn(console, 'log').mockImplementation(() => {});
        resetGlobalMessageManager();
    });

    afterEach(() => {
        cleanup();
        act(() => {
            jest.runOnlyPendingTimers();
        });
        resetGlobalMessageManager();
        document.body.innerHTML = '';
        jest.useRealTimers();
    });

    it('automatically closes after displayTime and calls onClosed once', () => {
        const onClosed = jest.fn();
        render(
            <Message toggle displayTime={50} type="success" onClosed={onClosed}>
                保存成功
            </Message>
        );

        expect(screen.getByText('保存成功')).toBeInTheDocument();
        expect(document.body.querySelector('.xhm-message')).toHaveClass('success');
        expect(onClosed).not.toHaveBeenCalled();

        act(() => {
            jest.advanceTimersByTime(49);
        });
        expect(screen.getByText('保存成功')).toBeInTheDocument();
        expect(onClosed).not.toHaveBeenCalled();

        act(() => {
            jest.advanceTimersByTime(1);
        });

        expect(screen.queryByText('保存成功')).not.toBeInTheDocument();
        expect(onClosed).toHaveBeenCalledTimes(1);
    });

    it('clears its pending auto-close timer when unmounted', () => {
        const onClosed = jest.fn();
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
        const setTimeoutSpy = jest.spyOn(window, 'setTimeout');
        const clearTimeoutSpy = jest.spyOn(window, 'clearTimeout');
        const { unmount } = render(
            <Message toggle displayTime={5000} onClosed={onClosed}>
                即将卸载
            </Message>
        );

        const autoCloseTimerCallIndex = setTimeoutSpy.mock.calls.findIndex(
            call => call[1] === 5000
        );
        expect(autoCloseTimerCallIndex).toBeGreaterThanOrEqual(0);
        const autoCloseTimer = setTimeoutSpy.mock.results[autoCloseTimerCallIndex].value;

        act(() => {
            jest.advanceTimersByTime(0);
        });

        unmount();

        expect(clearTimeoutSpy).toHaveBeenCalledWith(autoCloseTimer);
        act(() => {
            jest.runOnlyPendingTimers();
        });

        expect(onClosed).not.toHaveBeenCalled();
        expect(globalMessageManager.list).toHaveLength(0);
        expect(globalMessageManager.map).toEqual({});
        expect(screen.queryByText('即将卸载')).not.toBeInTheDocument();
        expect(consoleError.mock.calls.flat().join(' ')).not.toMatch(
            /state update on an unmounted component/i
        );
    });
});
