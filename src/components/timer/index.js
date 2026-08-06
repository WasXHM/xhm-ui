import React, { Component } from 'react';
import moment from 'moment';
import PropTypes from 'prop-types';
import Utils from './../../utils';
const classes = Utils.classes;

const Hours = ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09']; // [ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23 ];
for (let j = 10; j < 24; j++) {
    Hours.push(j.toString());
}
const Minites = ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09'];
const Seconds = ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09'];
for (let i = 10; i < 60; i++) {
    Minites.push(i.toString());
    Seconds.push(i.toString());
}

const propTypes = {
    value: PropTypes.string,
    mode: PropTypes.string, // 'HH:mm:ss', 'HH:mm', 'mm:ss'
    onChange: PropTypes.func,
    max: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    min: PropTypes.oneOfType([PropTypes.string, PropTypes.object])
};

// *******************
// Props:
// value: '14:20:45',
// onChange: function (selectedTime) {} // 选中变化事件
// *******************
class Timer extends Component {
    constructor(props) {
        super(props);

        // this.state = {};
        // this.state.selectedTime = props.value || null;
        this.state = this.generateViewStateInfo(props);

        // this.updateViewStateInfo();
        this.triggerOnChange = this.triggerOnChange.bind(this);
        this.randomRootId = Math.random().toFixed(2) * 100;
    }

