import React, { Component } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';

import Service from './service';
import { IsToday, NotCurrentMonth, ArrToMatrix, DateStrComplete, GetDayCountBetween } from './utils';

import Tw from './../translate';

export const propTypes = {
    value: PropTypes.string,
    selectMode: PropTypes.string,
    viewDate: PropTypes.string,
    withTodayBtn: PropTypes.bool,
    onChange: PropTypes.func,
    onChangeMode: PropTypes.func,
    onNav: PropTypes.func,
    weekRowCounts: PropTypes.number,
    style: PropTypes.object
};

// const cDExportService = new Service();

// *******************
// Props:
// value: '2020-03-11',
// selectMode: 'day', // 'day': 天选择视图, 'month': 月选择视图, 'year': 年选择视图
// onChange: function (selectedDate) {} // 选中变化事件
// withTodayBtn: false // 底部是否需要跳转“今天”按钮
// *******************

// *******************
// Other Props:
// weekRowCounts: 6, // 固定行数设置
// *******************
class Calendar extends Component {
    constructor(props) {
        super(props);

        this.cDExportService = new Service();

        this.state = {};
        this.state.selectedDate = props.value ? moment(props.value).format('YYYY-MM-DD') : null;
        this.state.selectMode = props.selectMode || 'day'; // 'day': 天选择视图, 'month': 月选择视图, 'year': 年选择视图
        this.state.viewDate = this.state.selectedDate || this.props.viewDate || null;
        this.state.withTodayBtn = !!props.withTodayBtn;

        this.state = Object.assign(this.state, this.updateStateInfo());

        this.nextMonth = this.nextMonth.bind(this);
        this.prevMonth = this.prevMonth.bind(this);
        this.nextYear = this.nextYear.bind(this);
        this.prevYear = this.prevYear.bind(this);
        this.next12Year = this.next12Year.bind(this);
        this.prev12Year = this.prev12Year.bind(this);
        this.triggerOnChange = this.triggerOnChange.bind(this);

        this.state.max = this.props.max;
        this.state.min = this.props.min;
    }

