import React from 'react';
import moment from 'moment';
import { classes, translate, bindTranslateLangChange, unBindTranslateLangChange } from './../../utils';

import DatePicker from './../date-picker';

import DropDown from './../dropdown/index_v2';
import Timer from './../timer';

import Tw from './../translate';

/**
    <TimePicker value={someDefaultValue}></TimePicker>
    // *******************
    // Props:
    // value: '11:12:13',
    // onChange: function (selectedTime) {} // 选中变化事件
    // *******************
*/
export default class TimePicker extends DatePicker {
    constructor(props) {
        super(props);

        this.state = this.state || {};
        this.state.tempValue = this.state.value;
        this.selectTime = this.selectTime.bind(this);
        this.setTempValue = this.setTempValue.bind(this);

        this.state.mode = props.mode || 'HH:mm:ss';

        this.state.placeholder = this.props.placeholder || translate('SELECT_TIME');

        this.state.min = this.props.min && moment(this.props.min, this.state.mode);
        this.state.max = this.props.max && moment(this.props.max, this.state.mode);
    }

    valueStrValided(value) {
        return moment(value, this.state.mode).isValid();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            let newState = null;
            if (
                // (newProps.value || this.state.value) &&
                newProps.value !== this.state.value
            ) {
                // this.updateValue()
                let newValue = newProps.value || '';

                newState = {
                    value: newValue,
                    tempValue: newValue,
                    valueVailded: this.valueStrValided(newValue)
                };
            }
            if (newProps.min !== this.props.min || newProps.max !== this.props.max) {
                newState = newState || {};
                newState.min = newProps.min && moment(newProps.min, this.state.mode);
                newState.max = newProps.max && moment(newProps.max, this.state.mode);
            }

            newState && this.setState(newState);
        }
    }

    componentDidMount() {
        DatePicker.prototype.componentDidMount.call(this);

        this.changeLanguageCallback = (function () {
            let placeholder = this.props.placeholder || translate('SELECT_TIME');
            if (placeholder !== this.state.placeholder) {
                this.setState({ placeholder: placeholder });
            }
        }).bind(this);

        bindTranslateLangChange(this.changeLanguageCallback);
    }
    componentWillUnmount() {
        DatePicker.prototype.componentWillUnmount.call(this);

        unBindTranslateLangChange(this.changeLanguageCallback);
    }

    selectTime(e) {
        // var newValue = moment(time, 'HH:mm:ss').format('HH:mm:ss');
        e.stopPropagation();

        let tempValue = this.state.tempValue;

        this.updateValue(tempValue);
        this.hideCalendar();
    }

    setCurrentTime(e) {
        e.stopPropagation();

        let tempValue = moment().format(this.state.mode);
        this.updateValue(tempValue);
        this.hideCalendar();
    }

    setTempValue(tempValue) {
        this.state.tempValue = tempValue;
        this.setState({ tempValue: this.state.tempValue });
    }

    inputClick(e) {
        DatePicker.prototype.inputClick.call(this, e);
        this.state.tempValue = this.state.value;
    }

    render() {
        return (
            <div className={classes({ "xhm-date-picker xhm-time-picker": true, "disabled": this.props.disabled })} onClick={this.inputClick} style={this.props.style}>
                <DropDown visible={this.state.calendarVisible} disabled={this.props.disabled} trigger={[]}>
                    <div className={'xhm-form-input-wrap' + (this.state.valueVailded ? '' : ' invalid')}>
                        <input
                            type="text"
                            value={this.state.value}
                            onChange={this.valueChange}
                            onFocus={this.inputFocus}
                            onBlur={this.inputBlur}
                            placeholder={this.state.placeholder}
                        ></input>
                        <span className="iconfont cuicon-clock-line time-icon"></span>
                    </div>

                    <div
                        className={
                            'xhm-time-picker xhm-date-picker-drop-panel' +
                            (this.state.calendarVisible ? ' visible' : '')
                        }
                    >
                        <div className="xhm-timer-wrap">
                            <Timer value={this.state.value} onChange={this.setTempValue} mode={this.state.mode} max={this.state.max} min={this.state.min} />
                            <div className="xhm-time-picker-footer">
                                <span
                                    className="xhm-time-now-btn"
                                    onClick={e => this.setCurrentTime(e)}
                                >
                                    <Tw>NOW</Tw>
                                </span>
                                <span
                                    className={classes({
                                        'xhm-time-submit-btn': true,
                                        disabled: !this.state.tempValue
                                    })}
                                    onClick={e => this.selectTime(e)}
                                >
                                    <Tw>CONFIRM</Tw>
                                </span>
                            </div>
                        </div>
                    </div>
                </DropDown>
            </div>
        );
    }
}
