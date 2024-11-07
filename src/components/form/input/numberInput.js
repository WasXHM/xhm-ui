import React, { Component } from 'react';
import Input from './index';

export default class NumberInput extends Input {
    constructor(props) {
        super(props);
    }

    checkInvalid (value) {
        if (value && this.checkNumberPattern(value)) {
            return {
                invalid: true,
                invalidProp: 'pattern',
                invalidMsg: this.props.patternInvalidMsg || '请输入数字格式'
            }
        } else {
            return Input.prototype.checkInvalid.call(this, value);
        }
    }

    checkNumberPattern(value) {
        let invalid = false;
        let pattern = /^[0-9]*([\.][0-9]{1,})?$/;
        // debugger;
        if (pattern) {
            if (typeof pattern === 'string') {
                //     debugger
                pattern = new RegExp(pattern);
            }
            // debugger
            let matched = pattern.test(value);
            invalid = !matched;
        }
        return invalid;
    }
}