    dateValueAvailable(date) {
        if (!date) {
            return true;
        }
        return DateStrComplete(date);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            let newState = {};

            let selectedDate = newProps.value || null;

            if (this.dateValueAvailable(selectedDate)) {
                if (selectedDate !== this.state.selectedDate) {
                    newState.selectedDate = selectedDate;
                    newState.viewDate = selectedDate;
                }
                console.log('-- newState --');
                console.log(newState);
            }

            let selectMode = newProps.selectMode;
            if (selectMode && selectMode !== this.state.selectMode) {
                newState.selectMode = selectMode;
                // this.changeMode(selectMode);
            }

            if (newProps.viewDate && this.state.viewDate !== newProps.viewDate) {
                newState.viewDate = newProps.viewDate;
            }

            this.updateState(newState);
        }
    }

    updateStateInfo(newState = {}) {
        let currentViewDate = newState.viewDate || this.state.viewDate;
        currentViewDate = (currentViewDate ? moment(currentViewDate) : moment()).format(
            'YYYY-MM-DD'
        );
        let viewDate = currentViewDate; // 当前视图日期
        let currentDateNumMap = this.cDExportService.getCurrentDateNum(viewDate); // 目标日期 数字标识 { y: 2020, m: 1, w: 5, d: 17 }

        Object.assign(newState, {
            viewDate: viewDate,
            currentDateNumMap: currentDateNumMap
        });

        // console.log(newState.selectMode);
        let selectMode = newState.selectMode || this.state.selectMode;
        if (selectMode === 'year') {
            newState.yearRangeArr = this.getYearModeRangeArr(currentViewDate);
        }

        return newState;
    }

    updateState(newState, callbackFunc) {
        newState = Object.assign({}, this.state, this.updateStateInfo(newState));

        this.setState(newState, callbackFunc);
    }

    nextMonth() {
        this.navView(1, 'months');
    }
    prevMonth() {
        this.navView(-1, 'months');
    }

    nextYear() {
        this.navView(1, 'years');
    }
    prevYear() {
        this.navView(-1, 'years');
    }

    next12Year() {
        this.navView(12, 'years');
    }
    prev12Year() {
        this.navView(-12, 'years');
    }

    navView(num, stepMode) {
        let currentViewDate = this.state.viewDate;
        let targetViewDate = moment(currentViewDate).add(num, stepMode);

        // this.state.viewDate = targetViewDate.format('YYYY-MM-DD');
        this.updateState({ viewDate: targetViewDate.format('YYYY-MM-DD') }, this.triggerOnNav);
    }

    selectDate(date) {
        if (this.checkDateIsDisabled(date)) { return; }
        // debugger;
        let selectedDate = moment(date).format('YYYY-MM-DD');
        let viewDate = selectedDate;
        console.log(' Calendar Select -> ', selectedDate);
        // this.setState({ selectedDate: selectedDate, viewDate: viewDate }, () => {
        //     return this.updateState(this.triggerOnChange);
        // });

        return this.updateState(
            { selectedDate: selectedDate, viewDate: viewDate },
            this.triggerOnChange
        );

        // this.updateState();
    }

    changeMode(mode) {
        // this.state.selectMode = mode;

        this.updateState({ selectMode: mode }, this.triggerOnChangeMode);
    }

    generateHeader() {
        let currentMoment = moment(this.state.viewDate);
        let selectMode = this.state.selectMode;
        if (selectMode === 'day') {
            return (
                <div className="cc-calendar-header">
                    <span
                        className="prev-btn icon-arrow iconfont cuicon-double-arrow-left"
                        onClick={this.prevYear}
                    ></span>
                    <span
                        className="prev-btn left-arrow icon-arrow iconfont cuicon-arrow-left"
                        onClick={this.prevMonth}
                    ></span>

                    <span
                        className="cc-calendar-header-year-label"
                        onClick={() => this.changeMode('year')}
                    >
                        {currentMoment.format('YYYY')}
                    </span>
                    <span
                        className="cc-calendar-header-month-label"
                        onClick={() => this.changeMode('month')}
                    >
                        {currentMoment.format('MM')}
                    </span>

                    <span
                        className="next-btn icon-arrow iconfont cuicon-arrow-right1"
                        onClick={this.nextMonth}
                    ></span>
                    <span
                        className="next-btn icon-arrow iconfont cuicon-double-arrow-right"
                        onClick={this.nextYear}
                    ></span>
                </div>
            );
        }
        if (selectMode === 'month') {
            return (
                <div className="cc-calendar-header">
                    <span
                        className="icon-arrow iconfont cuicon-double-arrow-left"
                        onClick={this.prevYear}
                    ></span>

                    <span
                        className="cc-calendar-header-year-label"
                        onClick={() => this.changeMode('year')}
                    >
                        {currentMoment.format('YYYY')}
                    </span>

                    <span
                        className="icon-arrow iconfont cuicon-double-arrow-right"
                        onClick={this.nextYear}
                    ></span>
                </div>
            );
        }
        if (selectMode === 'year') {
            let yearRangeArr = this.state.yearRangeArr || [];
            return (
                <div className="cc-calendar-header">
                    <span
                        className="icon-arrow iconfont cuicon-double-arrow-left"
                        onClick={this.prev12Year}
                    ></span>

                    <span className="cc-calendar-header-year-label">
                        {yearRangeArr[0]} ~ {yearRangeArr[11]}
                    </span>

                    <span
                        className="icon-arrow iconfont cuicon-double-arrow-right"
                        onClick={this.next12Year}
                    ></span>
                </div>
            );
        }
    }

    generateWeeklyHeader() {
        return (
            <div className="cc-calendar-date-week-row">
                {this.cDExportService.weekDayTinyLabelArr.map(label => (
                    <span key={label} className="cc-calendar-date-day-piece week-label">
                        <Tw>{label}</Tw>
                    </span>
                ))}
            </div>
        );
    }

    checkDateIsSelected(date) {
        return date === this.state.selectedDate;
    }

    checkDateIsDisabled (date) {
        // moment(currentViewDate)
        if (this.props.max && GetDayCountBetween(date, this.props.max) < 0) {
            return true;
        }
        if (this.props.min && GetDayCountBetween(date, this.props.min) > 0) {
            return true;
        }
        return false;
    }

    generateDayPiece(date) {
        return (
            <span
                key={date}
                className={
                    'cc-calendar-date-day-piece' +
                    (this.checkDateIsSelected(date) ? ' selected' : '') +
                    (IsToday(date) ? ' is-today' : '') +
                    (NotCurrentMonth(date, this.state.viewDate) ? ' not-current' : ' current') +
                    (this.checkDateIsDisabled(date) ? ' disabled' : '')
                }
                onClick={() => this.selectDate(date)}
            >
                <span className="date-number-wrap">
                    <span className="date-number">{moment(date).format('DD')}</span>
                </span>
            </span>
        );
    }

    generateWeeklyRows() {
        let dateNumMap = this.state.currentDateNumMap || {};
        let yearNum = dateNumMap.y,
            monthNum = dateNumMap.m;

        let weeklyDaysRows = this.cDExportService.getMonthlyBlockWeekDaysRows(
            monthNum,
            yearNum,
            this.props.weekRowCounts
        );
        return weeklyDaysRows.map((datesRow, idx) => (
            <div className="cc-calendar-date-week-row" key={idx}>
                {datesRow.map(date => this.generateDayPiece(date, datesRow))}
            </div>
        ));
    }

    selectMonth(monthIdx) {
        let currentViewDate = this.state.viewDate;
        // this.state.viewDate = ;

        // this.state.selectMode = 'day';
        this.updateState({
            selectMode: 'day',
            viewDate: moment(currentViewDate).month(monthIdx).format('YYYY-MM-DD')
        }, this.triggerOnChangeMode);
    }

    generateMonthPiecesMatrix() {
        // let dateNumMap = this.state.currentDateNumMap || {};

        let monthSimpleLabelArr = this.cDExportService.monthSimpleLabelArr.map((label, idx) => ({
            monthIdx: idx,
            monthLabel: label
        }));
        let monthLabelMatrix = ArrToMatrix([].concat(monthSimpleLabelArr), 4);

        let currentViewDate = this.state.viewDate;
        let selectedDate = this.state.selectedDate;
        let currentInSelectedYear = moment(currentViewDate).year() === moment(selectedDate).year();

        return monthLabelMatrix.map((row, idx) => (
            <div className="cc-calendar-date-month-row" key={idx}>
                {row.map((monthPiece, idx) => (
                    <span
                        key={idx}
                        className={
                            'cc-calendar-date-month-piece' +
                            (currentInSelectedYear &&
                            moment(selectedDate).month() === monthPiece.monthIdx
                                ? ' selected'
                                : '')
                        }
                        onClick={() => this.selectMonth(monthPiece.monthIdx)}
                    >
                        <span className="month-label-wrap">
                            <span className="month-label"><Tw>{monthPiece.monthLabel}</Tw></span>
                        </span>
                    </span>
                ))}
            </div>
        ));
    }

    selectYear(year) {
        let currentViewDate = this.state.viewDate;
        // this.state.viewDate = moment(currentViewDate).year(year).format('YYYY-MM-DD');

        // this.state.selectMode = 'month';
        this.updateState({
            selectMode: 'month',
            viewDate: moment(currentViewDate).year(year).format('YYYY-MM-DD')
        }, this.triggerOnChangeMode);
    }

    getYearModeRangeArr(currentViewDate) {
        currentViewDate = currentViewDate || this.state.viewDate;
        let flagYearNum = moment(currentViewDate).year();

        let blockStartYearNum = flagYearNum - 6;
        let yearArr = [];
        for (let i = 0; i < 12; i++) {
            yearArr.push(blockStartYearNum + i);
        }
        console.log("yearArr");
        console.log(yearArr);
        return yearArr;
    }

    generateYearPiecesMatrix() {
        let selectedDate = this.state.selectedDate;
        // let currentViewDate = this.state.viewDate;
        // let flagYearNum = moment(currentViewDate).year();

        let yearArr = this.state.yearRangeArr || [];
        let yearMatrix = ArrToMatrix(yearArr, 4);

        return yearMatrix.map((row, idx) => (
            <div className="cc-calendar-date-month-row" key={idx}>
                {row.map((year, idx) => (
                    <span
                        key={idx}
                        className={
                            'cc-calendar-date-month-piece' +
                            (moment(selectedDate).year() === year ? ' selected' : '')
                        }
                        onClick={() => this.selectYear(year)}
                    >
                        <span className="month-label-wrap">
                            <span className="month-label">{year}</span>
                        </span>
                    </span>
                ))}
            </div>
        ));
    }

    generateFooter() {
        return this.state.withTodayBtn ? (
            <div className="cc-calendar-footer">
                <span
                    className="cc-calendar-today-btn"
                    onClick={() => this.selectDate(moment().format('YYYY-MM-DD'))}
                >
                    <Tw>TODAY</Tw>
                </span>
            </div>
        ) : null;
    }

    render() {
        return (
            <div className="cc-calendar" style={this.props.style}>
                {this.generateHeader()}
                {this.state.selectMode === 'day' && (
                    <div className="cc-calendar-day-container">
                        {this.generateWeeklyHeader()}
                        {this.generateWeeklyRows()}
                    </div>
                )}
                {this.state.selectMode === 'month' && (
                    <div className="cc-calendar-month-container">
                        {this.generateMonthPiecesMatrix()}
                    </div>
                )}
                {this.state.selectMode === 'year' && (
                    <div className="cc-calendar-year-container">
                        {this.generateYearPiecesMatrix()}
                    </div>
                )}
                {this.generateFooter()}
            </div>
        );
    }

    triggerOnChange() {
        console.log(' Calendar Send -> ', this.state.selectedDate);

        this.triggerOnNav();

        this.props.onChange &&
            typeof this.props.onChange === 'function' &&
            this.props.onChange(this.state.selectedDate);
    }

    triggerOnChangeMode () {
        this.props.onChangeMode &&
            typeof this.props.onChangeMode === 'function' &&
            this.props.onChangeMode(this.state.selectMode);
    }

    triggerOnNav() {
        this.props.onNav &&
            typeof this.props.onNav === 'function' &&
            this.props.onNav(this.state.viewDate);
    }
}

Calendar.propTypes = propTypes;

export default Calendar;
