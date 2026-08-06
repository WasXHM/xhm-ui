import React from 'react';

import Radiobox, { RadioboxGroup } from '../radiobox';
import { fireEvent, render, screen } from '../../../../../tests/test-utils';

function getRadiobox(label) {
    return screen.getByText(label).closest('.xhm-radiobox');
}

describe('Radiobox', () => {
    it('renders default and selected states', () => {
        render(
            <>
                <Radiobox value="draft">草稿</Radiobox>
                <Radiobox value="published" selected>
                    已发布
                </Radiobox>
            </>
        );

        const defaultRadiobox = getRadiobox('草稿');
        const selectedRadiobox = getRadiobox('已发布');

        expect(defaultRadiobox).not.toHaveClass('selected');
        expect(defaultRadiobox.querySelector('.radio-icon')).toHaveClass('cuicon-unselected1');
        expect(selectedRadiobox).toHaveClass('selected');
        expect(selectedRadiobox.querySelector('.radio-icon')).toHaveClass('cuicon-selected1');
    });

    it('selects once and calls onSelect without changing back on a second click', () => {
        const onSelect = jest.fn();
        render(
            <Radiobox value="email" onSelect={onSelect}>
                邮件通知
            </Radiobox>
        );
        const radiobox = getRadiobox('邮件通知');

        fireEvent.click(radiobox);

        expect(radiobox).toHaveClass('selected');
        expect(onSelect).toHaveBeenCalledTimes(1);
        expect(onSelect).toHaveBeenCalledWith();

        fireEvent.click(radiobox);

        expect(radiobox).toHaveClass('selected');
        expect(onSelect).toHaveBeenCalledTimes(1);
    });

    it('ignores clicks while disabled', () => {
        const onSelect = jest.fn();
        render(
            <Radiobox value="archived" disabled onSelect={onSelect}>
                已归档
            </Radiobox>
        );
        const radiobox = getRadiobox('已归档');

        fireEvent.click(radiobox);

        expect(radiobox).toHaveClass('disabled');
        expect(radiobox).not.toHaveClass('selected');
        expect(radiobox.querySelector('.radio-icon')).toHaveClass('disabled');
        expect(onSelect).not.toHaveBeenCalled();
    });

    it.todo('the root should expose native radio, focus, and keyboard semantics');
});

describe('RadioboxGroup', () => {
    it('keeps options mutually exclusive and reports the selected value', () => {
        const onChange = jest.fn();
        render(
            <RadioboxGroup value="design" onChange={onChange}>
                <Radiobox value="design">交互设计</Radiobox>
                <Radiobox value="develop">组件开发</Radiobox>
            </RadioboxGroup>
        );

        const design = getRadiobox('交互设计');
        const develop = getRadiobox('组件开发');
        expect(design).toHaveClass('selected');
        expect(develop).not.toHaveClass('selected');

        fireEvent.click(develop);

        expect(design).not.toHaveClass('selected');
        expect(develop).toHaveClass('selected');
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith('develop');
    });

    it('does not change value when a disabled option is clicked', () => {
        const onChange = jest.fn();
        render(
            <RadioboxGroup value="active" onChange={onChange}>
                <Radiobox value="active">使用中</Radiobox>
                <Radiobox value="archived" disabled>
                    已停用
                </Radiobox>
            </RadioboxGroup>
        );

        const active = getRadiobox('使用中');
        const archived = getRadiobox('已停用');
        fireEvent.click(archived);

        expect(active).toHaveClass('selected');
        expect(archived).not.toHaveClass('selected');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('synchronizes selection when the external value changes', () => {
        const { rerender } = render(
            <RadioboxGroup value="design">
                <Radiobox value="design">设计</Radiobox>
                <Radiobox value="develop">开发</Radiobox>
            </RadioboxGroup>
        );

        expect(getRadiobox('设计')).toHaveClass('selected');
        expect(getRadiobox('开发')).not.toHaveClass('selected');

        rerender(
            <RadioboxGroup value="develop">
                <Radiobox value="design">设计</Radiobox>
                <Radiobox value="develop">开发</Radiobox>
            </RadioboxGroup>
        );

        expect(getRadiobox('设计')).not.toHaveClass('selected');
        expect(getRadiobox('开发')).toHaveClass('selected');
    });

    it.todo('the group should expose radiogroup semantics and keyboard navigation');
});
