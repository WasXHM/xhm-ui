import React from 'react';

import Input from '../index';
import { fireEvent, render, screen } from '../../../../../tests/test-utils';

describe('Input', () => {
    it('renders its initial value and native input options', () => {
        render(<Input value="draft" placeholder="请输入标题" readonly type="text" />);

        const input = screen.getByRole('textbox');
        expect(input).toHaveValue('draft');
        expect(input).toHaveAttribute('placeholder', '请输入标题');
        expect(input).toHaveAttribute('readonly');
        expect(input).toHaveAttribute('type', 'text');
    });

    it('updates its value and reports validation information through onChange', () => {
        const onChange = jest.fn();
        render(<Input value="" onChange={onChange} />);

        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 'new title' } });

        expect(input).toHaveValue('new title');
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith(
            'new title',
            expect.objectContaining({ invalid: false })
        );
    });

    it.each([
        {
            name: 'required',
            props: { require: true, invalidMsg: '标题不能为空' },
            initialValue: 'draft',
            nextValue: '',
            invalidProp: 'require',
            message: '标题不能为空'
        },
        {
            name: 'minimum length',
            props: { minLength: 3 },
            initialValue: 'valid',
            nextValue: 'ab',
            invalidProp: 'minLength',
            message: '长度不得小于3个字符'
        },
        {
            name: 'maximum length',
            props: { maxLength: 3 },
            initialValue: 'ok',
            nextValue: 'abcd',
            invalidProp: 'maxLength',
            message: '长度不得超过3个字符'
        },
        {
            name: 'pattern',
            props: { pattern: '^[A-Z]+$', patternInvalidMsg: '仅允许大写字母' },
            initialValue: 'ABC',
            nextValue: 'abc',
            invalidProp: 'pattern',
            message: '仅允许大写字母'
        }
    ])(
        'reports $name validation failures',
        ({ props, initialValue, nextValue, invalidProp, message }) => {
            const onChange = jest.fn();
            render(<Input {...props} value={initialValue} onChange={onChange} />);

            fireEvent.change(screen.getByRole('textbox'), {
                target: { value: nextValue }
            });

            expect(screen.getByText(message)).toHaveClass('xhm-invalid-msg');
            expect(onChange.mock.calls[0][0]).toBe(nextValue);
            expect(onChange.mock.calls[0][1]).toEqual(
                expect.objectContaining({ invalid: true, invalidProp, invalidMsg: message })
            );
        }
    );

    it('synchronizes value and disabled updates from props without emitting onChange', () => {
        const onChange = jest.fn();
        const { rerender } = render(<Input value="first" disabled={false} onChange={onChange} />);

        rerender(<Input value="second" disabled onChange={onChange} />);

        expect(screen.getByRole('textbox')).toHaveValue('second');
        expect(screen.getByRole('textbox')).toBeDisabled();
        expect(onChange).not.toHaveBeenCalled();
    });

    it('reflects focus state and forwards focus and blur events', () => {
        const onFocus = jest.fn();
        const onBlur = jest.fn();
        const { container } = render(<Input value="focus me" onFocus={onFocus} onBlur={onBlur} />);
        const input = screen.getByRole('textbox');
        const wrapper = container.querySelector('.xhm-form-input-wrap');

        fireEvent.focus(input);
        expect(wrapper).toHaveClass('focus');
        expect(onFocus).toHaveBeenCalledTimes(1);

        fireEvent.blur(input);
        expect(wrapper).not.toHaveClass('focus');
        expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('forwards keypress and reports the current value when Enter is pressed', () => {
        const onKeyPress = jest.fn();
        const onEnter = jest.fn();
        render(<Input value="run search" onKeyPress={onKeyPress} onEnter={onEnter} />);

        fireEvent.keyPress(screen.getByRole('textbox'), {
            key: 'Enter',
            code: 'Enter',
            charCode: 13
        });

        expect(onKeyPress).toHaveBeenCalledTimes(1);
        expect(onEnter).toHaveBeenCalledWith('run search');
    });

    it.todo('native required should follow the validation contract instead of defaulting to true');
    it.todo('value should be clearable when a controlled parent passes undefined');
    it.todo('readonly and validation props should synchronize after mount');
});
