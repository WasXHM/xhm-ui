import React from 'react';
import moment from 'moment';
import PropTypes from 'prop-types';
import DatePicker, { propTypes as corePropTypes } from './../date-picker';

import CalendarGroup from './../calendar/index.group';
import Button from './../button';
import DropDown from './../dropdown/index_v2';
import Tooltip from './../tooltip';

import {notNU} from './../../utils';
import { classes, translate, bindTranslateLangChange, unBindTranslateLangChange } from './../../utils';

const propTypes = Object.assign({}, corePropTypes, {
    value: PropTypes.arrayOf(PropTypes.string),
});

class DateRangePicker extends DatePicker {
    constructor(props) {
        super(props);

        let value = props.value;
        value && !Array.isArray(value) && (value = [value]);
        this.state.style = props.style;
        this.state.value = value || [];
        this.state.startDate = this.state.value && this.state.value[0] ? this.state.value[0] : null;
        this.state.endDate = this.state.value && this.state.value[1] ? this.state.value[1] : null;
        this.state.startDateStr = this.state.startDate || '';
        this.state.endDateStr = this.state.endDate || '';
        this.state.startValueVailded = this.valueStrValided(this.state.startDateStr);
        this.state.endValueVailded = this.valueStrValided(this.state.endDateStr);

        this.state.showToolTip = false;
        this.state.startDateRef = React.createRef();

        this.state.startPlaceholder = this.props.startPlaceholder || translate('START_DATE');
        this.state.endPlaceholder = this.props.endPlaceholder || translate('END_DATE');

        this.startDateChange = this.startDateChange.bind(this);
        this.endDateChange = this.endDateChange.bind(this);
        this.select7Days = this.select7Days.bind(this);
        this.select30Days = this.select30Days.bind(this);
        this.submit = this.submit.bind(this);
        this.clear = this.clear.bind(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            let newState = {};
            let value = newProps.value;
            value && !Array.isArray(value) && (value = [value]);
            let startDateStr = value && value[0] ? value[0] : null;
            let endDateStr = value && value[1] ? value[1] : null;
            if (startDateStr !== this.state.startDateStr || endDateStr !== this.state.endDateStr) {
                newState.startDateStr = startDateStr || '';
                newState.startValueVailded = this.valueStrValided(startDateStr);
                newState.startDate = newState.startValueVailded ? startDateStr : null;
                newState.endDateStr = endDateStr || '';
                newState.endValueVailded = this.valueStrValided(endDateStr);
                newState.endDate = newState.endValueVailded ? endDateStr : null;

                this.setState(newState);
            }

            const { scrollWidth = 0, offsetWidth = 0 } = this.state.startDateRef.current || {};
            this.setState({
                showToolTip: scrollWidth > offsetWidth
            });

            if (notNU(newProps.disabled) && typeof newProps.disabled === 'boolean' && newProps.disabled !== this.state.disabled) {
                this.setState({ disabled: !!newProps.disabled });
            }

            // if (newProps.calendarVisible !== undefined && newProps.calendarVisible !== null && (newProps.calendarVisible !== this.state.calendarVisible)) {
            //     this.setState({ calendarVisible: newProps.calendarVisible });
            // }
        }
    }

    componentDidMount() {
        DatePicker.prototype.componentDidMount.call(this);
        const { scrollWidth = 0, offsetWidth = 0 } = this.state.startDateRef.current || {};
        this.setState({
            showToolTip: scrollWidth > offsetWidth
        });
        this.changeLanguageCallback = (function () {
            let newState = null;
            let startPlaceholder = this.props.startPlaceholder || translate('START_DATE');
            if (startPlaceholder !== this.state.startPlaceholder) {
                // this.setState({ startPlaceholder: startPlaceholder });
                newState = newState || {};
                newState.startPlaceholder = startPlaceholder;
            }
            let endPlaceholder = this.props.endPlaceholder || translate('END_DATE');
            if (endPlaceholder !== this.state.endPlaceholder) {
                // this.setState({ endPlaceholder: endPlaceholder });
                newState = newState || {};
                newState.endPlaceholder = endPlaceholder;
            }
            newState && this.setState(newState);
        }).bind(this);

        bindTranslateLangChange(this.changeLanguageCallback);
    }
    componentWillUnmount() {
        DatePicker.prototype.componentWillUnmount.call(this);

        unBindTranslateLangChange(this.changeLanguageCallback);
    }

