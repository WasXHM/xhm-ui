import React, { Component } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';

import { classes, translate, bindTranslateLangChange, unBindTranslateLangChange, notNU } from './../../utils';

import Calendar from './../calendar';

import DropDown from './../dropdown/index_v2';
import Tooltip from './../tooltip';

export const propTypes = {
    value: PropTypes.string,
    placeholder: PropTypes.string,
    focus: PropTypes.bool,
    disabled: PropTypes.bool,
    calendarVisible: PropTypes.bool,
    onChange: PropTypes.func,
    style: PropTypes.object,

    name: PropTypes.string,
    require: PropTypes.bool,
    __parentInjectChange__: PropTypes.func
};

/**
    <DatePicker value={someDefaultValue}></DatePicker>
    // *******************
    // Props:
    // value: '2020-03-11',
    // onChange: function (selectedDate) {} // 选中变化事件
    // name: Form表单标识字段name
    // *******************
*/
class DatePicker extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.style = props.style;
        this.state.value = props.value || '';
        this.state.valueVailded = true;
        this.state.focus = !!props.focus;
        this.state.calendarVisible = !!props.calendarVisible;
        this.state.placeholder = this.props.placeholder || translate('SELECT_DATE');
        this.state.disabled = !!this.props.disabled;

        this.valueChange = this.valueChange.bind(this);
        this.inputFocus = this.inputFocus.bind(this);
        this.inputBlur = this.inputBlur.bind(this);
        this.inputClick = this.inputClick.bind(this);
        this.hideCalendar = this.hideCalendar.bind(this);

        this.selectDate = this.selectDate.bind(this);



        this.hasChanged = false;
    }

    valueChange(e) {
        let newValue = e.target.value;

        this.hasChanged = true;

        this.updateValue(newValue);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
      if (newProps) {
            if (
                // (newProps.value || this.state.value) &&
                newProps.value !== this.state.value
            ) {
                // this.updateValue()
                let newValue = newProps.value;
                this.setState({ value: newValue, valueVailded: this.valueStrValided(newValue) });
            }
            if (newProps.calendarVisible !== undefined && newProps.calendarVisible !== null && (newProps.calendarVisible !== this.state.calendarVisible)) {
                this.setState({ calendarVisible: newProps.calendarVisible });
            }
            if (notNU(newProps.disabled) && typeof newProps.disabled === 'boolean' && newProps.disabled !== this.state.disabled) {
                this.setState({ disabled: !!newProps.disabled });
            }
        }
    }

    updateValue(newValue) {
        newValue = this.valueStrFormater(newValue);
        let valueVailded = this.valueStrValided(newValue);

        // this.state.value = newValue;
        // this.state.valueVailded = valueVailded;

        return new Promise(resolve => {
            this.setState(
                {
                    value: newValue,
                    valueVailded: valueVailded,
                    valueEmpty: !newValue
                },
                () => {
                    if (this.state.valueVailded) {
                        this.triggerOnChange();
                    }
                    return resolve();
                }
            );
        });
    }

    //
    /**
        ( 是否要做到这种程度， 未可知； 可能只需要给一个合法不合法标识就可以了 )
        Valid Format:
        2020
        2020-
        2020-0
        2020-01
        2020-12
        2020-12-
        2020-12-2
        2020-12-23
    */
    valueStrFormater(value) {
        return value;
    }

    valueStrValided(value) {
        if (value || this.hasChanged) {
            return moment(value, 'YYYY-MM-DD', true).isValid();
        }
        return true;
    }

    inputFocus() {
        // this.state.focus = true;
        // this.setState({ focus: this.state.focus });
        this.setState({ focus: true });
    }
    inputBlur() {
        // this.state.focus = false;
        // this.setState({ focus: this.state.focus });
        this.setState({ focus: false });
    }
    inputClick(e) {
        e.stopPropagation();

        if (this.state.calendarVisible) {
            return;
        }
        // this.state.calendarVisible = true;
        this.setState({ calendarVisible: true }, () => {
            // window.removeEventListener('click', this.hideCalendar);
            // window.addEventListener('click', this.hideCalendar);
        });
    }

    hideCalendar() {
        // this.state.calendarVisible = false;
        // debugger
        this.setState({ calendarVisible: false }, () => {
            window.removeEventListener('click', this.hideCalendar);
        });
    }

    selectDate(date) {
        // debugger
        let newValue = moment(date).format('YYYY-MM-DD');
        // debugger
        this.updateValue(newValue).then(() => {
            this.hideCalendar();
        });
    }

    render() {
        return (
            <div className={classes({ "xhm-date-picker": true, "disabled": this.props.disabled })} style={this.state.style}>
                <DropDown visible={this.state.calendarVisible} disabled={this.props.disabled} trigger={['click']} onVisibleChange={visible => this.setState({ calendarVisible: !!visible })}>
                    <div
                        className={
                            'xhm-form-input-wrap' +
                            (this.state.valueVailded ? '' : ' invalid') +
                            (this.state.focus || this.state.calendarVisible ? ' focus' : '')
                        }
                    >
                        <input
                            type="text" className="xhm-date-picker-input"
                            placeholder={this.state.placeholder}
                            value={this.state.value || ''}
                            onChange={this.valueChange}
                            onFocus={this.inputFocus}
                            onBlur={this.inputBlur}
                            disabled={this.props.disabled}
                        ></input>
                        <Tooltip mode="auto"><div>{this.state.value}</div></Tooltip>
                        <span className="iconfont cuicon-calendar date-icon"></span>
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
                        <Calendar
                            value={this.state.value}
                            onChange={this.selectDate}
                            withTodayBtn
                        />
                    </div>
                </DropDown>
            </div>
        );
    }

    componentDidMount() {
        this.changeLanguageCallback = (function () {
            let placeholder = this.props.placeholder || translate('SELECT_DATE');
            if (placeholder !== this.state.placeholder) {
                this.setState({ placeholder: placeholder });
            }
        }).bind(this);

        bindTranslateLangChange(this.changeLanguageCallback);
    }
    componentWillUnmount() {
        unBindTranslateLangChange(this.changeLanguageCallback);
    }

    triggerOnChange() {
        // console.log(" Calendar Send -> ", this.state.selectedDate)
        this.props.onChange &&
            typeof this.props.onChange === 'function' &&
            this.props.onChange(this.state.value);
        this.props.__parentInjectChange__ &&
            typeof this.props.__parentInjectChange__ === 'function' &&
            this.props.__parentInjectChange__(this.state.value);
    }
}

DatePicker.propTypes = propTypes;

export default DatePicker;
