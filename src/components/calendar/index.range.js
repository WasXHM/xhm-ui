import React from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import { IsToday, NotCurrentMonth, DateStrComplete, RegionDateBetween } from './utils';

import Calendar, { propTypes as corePropTypes } from './index';

const propTypes = Object.assign({}, corePropTypes, {
    value: PropTypes.arrayOf(PropTypes.string)
});

class RangeCalendar extends Calendar {
    constructor(props) {
        super(props);
        this.state.selectedDate = null;

        let value = this.props.value
            ? Array.isArray(this.props.value)
                ? this.props.value
                : [this.props.value]
            : [];

        let selectedDate = value && value[0];
        let selectedStartDate = value && value[0];
        let selectedEndDate = value && value[1];
        selectedDate && (this.state.selectedDate = DateStrComplete(selectedDate) && selectedDate);
        selectedStartDate &&
            (this.state.selectedStartDate =
                DateStrComplete(selectedStartDate) && selectedStartDate);
        selectedEndDate &&
            (this.state.selectedEndDate = DateStrComplete(selectedEndDate) && selectedEndDate);

        this.state.viewDate = this.props.viewDate || this.state.selectedDate || null;
        this.state.hoverSelectedStartDate = this.props.hoverSelectedStartDate || null;
        this.state.hoverSelectedEndDate = this.props.hoverSelectedEndDate || null;

        this.state = Object.assign(this.state, this.updateStateInfo());
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            this.state.hoverSelectedStartDate = newProps.hoverSelectedStartDate || null;
            this.state.hoverSelectedEndDate = newProps.hoverSelectedEndDate || null;

            let newValue = newProps.value;
            newValue = newValue ? (Array.isArray(newValue) ? newValue : [newValue]) : [];
            let startDate = newValue[0] || null;
            let endDate = newValue[1] || null;
            if (
                (!startDate || DateStrComplete(startDate)) &&
                (!endDate || DateStrComplete(endDate))
            ) {
                this.state.selectedDate = startDate;
                this.state.selectedStartDate = startDate;
                this.state.selectedEndDate = endDate;
                // this.state.viewDate = newProps.viewDate || this.state.viewDate || startDate;
                this.updateState();
            }

            // if (newProps.hoverSelectedStartDate && newProps.hoverSelectedEndDate) {

            // }

            let selectMode = newProps.selectMode;
            if (selectMode && selectMode !== this.state.selectMode) {
                this.changeMode(selectMode);
            }

            if (newProps.viewDate && this.state.viewDate !== newProps.viewDate) {
                this.state.viewDate = newProps.viewDate;
                this.updateState();
            }
        }
    }

    selectDate(date) {
        let selectedStartDate = this.state.selectedStartDate;
        let selectedEndDate = this.state.selectedEndDate;
        // debugger
        if (!selectedStartDate || (selectedStartDate && selectedEndDate)) {
            selectedStartDate = date;
            selectedEndDate = null;
        } else {
            if (moment(date).unix() < moment(selectedStartDate).unix()) {
                selectedEndDate = selectedStartDate;
                selectedStartDate = date;
            } else {
                selectedEndDate = date;
            }
        }

        this.setState(
            {
                selectedStartDate: selectedStartDate,
                selectedEndDate: selectedEndDate,
                hoverSelectedStartDate: null,
                hoverSelectedEndDate: null
            },
            () => {
                return Calendar.prototype.selectDate.call(this, date);
            }
        );

        // Calendar.prototype.selectDate.call(this, date);
    }

    checkDateIsSelected(date) {
        return [this.state.selectedStartDate, this.state.selectedEndDate].indexOf(date) > -1;
    }

    checkDateRangeCovered(date) {
        if (!this.state.selectedStartDate || !this.state.selectedEndDate) {
            return false;
        }
        return RegionDateBetween(date, this.state.selectedStartDate, this.state.selectedEndDate);
    }

    checkDateRangeHoverCovered(date) {
        // if (moment(date).format('YYYY-MM-DD') === '2022-01-13') {
        //     console.log(date);
        //     console.log('>',  this.state.hoverSelectedStartDate, this.state.hoverSelectedEndDate)
        // }

        if (this.state.hoverSelectedStartDate && this.state.hoverSelectedEndDate) {
            return (
                this.state.hoverSelectedStartDate &&
                this.state.hoverSelectedEndDate &&
                RegionDateBetween(
                    date,
                    this.state.hoverSelectedStartDate,
                    this.state.hoverSelectedEndDate
                )
            );
        }
        return false;
    }

    hoverEndDate(date) {
        if (this.state.selectedStartDate && !this.state.selectedEndDate) {
            if (moment(date).unix() >= moment(this.state.selectedStartDate).unix()) {
                this.setState(
                    {
                        hoverSelectedStartDate: this.state.selectedStartDate,
                        hoverSelectedEndDate: date
                    },
                    () => this.triggerOnHoverChange()
                );
            } else {
                this.setState(
                    {
                        hoverSelectedStartDate: date,
                        hoverSelectedEndDate: this.state.selectedStartDate
                    },
                    () => this.triggerOnHoverChange()
                );
            }

            // if (date !== this.state.hoverSelectedEndDate) {
            //     this.setState({ hoverSelectedEndDate: date });
            // }
        }
    }
    leaveHoverEndDate() {
        this.setState({ hoverSelectedStartDate: null, hoverSelectedEndDate: null }, () =>
            this.triggerOnHoverChange()
        );
    }

    generateDayPiece(date) {
        return (
            <span
                key={date}
                className={
                    'xhm-calendar-date-day-piece' +
                    (this.checkDateIsSelected(date) ? ' selected' : '') +
                    (IsToday(date) ? ' is-today' : '') +
                    (NotCurrentMonth(date, this.state.viewDate) ? ' not-current' : ' current') +
                    (this.checkDateRangeCovered(date) ? ' covered' : '') +
                    (this.checkDateRangeHoverCovered(date) ? ' hover-covered' : '') +
                    (date === this.state.selectedStartDate ? ' start' : '') +
                    (date === this.state.selectedEndDate ? ' end' : '') +
                    (date === this.state.hoverSelectedStartDate ? ' hover-start' : '') +
                    (date === this.state.hoverSelectedEndDate ? ' hover-end' : '')
                }
                onClick={() => this.selectDate(date)}
                onMouseEnter={() => this.hoverEndDate(date)}
                onMouseLeave={() => this.leaveHoverEndDate(date)}
            >
                <span className="date-number-wrap">
                    <span className="date-number">{moment(date).format('DD')}</span>
                </span>
                <span className="xhm-calendar-date-day-piece-rect"></span>
            </span>
        );
    }

    triggerOnChange() {
        // console.log(" Calendar Send -> ", this.state.selectedDate)

        this.triggerOnNav();
        this.triggerOnHoverChange();

        this.props.onChange &&
            typeof this.props.onChange === 'function' &&
            this.props.onChange([this.state.selectedStartDate, this.state.selectedEndDate]);
    }

    triggerOnHoverChange() {
        this.props.onHoverChange &&
            typeof this.props.onHoverChange === 'function' &&
            this.props.onHoverChange([
                this.state.hoverSelectedStartDate,
                this.state.hoverSelectedEndDate
            ]);
    }
}

RangeCalendar.propTypes = propTypes;

export default RangeCalendar;