    valueStrValided(value) {
        return moment(value, 'YYYY-MM-DD', true).isValid();
    }

    startDateChange(e) {
        let newValue = e.target.value;
        newValue = this.valueStrFormater(newValue);
        let startValueVailded = this.valueStrValided(newValue);

        let newState = { startDateStr: newValue, startValueVailded: startValueVailded };
        startValueVailded && (newState.startDate = newValue);

        this.setState(newState, () => {
            // if (this.state.startValueVailded && this.state.endValueVailded) {
            // }
        });
    }

    endDateChange(e) {
        let newValue = e.target.value;
        newValue = this.valueStrFormater(newValue);
        let endValueVailded = this.valueStrValided(newValue);

        let newState = { endDateStr: newValue, endValueVailded: endValueVailded };
        endValueVailded && (newState.endDate = newValue);

        this.setState(newState, () => {
            // if (this.state.startValueVailded && this.state.endValueVailded) {
            // }
        });
    }

    selectDate(value) {
        let startDate = value[0] || '',
            endDate = value[1] || '';
        let newState = {
            startDate: startDate,
            startDateStr: startDate,
            startValueVailded: this.valueStrValided(startDate),
            endDate: endDate,
            endDateStr: endDate,
            endValueVailded: this.valueStrValided(endDate)
            // value: value
        };

        return new Promise(resolve => {
            this.setState(newState, () => {
                return resolve(this.state);
            });
        });
    }

    select7Days() {
        this.selectRecentDays(7);
    }
    select30Days() {
        this.selectRecentDays(30);
    }
    selectRecentDays(count) {
        let endDate = moment().format('YYYY-MM-DD');
        let startDate = moment().subtract(count, 'days').format('YYYY-MM-DD');

        this.selectDate([startDate, endDate]);
    }

    clear() {
        this.selectDate([]).then(() => {
            this.setState({ value: [] }, () => {
                this.triggerOnChange();
                this.hideCalendar();
            });
        });
    }

    submit() {
        let value = [this.state.startDate, this.state.endDate];

        this.setState({ value: value }, () => {
            this.triggerOnChange();
            if (this.state.startDate && this.state.endDate) {
                this.hideCalendar();
            }
        });
    }


