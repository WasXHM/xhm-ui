import React from 'react';

import { act, fireEvent, render, screen } from '../../../../tests/test-utils';
import Popup from '../index';

function renderPopup(props = {}) {
    return render(
        <div>
            <button type="button">悬浮触发</button>
            <Popup {...props}>
                <div>浮层内容</div>
            </Popup>
        </div>
    );
}

function advanceTimers(milliseconds) {
    act(() => {
        jest.advanceTimersByTime(milliseconds);
    });
}

function openPopup(trigger) {
    fireEvent.mouseEnter(trigger);
    advanceTimers(10);
    return document.body.querySelector('.xhm-popup-portal');
}

describe('Popup', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    it('延迟显示并通过 Portal 把浮层挂载到 document.body', () => {
        renderPopup();
        const trigger = screen.getByRole('button', { name: '悬浮触发' });

        expect(document.body.querySelector('.xhm-popup-portal')).not.toBeInTheDocument();

        fireEvent.mouseEnter(trigger);
        advanceTimers(9);
        expect(document.body.querySelector('.xhm-popup-portal')).not.toBeInTheDocument();

        advanceTimers(1);
        const portal = document.body.querySelector('.xhm-popup-portal');
        expect(portal).toBeInTheDocument();
        expect(portal.parentElement).toBe(document.body);
        expect(portal).toHaveStyle({ display: 'block' });
        expect(screen.getByText('浮层内容')).toBeInTheDocument();
    });

    it('把 overlay class、style 和 offset 应用于浮层', () => {
        renderPopup({
            offset: { top: 12, left: 7 },
            overlayClassName: 'account-popup',
            overlayStyle: { maxWidth: '240px', padding: '12px' }
        });
        const trigger = screen.getByRole('button', { name: '悬浮触发' });
        jest.spyOn(trigger, 'getBoundingClientRect').mockReturnValue({
            top: 20,
            right: 130,
            bottom: 50,
            left: 30,
            width: 100,
            height: 30,
            x: 30,
            y: 20,
            toJSON: () => ({})
        });
        jest.spyOn(document.body, 'getBoundingClientRect').mockReturnValue({
            top: 0,
            right: 1024,
            bottom: 768,
            left: 0,
            width: 1024,
            height: 768,
            x: 0,
            y: 0,
            toJSON: () => ({})
        });

        const portal = openPopup(trigger);

        expect(portal).toHaveClass('xhm-popup-portal', 'account-popup');
        expect(portal).toHaveStyle({
            display: 'block',
            top: '62px',
            left: '37px',
            maxWidth: '240px',
            padding: '12px'
        });
    });

    it('鼠标离开触发元素后按默认延时隐藏，并保留 Portal 供再次显示', () => {
        renderPopup();
        const trigger = screen.getByRole('button', { name: '悬浮触发' });
        const portal = openPopup(trigger);

        fireEvent.mouseLeave(trigger);
        advanceTimers(9);
        expect(portal).toHaveStyle({ display: 'block' });

        advanceTimers(1);
        expect(portal).toBeInTheDocument();
        expect(portal).toHaveStyle({ display: 'none' });

        fireEvent.mouseEnter(trigger);
        advanceTimers(10);
        expect(portal).toHaveStyle({ display: 'block' });
    });

    it('panelHold 允许鼠标从触发元素移动到浮层后继续保持显示', () => {
        renderPopup({ panelHold: true });
        const trigger = screen.getByRole('button', { name: '悬浮触发' });
        const portal = openPopup(trigger);

        fireEvent.mouseLeave(trigger);
        fireEvent.mouseEnter(portal);
        advanceTimers(500);
        expect(portal).toHaveStyle({ display: 'block' });

        fireEvent.mouseLeave(portal);
        advanceTimers(499);
        expect(portal).toHaveStyle({ display: 'block' });
        advanceTimers(1);
        expect(portal).toHaveStyle({ display: 'none' });
    });

    it('卸载时移除触发器监听并清理 Portal DOM', () => {
        const { unmount } = renderPopup();
        const trigger = screen.getByRole('button', { name: '悬浮触发' });
        openPopup(trigger);
        const removeEventListener = jest.spyOn(trigger, 'removeEventListener');

        unmount();

        expect(removeEventListener).toHaveBeenCalledWith('mouseenter', expect.any(Function));
        expect(removeEventListener).toHaveBeenCalledWith('mouseleave', expect.any(Function));
        expect(document.body.querySelector('.xhm-popup-portal')).not.toBeInTheDocument();
    });

    it.todo('卸载时清除尚未执行的显示或隐藏定时器');
});
