import React, { Component } from 'react';
import { classes, notNU } from './../../../utils';

import MessagePortal from './messagePortal'

const EnterCharCode = 13;

export default class Input extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.value = this.props.value;
        this.state.require = this.props.require;
        this.state.disabled = !!this.props.disabled;
        this.state.readonly = !!this.props.readonly;
        this.state.invalid = false;
        this.state.invalidProp = null;
        this.state.invalidMsg = null;

        this.onChange = this.onChange.bind(this);
        this.triggerKeyPress = this.triggerKeyPress.bind(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            if (notNU(newProps.value) && newProps.value !== this.state.value) {
                this.updateState(newProps.value, true);
            }
            if (notNU(newProps.disabled) && typeof newProps.disabled === 'boolean' && newProps.disabled !== this.state.disabled) {
                this.setState({ disabled: !!newProps.disabled });
            }
        }
    }

    onChange(event) {
        if (this.state.disabled) { return; }
        this.updateState(event.target.value);
    }

    checkInvalid(value) {
        // value = value;

        let invalid = false,
            invalidProp = '',
            invalidMsg = '';

        if (this.checkRequire(value)) {
            invalid = true;
            invalidProp = 'require';
            invalidMsg = this.props.invalidMsg || 'Should Not Be Empty !!';
        } else if (this.checkMinLength(value)) {
            invalid = true;
            invalidProp = 'minLength';
            invalidMsg = `长度不得小于${this.props.minLength}个字符`;
        } else if (this.checkMaxLength(value)) {
            invalid = true;
            invalidProp = 'maxLength';
            invalidMsg = `长度不得超过${this.props.maxLength}个字符`;
        } else if (this.checkPattern(value)) {
            invalid = true;
            invalidProp = 'pattern';
            invalidMsg = this.props.patternInvalidMsg || '格式不符合';
        }

        let invalidInfo = {
            invalid,
            invalidProp,
            invalidMsg
        };

        return invalidInfo;
    }


    updateState(value, fromProps) {
        let require = !!this.state.require;

        let invalidInfo = this.checkInvalid(value);

        let invalid = invalidInfo.invalid;
        let invalidProp = invalidInfo.invalidProp;
        let invalidMsg = invalidInfo.invalidMsg;

        // console.log(value)
        // console.log(invalidInfo)

        this.setState(
            {
                value,
                invalid,
                invalidProp,
                invalidMsg
            },
            !fromProps
                ? () => {
                      this.props.onChange &&
                          typeof this.props.onChange == 'function' &&
                          this.props.onChange(this.state.value, invalidInfo);
                      this.props.__parentInjectChange__ &&
                          typeof this.props.__parentInjectChange__ == 'function' &&
                          this.props.__parentInjectChange__(this.state.value, invalidInfo);
                  }
                : null
        );
    }

    getInvalidInfo() {
        let { invalid, invalidProp, invalidMsg } = this.state;

        if (notNU(this.props.invalid)) {
            invalid = !!this.props.invalid;
            invalidProp = '';
            if (notNU(this.props.invalidMsg)) {
                invalidMsg = this.props.invalidMsg;
            }
        }

        return { invalid, invalidProp, invalidMsg };
    }

    checkPattern(value) {
        let invalid = false;
        let pattern = this.props.pattern;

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

    checkMaxLength(value) {
        let invalid = false;
        let maxLength = parseInt(this.props.maxLength);

        if (!Number.isNaN(maxLength)) {
            return value.length > maxLength;
        }
        return false;
    }

    checkMinLength(value) {
        let invalid = false;
        let minLength = parseInt(this.props.minLength);

        if (!Number.isNaN(minLength)) {
            return value.length < minLength;
        }
        return false;
    }

    checkRequire(value) {
        if (this.props.require) {
            return !value;
        }
        return false;
    }


    classesMap() {
        let invalidInfo = this.getInvalidInfo();

        let classNameMap = {
            'xhm-form-input-wrap': true,
            invalid: invalidInfo.invalid,
            focus: this.state.focus,
            disabled: this.state.disabled,
            [this.props.size]: true
        };

        this.props.className && (classNameMap[this.props.className] = true);

        return classNameMap;
    }

    getDefaultPlaceHolder() {
        return '';
    }

    renderInput() {
        return (
            <input
                ref="iptEle"
                type={this.props.type || 'text'}
                required={typeof this.props.required === "boolean" ? this.props.required : true}
                placeholder={this.props.placeholder || this.getDefaultPlaceHolder()}
                disabled={this.state.disabled}
                readOnly={this.state.readonly}
                value={this.state.value || ''}
                onChange={this.onChange}
                onFocus={e =>
                    {e.persist && typeof e.persist === 'function' && e.persist();
                    this.setState({ focus: true }, () => this.triggerOriginEvent('onFocus', e))}
                }
                onBlur={e =>
                    {e.persist && typeof e.persist === 'function' && e.persist();
                    this.setState({ focus: false }, () => this.triggerOriginEvent('onBlur', e));}
                }
                onKeyPress={this.triggerKeyPress}
            ></input>
        );
    }

    renderInvalid() {
        let invalidInfo = this.getInvalidInfo();

        return (
            invalidInfo.invalid &&
            invalidInfo.invalidMsg && <div className="xhm-invalid-msg">{invalidInfo.invalidMsg}</div>
        );
        // return invalidInfo.invalid && invalidInfo.invalidMsg && <MessagePortal
        //     handler={this.iptEle}
        //     visible={true}
        //     className="xhm-popup-invalid-msg"
        // >{invalidInfo.invalidMsg}</MessagePortal>;
    }

    render() {
        return (
            <div className={classes(this.classesMap())} style={this.props.style}>
                {this.renderInput()}
                {this.renderInvalid()}
            </div>
        );
    }

    componentDidMount() {
        // console.log(this.refs.iptEle)
        this.iptEle = this.refs && this.refs.iptEle;

        if (this.props.autoFocus) {
            this.iptEle.focus && this.iptEle.focus();
        }
    }

    triggerKeyPress(e) {
        // console.log(this.state.value);
        // // debugger
        this.triggerOriginEvent('onKeyPress', e);
        if (e.charCode === EnterCharCode) {
            this.props.onEnter &&
                typeof this.props.onEnter === 'function' &&
                this.props.onEnter(this.state.value || '');
        }
    }

    triggerOriginEvent(eventKey, e) {
        // debugger
        this.props[eventKey] &&
            typeof this.props[eventKey] === 'function' &&
            this.props[eventKey](e);
    }
}