    render() {
        return (
            <div className={classes({ "xhm-date-picker": true, "xhm-daterange-picker": true, "disabled": this.state.disabled })} onClick={this.inputClick} style={this.state.style}>
                <DropDown visible={this.state.calendarVisible} trigger={[]} disabled={this.state.disabled}>
                    <div>
                        <div
                            className={
                                'xhm-form-input-wrap' +
                                (this.state.valueVailded ? '' : ' invalid') +
                                (this.state.focus || this.state.calendarVisible ? ' focus' : '')
                            }
                        >
                            <input
                                type="text" ref={this.state.startDateRef}
                                placeholder={this.state.startPlaceholder}
                                disabled={this.state.disabled}
                                value={this.state.startDateStr || ''}
                                onChange={this.startDateChange}
                                onFocus={this.inputFocus}
                                onBlur={this.inputBlur}
                            />
                            <span className="split-flag">~</span>
                            <input
                                type="text"
                                placeholder={this.state.endPlaceholder}
                                disabled={this.state.disabled}
                                value={this.state.endDateStr || ''}
                                onChange={this.endDateChange}
                                onFocus={this.inputFocus}
                                onBlur={this.inputBlur}
                            />
                            <span className="iconfont cuicon-calendar date-icon" />
                        </div>
                        {
                            this.state.endDateStr && this.state.showToolTip &&
                            <Tooltip><div>{this.state.startDateStr} ~ {this.state.endDateStr}</div></Tooltip>
                        }
                    </div>

                    <div
                        className={
                            'xhm-date-range-picker-drop-panel xhm-date-picker-drop-panel popup-container' +
                            (this.state.calendarVisible ? ' visible' : '')
                        }
                    >
                        <CalendarGroup
                            value={[this.state.startDate || '', this.state.endDate || '']}
                            onChange={this.selectDate}
                        />
                        <div className="xhm-daterange-picker-footer">
                            <Button type="text" size="tiny" onClick={this.select7Days}>
                                {translate('LAST_X_DAYS', { x: 7 })}
                            </Button>
                            <Button type="text" size="tiny" onClick={this.select30Days}>
                                {translate('LAST_X_DAYS', { x: 30})}
                            </Button>
                            <Button
                                type="primary"
                                size="tiny"
                                disabled={
                                    !this.state.startDate ||
                                    !this.state.endDate ||
                                    !this.state.startValueVailded ||
                                    !this.state.endValueVailded
                                }
                                style={{ float: 'right' }}
                                onClick={this.submit}
                            >
                                {translate('CONFIRM')}
                            </Button>
                            <Button size="tiny" style={{ float: 'right' }} onClick={this.clear}>
                                {translate('CLEAR')}
                            </Button>
                        </div>
                    </div>
                </DropDown>
            </div>
        );
    }
}

DateRangePicker.propTypes = propTypes;

export class DateRangePickerWithHoldPanel extends DateRangePicker {
    hideCalendar () {
        return false;
    }

    render () {
        return (
            <div className="xhm-date-picker xhm-daterange-picker xhm-daterange-picker-holdpanel" onClick={this.inputClick} style={this.state.style}>
                <div>
                    <div
                        className={
                            'xhm-form-input-wrap focus' +
                            (this.state.valueVailded ? '' : ' invalid')
                        }
                    >
                        <input
                            type="text" ref={this.state.startDateRef}
                            placeholder={this.state.startPlaceholder}
                            value={this.state.startDateStr || ''}
                            onChange={this.startDateChange}
                            onFocus={this.inputFocus}
                            onBlur={this.inputBlur}
                        />
                        <span className="split-flag">~</span>
                        <input
                            type="text"
                            placeholder={this.state.endPlaceholder}
                            value={this.state.endDateStr || ''}
                            onChange={this.endDateChange}
                            onFocus={this.inputFocus}
                            onBlur={this.inputBlur}
                        />
                        <span className="iconfont cuicon-calendar date-icon" />
                    </div>
                    {
                        this.state.endDateStr && this.state.showToolTip &&
                        <Tooltip><div>{this.state.startDateStr} ~ {this.state.endDateStr}</div></Tooltip>
                    }
                </div>
                <div
                    className={
                        'xhm-date-range-picker-drop-panel xhm-date-picker-drop-panel popup-container visible'
                    }
                >
                    <CalendarGroup
                        value={[this.state.startDate || '', this.state.endDate || '']}
                        onChange={this.selectDate}
                    />
                    <div className="xhm-daterange-picker-footer">
                        <Button type="text" size="tiny" onClick={this.select7Days}>
                            {translate('LAST_X_DAYS', { x: 7 })}
                        </Button>
                        <Button type="text" size="tiny" onClick={this.select30Days}>
                            {translate('LAST_X_DAYS', { x: 30})}
                        </Button>
                        <Button
                            type="primary"
                            size="tiny"
                            disabled={
                                !this.state.startDate ||
                                !this.state.endDate ||
                                !this.state.startValueVailded ||
                                !this.state.endValueVailded
                            }
                            style={{ float: 'right' }}
                            onClick={this.submit}
                        >
                            {translate('CONFIRM')}
                        </Button>
                        <Button size="tiny" style={{ float: 'right' }} onClick={this.clear}>
                            {translate('CLEAR')}
                        </Button>
                    </div>
                </div>
            </div>
        );
    }
}

export default DateRangePicker;
