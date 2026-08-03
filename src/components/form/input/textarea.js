import React, { Component } from 'react';
import { classes } from './../../../utils';
import Input from './index';

export default class Textarea extends Input {
    classesMap() {
        let classNameMap = {
            'xhm-form-input-wrap': true,
            'xhm-form-textarea-wrap': true,
            invalid: this.state.invalid,
            focus: this.state.focus
        };

        this.props.className && (classNameMap[this.props.className] = true);

        return classNameMap;
    }

    renderCount () {
        if (this.props.maxLength > 0) {
            let currentNum = this.state.value ? this.state.value.length : 0;
            return (<span className="xhm-form-text-count">{currentNum}/{this.props.maxLength}</span>);
        }
        return null;
    }

    renderInput() {
        return (
            <>
            <textarea
                className="custom-scroll-container"
                ref="iptEle"
                required
                placeholder={this.props.placeholder || this.getDefaultPlaceHolder()}
                defaultValue={this.state.value || ''}
                onChange={this.onChange}
                onFocus={e =>
                    this.setState({ focus: true }, () => this.triggerOriginEvent('onFocus', e))
                }
                onBlur={e =>
                    this.setState({ focus: false }, () => this.triggerOriginEvent('onBlur', e))
                }
            ></textarea>
            {this.renderCount()}
            </>
        );
    }
}
