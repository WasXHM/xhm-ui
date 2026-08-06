import React from 'react';

import { render, screen } from '../../../../tests/test-utils';
import Dialog from '../index_v3';

describe('Dialog index_v3', () => {
    it('初始 toggle=false 时不触发 onClosed', () => {
        const onClosed = jest.fn();
        const { unmount } = render(
            <Dialog
                id="initially-closed-dialog"
                modelId="initially-closed-model"
                toggle={false}
                onClosed={onClosed}
            >
                对话框内容
            </Dialog>
        );

        expect(document.getElementById('initially-closed-model')).toBeInTheDocument();
        expect(document.getElementById('initially-closed-dialog')).not.toBeInTheDocument();
        expect(onClosed).not.toHaveBeenCalled();

        unmount();
        expect(document.getElementById('initially-closed-model')).not.toBeInTheDocument();
        expect(onClosed).not.toHaveBeenCalled();
    });

    it('false → true → false 后恰好触发一次 onClosed', () => {
        const onClosed = jest.fn();
        const renderDialog = toggle => (
            <Dialog
                id="toggle-cycle-dialog"
                modelId="toggle-cycle-model"
                toggle={toggle}
                onClosed={onClosed}
            >
                周期内容
            </Dialog>
        );
        const { rerender, unmount } = render(renderDialog(false));

        rerender(renderDialog(true));
        expect(screen.getByText('周期内容')).toBeInTheDocument();
        expect(onClosed).not.toHaveBeenCalled();

        rerender(renderDialog(false));
        expect(document.getElementById('toggle-cycle-dialog')).not.toBeInTheDocument();
        expect(onClosed).toHaveBeenCalledTimes(1);

        unmount();
        expect(document.getElementById('toggle-cycle-model')).not.toBeInTheDocument();
        expect(onClosed).toHaveBeenCalledTimes(1);
    });

    it('id 和 modelId 在同一次挂载期间保持稳定', () => {
        const { rerender, unmount } = render(
            <Dialog id="stable-dialog" modelId="stable-model" toggle>
                稳定标识内容
            </Dialog>
        );

        expect(document.getElementById('stable-model')).toBeInTheDocument();
        expect(document.getElementById('stable-dialog')).toBeInTheDocument();

        rerender(
            <Dialog id="replacement-dialog" modelId="replacement-model" toggle>
                稳定标识内容
            </Dialog>
        );

        expect(document.getElementById('stable-model')).toBeInTheDocument();
        expect(document.getElementById('stable-dialog')).toBeInTheDocument();
        expect(document.getElementById('replacement-model')).not.toBeInTheDocument();
        expect(document.getElementById('replacement-dialog')).not.toBeInTheDocument();

        unmount();
        expect(document.getElementById('stable-model')).not.toBeInTheDocument();
        expect(document.getElementById('stable-dialog')).not.toBeInTheDocument();
    });
});
