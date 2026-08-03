import React, { Component } from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';

import RangeCalendar from './index.range';

import Utils from './../../utils';
const classes = Utils.classes;
const DefaultCalendarCount = 2;

const propTypes = {
    count: PropTypes.number,
    value: PropTypes.arrayOf(PropTypes.string),
    onChange: PropTypes.func
};

class CalendarGroup extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        // this.state.calendarVisible = !!this.props.calendarVisible;
        this.state.count = this.props.count;
        this.state.calendarDataArr = this.generateCalendarDataArr();

        this.state.value = this.props.value || [];
    }

  UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            let newState = null;

            if (newProps.count !== this.state.count) {
                newState = newState || {};
                newState.count = newProps.count;
                newState.calendarDataArr = this.generateCalendarDataArr(newProps.count);
                // this.setState({
                //     count: newProps.count
                //     calendarDataArr: this.generateCalendarDataArr(newProps.count)
                // });
            }
            if (newProps.value !== this.props.value) {
                newState = newState || {};
                newState.value = newProps.value;
                // this.setState({ value: newProps.value });
            }
            newState && this.setState(newState);
        }
    }

    generateCalendarDataArr(newCount) {
        let count = newCount;
        if (!count) {
            count =
                this.state.count !== null && this.state.count !== undefined
                    ? this.state.count
                    : DefaultCalendarCount; // TODO: Got From Props
        }

        let dataArr = [];
        for (let i = 0; i < count; i++) {
            let viewDate = moment().add(i, 'months').format('YYYY-MM-DD');

            dataArr.push({
                key: viewDate,
                index: i,
                first: i === 0,
                last: i === count - 1,
                value: null,
                viewDate: viewDate,
                onNavChange: (function (index, self) {
                    return function (viewDate) {
                        this.changeCalendarViewDate(viewDate, index);
                    }.bind(self);
                })(i, this),
                onSelectChange: (function (index, self) {
                    return function (value) {
                        this.selectRangeDate(value, index);
                    }.bind(self);
                })(i, this),
                onHoverChange: (function (index, self) {
                    return function (value) {
                        this.changeHoverRange(value, index);
                    }.bind(self);
                })(i, this)
            });
        }

        return dataArr;
    }

    changeCalendarViewDate(viewDate, calendarIndex) {
        let calendarDataArr = this.state.calendarDataArr;
        for (let i = 0; i < this.state.calendarDataArr.length; i++) {
            calendarDataArr[i].viewDate = moment(viewDate)
                .add(i - calendarIndex, 'months')
                .format('YYYY-MM-DD');
        }
        // console.log(this.state);
        this.setState({ calendarDataArr: calendarDataArr });
    }

    selectRangeDate(selectedDateRange) {
        let value = selectedDateRange;

        this.setState({ value: value }, () => {
            this.triggerOnChange();
        });
    }

    changeHoverRange(value) {
        this.setState({ hoverSelectedStartDate: value[0], hoverSelectedEndDate: value[1] });
    }

    render() {
        return (
            <div className="xhm-date-range">
                <div className="xhm-calendars-container">
                    {this.state.calendarDataArr.map(data => (
                        <div
                            key={data.key}
                            className={classes({
                                'calendar-item-wrap': true,
                                first: data.first,
                                last: data.last
                            })}
                        >
                            <RangeCalendar
                                first={data.first}
                                last={data.last}
                                weekRowCount={6}
                                value={this.state.value}
                                hoverSelectedStartDate={this.state.hoverSelectedStartDate}
                                hoverSelectedEndDate={this.state.hoverSelectedEndDate}
                                viewDate={data.viewDate}
                                onNav={data.onNavChange}
                                onChange={data.onSelectChange}
                                onHoverChange={data.onHoverChange}
                                style={{ width: '244px' }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    triggerOnChange() {
        this.props.onChange &&
            typeof this.props.onChange === 'function' &&
            this.props.onChange(this.state.value);
    }
}

CalendarGroup.propTypes = propTypes;

export default CalendarGroup;
