import React from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';

import { classes, translate, bindTranslateLangChange, unBindTranslateLangChange } from './../../utils';
import { GetDayCountBetween } from './../calendar/utils';

import DatePicker, { propTypes as datePickerPropTypes } from './../date-picker';
import Calendar from './../calendar';
import Timer from './../timer';
import DropDown from './../dropdown/index_v2';
import Tw from './../translate';

const DefaultDateTimeFormat = 'YYYY-MM-DD HH:mm:ss';
const DefaultDateFormat = 'YYYY-MM-DD';
const DefaultTimeFormat = 'HH:mm:ss';

/**
    <DateTimePicker value={someDefaultValue}></DateTimePicker>
    // *******************
    // Props:
    // value: '2020-03-11 18:08:07',
    // onChange: function (selectedDateTime) {} // 选中变化事件
    // timeMode: 'HH:mm:ss'
    // *******************
*/
class DateTimePicker extends DatePicker {
    constructor(props) {
        super(props);

        this.state = this.state || {};
        this.state.timeMode = this.props.timeMode || DefaultTimeFormat;

        this.dateTimeFormat = `${DefaultDateFormat} ${this.state.timeMode}`;

        if (this.state.value && this.valueStrValided(this.state.value)) {
            this.state.dateValue = moment(this.state.value).format(DefaultDateFormat);
            this.state.timeValue = moment(this.state.value).format(this.state.timeMode);
        }

        this.selectDate = this.selectDate.bind(this);
        this.selectTime = this.selectTime.bind(this);

        this.state.showHour = this.state.timeMode.indexOf('HH') > -1;
        this.state.showMinite = this.state.timeMode.indexOf('mm') > -1;
        this.state.showSecond = this.state.timeMode.indexOf('ss') > -1;

        this.state.timeColumnCount = [this.state.showHour, this.state.showMinite, this.state.showSecond].filter(show => show).length;

        this.state.placeholder = this.props.placeholder || translate('SELECT_DATETIME');

        // debugger

        this.state.max = this.props.max && this.valueStrValided(this.props.max) && moment(this.props.max); //.format(this.state.timeMode);
        this.state.min = this.props.min && this.valueStrValided(this.props.min) && moment(this.props.min); //.format(this.state.timeMode);

        this.state.maxDate = this.state.max && this.state.max.format(DefaultDateFormat); //.format(this.state.timeMode);
        this.state.minDate = this.state.min && this.state.min.format(DefaultDateFormat); //.format(this.state.timeMode);
        this.state.maxTime = this.state.max && this.state.max.format(this.state.timeMode); //.format(this.state.timeMode);
        this.state.minTime = this.state.min && this.state.min.format(this.state.timeMode); //.format(this.state.timeMode);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            let newState = null;
            if (newProps.value !== this.state.value) {
                newState = this.makeNewValueState(newProps.value);
            }
            if (newProps.max !== this.props.max || newProps.min !== this.props.min) {
                newState = newState || {};
                newState.max = newProps.max && this.valueStrValided(newProps.max) && moment(newProps.max); // .format(newProps.timeMode);
                newState.min = newProps.min && this.valueStrValided(newProps.min) && moment(newProps.min); //.format(newProps.timeMode);
                newState.maxDate = newState.max && newState.max.format(DefaultDateFormat); //.format(this.state.timeMode);
                newState.minDate = newState.min && newState.min.format(DefaultDateFormat); //.format(this.state.timeMode);
                newState.maxTime = newState.max && newState.max.format(this.state.timeMode); //.format(this.state.timeMode);
                newState.minTime = newState.min && newState.min.format(this.state.timeMode); //.format(this.state.timeMode);
            }

            newState && this.setState(newState);
        }
    }

    componentDidMount() {
        DatePicker.prototype.componentDidMount.call(this);

        this.changeLanguageCallback = (function () {
            let placeholder = this.props.placeholder || translate('SELECT_DATETIME');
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

    makeNewValueState(newValue) {
        newValue = this.valueStrFormater(newValue);
        let valueVailded = this.valueStrValided(newValue);

        let value = newValue;
        let newState = {
            value,
            valueVailded
        };

        if (value && valueVailded) {
            newState.dateValue = moment(value).format(DefaultDateFormat);
            newState.timeValue = moment(value).format(this.state.timeMode);
        }
        newState.valueEmpty = !value;
        return newState;
    }

    updateValue(newValue) {
        let newState = this.makeNewValueState(newValue);

        this.setState(newState, () => {
            if (this.state.valueVailded) {
                this.triggerOnChange();
            }
        });
    }

    valueStrValided(value) {
        return (moment(value, this.dateTimeFormat).format(this.dateTimeFormat) === value); // && (!this.checkDateIsDisabled(value));
    }

    selectDate(date) {
        let newDateValue = moment(date).format('YYYY-MM-DD');
        this.setState({
            dateValue: newDateValue
            // timeValue: this.state.timeValue
        });
    }

    selectTime(time) {
        // debugger
        let newTimeValue = moment(time, this.state.timeMode).format(this.state.timeMode);
        this.setState({
            // dateValue: this.state.dateValue,
            timeValue: newTimeValue
        });
    }

    setCurrent() {
        let currentMoment = moment();
        this.selectDate(currentMoment);
        this.selectTime(currentMoment);

        // this.setState({
        //     dateValue: this.state.dateValue,
        //     timeValue: this.state.timeValue
        // });
    }

    selectDateTime(e) {
        e.stopPropagation();

        if (this.state.dateValue && this.state.timeValue) {
            let newValueStr = this.state.dateValue + ' ' + this.state.timeValue;
            if (this.valueStrValided(newValueStr)) {
                let newValue = moment(newValueStr).format(this.dateTimeFormat);

                this.updateValue(newValue);
                this.hideCalendar();
            }
        }

        // let newValue = moment(date).format('YYYY-MM-DD');
        // // debugger
        // this.updateValue(newValue);
        // this.hideCalendar();
    }

    checkDateIsDisabled (date) {
        // moment(currentViewDate)
        if (this.state.max && GetDayCountBetween(date, this.state.max) < 0) {
            return true;
        }
        if (this.state.min && GetDayCountBetween(date, this.state.min) > 0) {
            return true;
        }
        return false;
    }

    getTimeDisabledRange () {
        let min = null, max = null;
        if (this.state.dateValue) {
            let dateValue = moment(this.state.dateValue).format(DefaultDateFormat);
            let dateMax = this.state.max && moment(this.state.max).format(DefaultDateFormat);
            let dateMin = this.state.min && moment(this.state.min).format(DefaultDateFormat);
            // console.log(dateValue, dateMax, dateMin);

            if (dateMax) {
                let betweenDays = GetDayCountBetween(dateValue, dateMax);
                console.log(betweenDays);
                if (GetDayCountBetween(dateValue, dateMax) < 0) {
                    max = '00:00:00';
                } else if (GetDayCountBetween(dateValue, dateMax) === 0) {
                    max = this.state.maxTime;
                }
            }
            if (dateMin) {
                if (GetDayCountBetween(dateValue, dateMin) > 0) {
                    min = '24:00:00';
                } else if (GetDayCountBetween(dateValue, dateMin) === 0) {
                    min = this.state.minTime;
                }
            }
        }

        return { min, max };
    }

    render() {
        let { min: minTime, max: maxTime } = this.getTimeDisabledRange();
        // console.log('min: ', minTime);
        // console.log('max: ', maxTime);

        return (
            <div className="xhm-date-picker xhm-datetime-picker" onClick={this.inputClick}>
                <DropDown visible={this.state.calendarVisible} trigger={[]}>
                    <div
                        className={
                            'xhm-form-input-wrap' +
                            (this.state.valueVailded ? '' : ' invalid') +
                            (this.state.focus || this.state.calendarVisible ? ' focus' : '')
                        }
                    >
                        <input
                            type="text"
                            placeholder={this.state.placeholder}
                            value={this.state.value || ''}
                            onChange={this.valueChange}
                            onFocus={this.inputFocus}
                            onBlur={this.inputBlur}
                         />
                        <span className="iconfont cuicon-calendar date-icon" />
                        {this.props.require && this.state.valueEmpty && (
                            <div className="xhm-invalid-msg">Should Not Be Empty !!</div>
                        )}
                    </div>
                    <div
                        className={
                            'xhm-date-picker-drop-panel' +
                            (this.state.calendarVisible ? ' visible' : '')
                        }
                    >
                        <div className={'xhm-datetime-picker-drops-container ' + 'time-column-count-' + this.state.timeColumnCount}>
                            <Calendar value={this.state.dateValue} onChange={this.selectDate} max={this.state.maxDate} min={this.state.minDate} />
                            <Timer value={this.state.timeValue} mode={this.state.timeMode} onChange={this.selectTime} max={maxTime} min={minTime} />
                        </div>
                        <div className="xhm-datetime-picker-drops-footer">
                            { this.props.nowBtn !== false && <span className="xhm-datetime-now-btn" onClick={e => this.setCurrent(e)}>
                                <Tw>NOW</Tw>
                            </span> }
                            <span
                                className={classes({
                                    'xhm-datetime-submit-btn': true,
                                    disabled: !(this.state.dateValue && this.state.timeValue) || (this.checkDateIsDisabled(this.state.dateValue + ' ' + this.state.timeValue))
                                })}
                                onClick={e => this.selectDateTime(e)}
                            >
                                <Tw>CONFIRM</Tw>
                            </span>
                        </div>
                    </div>
                </DropDown>
            </div>
        );
    }
}

DateTimePicker.propTypes = {
    ...datePickerPropTypes,
    timeMode: PropTypes.string,
    max: PropTypes.string,
    min: PropTypes.string,
    nowBtn: PropTypes.bool
};

export default DateTimePicker;