    generateViewStateInfo(props) {
        let selectedTime = props.value;
        let mode = props.mode || 'HH:mm:ss';
        let state = {};
        state.mode = mode;
        if (selectedTime) {
            let timeMoment = moment(selectedTime, mode);
            state.hour = timeMoment.format('HH');
            state.minite = timeMoment.format('mm');
            state.second = timeMoment.format('ss');
        }

        state.showHour = mode.indexOf('HH') > -1;
        state.showMinite = mode.indexOf('mm') > -1;
        state.showSecond = mode.indexOf('ss') > -1;

        state.columnCount = [state.showHour, state.showMinite, state.showSecond].filter(show => show).length;

        state.max = props.max && moment(props.max, mode);
        state.min = props.min && moment(props.min, mode);

        return state;
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            let newValue = newProps.value;
            if (newValue !== this.props.value || newProps.max !== this.props.max || newProps.min !== this.props.min) {
                let newState = this.generateViewStateInfo(newProps);
                this.setState(newState, () => this.scrollSelectedIntoView());
            }
        }
    }

    updateViewStateInfo() {}

    updateViewState(newState) {
        // this.updateViewStateInfo();
        this.setState(newState, this.triggerOnChange);
    }

    selectHour(hour, e) {
        e.stopPropagation();
        // this.state.hour = hour;
        if (this.checkHourDisabled(hour)) { return; }
        this.updateViewState({ hour });
    }

    selectMinite(minite, e) {
        e.stopPropagation();
        // this.state.minite = minite;
        if (this.checkMiniteDisabled(minite)) { return; }
        this.updateViewState({ minite });
    }

    selectSecond(second, e) {
        e.stopPropagation();
        // this.state.second = second;
        if (this.checkSecondDisabled(second)) { return; }
        this.updateViewState({ second });
    }

    checkHourDisabled (num) {
        if (this.state.min) {
            let minHour = this.state.min.format('HH');
            if (parseInt(minHour) > parseInt(num)) {
                return true;
            }
        }
        if (this.state.max) {
            let maxHour = this.state.max.format('HH');
            if (parseInt(maxHour) < parseInt(num)) {
                return true;
            }
        }
        return false;
    }

    checkMiniteDisabled (num) {
        if (this.checkHourDisabled(this.state.hour)) {
            return true;
        }
        if (this.state.min) {
            let minHour = this.state.min.format('HH');
            if (parseInt(minHour) === parseInt(this.state.hour)) {
                let minMinite = this.state.min.format('mm');
                if (parseInt(minMinite) > parseInt(num)) {
                    return true;
                }
            }
        }
        if (this.state.max) {
            let maxHour = this.state.max.format('HH');
            let maxMinite = this.state.max.format('mm');
            if (parseInt(maxHour) === parseInt(this.state.hour)) {
                if (parseInt(maxMinite) < parseInt(num)) {
                    return true;
                }
            }
        }
        return false;
    }

    checkSecondDisabled (num) {
        if (this.checkMiniteDisabled(this.state.minite)) {
            return true;
        }
        if (this.state.min) {
            let minMinite = this.state.min.format('mm');
            if (parseInt(minMinite) === parseInt(this.state.minite)) {
                let minSecond = this.state.min.format('ss');
                if (parseInt(minSecond) > parseInt(num)) {
                    return true;
                }
            }
        }
        if (this.state.max) {
            let maxMinite = this.state.max.format('mm');
            if (parseInt(maxMinite) === parseInt(this.state.minite)) {
                let maxSecond = this.state.max.format('ss');
                if (parseInt(maxSecond) < parseInt(num)) {
                    return true;
                }
            }
        }
        return false;
    }

    generateHouerScroller() {
        let selectedHour = this.state.hour;
        return this.state.showHour ? Hours.map(num => (
            <div
                key={num}
                id={
                    'J_cc_timer_hour_' +
                    this.randomRootId +
                    (num === selectedHour ? 'selected' : '')
                }
                onClick={e => this.selectHour(num, e)}
                className={'xhm-time-row' + (num === selectedHour ? ' selected' : '') + ( this.checkHourDisabled(num) ? ' disabled' : '' )}
            >
                {num}
            </div>
        )) : null;
    }

    generateMiniteScroller() {
        let selectedMinite = this.state.minite;
        return this.state.showMinite ? Minites.map(num => (
            <div
                key={num}
                id={
                    'J_cc_timer_minite_' +
                    this.randomRootId +
                    (num === selectedMinite ? 'selected' : '')
                }
                onClick={e => this.selectMinite(num, e)}
                className={'xhm-time-row' + (num === selectedMinite ? ' selected' : '') + ( this.checkMiniteDisabled(num) ? ' disabled' : '' )}
            >
                {num}
            </div>
        )) : null;
    }

    generateSecondScroller() {
        let selectedSecond = this.state.second;
        return this.state.showSecond ? Seconds.map(num => (
            <div
                key={num}
                id={
                    'J_cc_timer_second_' +
                    this.randomRootId +
                    (num === selectedSecond ? 'selected' : '')
                }
                onClick={e => this.selectSecond(num, e)}
                className={'xhm-time-row' + (num === selectedSecond ? ' selected' : '') + ( this.checkSecondDisabled(num) ? ' disabled' : '' )}
            >
                {num}
            </div>
        )) : null;
    }

    render() {
        return (
            <div className={'xhm-timer ' + 'column_count_' + this.state.columnCount}>
                { this.state.showHour && <div className="xhm-timer-column xhm-timer-column-hour">
                    {this.generateHouerScroller()}
                </div> }
                { this.state.showMinite && <div className="xhm-timer-column xhm-timer-column-minite">
                    {this.generateMiniteScroller()}
                </div> }
                { this.state.showSecond && <div className="xhm-timer-column xhm-timer-column-second">
                    {this.generateSecondScroller()}
                </div> }
            </div>
        );
    }

    componentDidMount() {
        this.scrollSelectedIntoView();
        // setTimeout(function () {
        //
        // }, 0);
    }

    scrollSelectedIntoView() {
        let selectedRowIds = [
            'J_cc_timer_hour_' + this.randomRootId + 'selected',
            'J_cc_timer_minite_' + this.randomRootId + 'selected',
            'J_cc_timer_second_' + this.randomRootId + 'selected'
        ];
        selectedRowIds.map(jId => {
            let selectRowEle = document.getElementById(jId);

            selectRowEle && selectRowEle.scrollIntoViewIfNeeded
                ? selectRowEle.scrollIntoViewIfNeeded()
                : selectRowEle && selectRowEle.scrollIntoView && selectRowEle.scrollIntoView();
        });
    }

    triggerOnChange() {
        let state = this.state;

        // return moment(value, 'HH:mm:ss').isValid();

        if (
            (state.showHour && !state.hour)
            || (state.showMinite && !state.minite)
            || (state.showSecond && !state.second)
        ) { return; }

        let valueStrArr = [];
        state.showHour && valueStrArr.push(state.hour);
        state.showMinite && valueStrArr.push(state.minite);
        state.showSecond && valueStrArr.push(state.second);

        let newValue = valueStrArr.join(':');

        if (moment(newValue, state.mode).isValid()) {
            // debugger;
            this.props.onChange &&
                typeof this.props.onChange === 'function' &&
                this.props.onChange(newValue);
        }

        // if (state.hour && state.minite && state.second) {
        //
        // }
    }
}

Timer.propTypes = propTypes;

export default Timer;
