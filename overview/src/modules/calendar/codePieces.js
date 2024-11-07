const modeDemo = `
import React, { Component } from 'react';

import { Calendar, Radiobox, RadioboxGroup } from 'xhm-ui';

export default class ModeDemo extends Component {
    constructor (props) {
        super(props);

        this.state = {};
        this.state.mode = 'day';
    }

    changeMode (mode) {
        console.log(mode)
        this.state.mode = mode;
        this.setState({ mode: this.state.mode });
    }

    render () {
        return (
            <div style={{ textAlign: 'center' }}>
                <RadioboxGroup value={this.state.mode} onChange={(mode) => this.changeMode(mode)}>
                    <Radiobox value={'day'}>天</Radiobox>
                    <Radiobox value={'month'}>月</Radiobox>
                    <Radiobox value={'year'}>年</Radiobox>
                </RadioboxGroup>
                <Calendar selectMode={this.state.mode} style={{ display: 'inline-block', marginTop: '10px' }}></Calendar>
            </div>
        );
    }
}
`;

const changeDemo = `
import React, { Component } from 'react';

import { Calendar } from 'xhm-ui';

export default class ChangeDemo extends Component {
    constructor (props) {
        super(props);

        this.state = {};
        this.state.mode = 'day';
        this.state.selectedDate = '';
    }

    changeDate (date) {
        this.state.selectedDate = date;
        this.setState({ selectedDate: this.state.selectedDate });
    }

    render () {
        return (
            <div style={{ textAlign: 'center' }}>
                <Calendar
                    value={this.state.selectedDate}
                    onChange={date => this.changeDate(date)}
                    style={{ display: 'inline-block', marginTop: '10px' }}
                ></Calendar>
                <div style={{ marginTop: '10px' }}>选中日期： {this.state.selectedDate}</div>
            </div>
        );
    }
}
`;

const todayBtnDemo = `
import React, { Component } from 'react';

import { Calendar } from 'xhm-ui';

export default class ChangeDemo extends Component {
    constructor (props) {
        super(props);

        this.state = {};
        this.state.mode = 'day';
        this.state.selectedDate = '';
    }

    changeDate (date) {
        this.state.selectedDate = date;
        this.setState({ selectedDate: this.state.selectedDate });
    }

    render () {
        return (
            <div style={{ textAlign: 'center' }}>
                <Calendar
                    value={this.state.selectedDate}
                    withTodayBtn={true}
                    onChange={date => this.changeDate(date)}
                    style={{ display: 'inline-block', marginTop: '10px' }}>
                </Calendar>
                <div style={{ marginTop: '10px' }}>选中日期： {this.state.selectedDate}</div>
            </div>
        );
    }
}
`;

export default {
  modeDemo: modeDemo,
  changeDemo: changeDemo,
  todayBtnDemo: todayBtnDemo
};
