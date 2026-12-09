import moment from 'moment';
import React, { Component } from 'react';

import { Calendar, Input } from 'xhm-ui';

export default class ChangeDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {};
    this.state.mode = 'day';
    this.state.selectedDate = '';

    this.state.range = {
        max: moment(moment().add(1, 'M').format('YYYY-MM') + '-01').add(-1, 'd'), // 当月最后一天
        min: moment().format('YYYY-MM') + '-01' // 当月第一天
    };
  }

  changeDate(date) {
    this.state.selectedDate = date;
    this.setState({ selectedDate: this.state.selectedDate });
  }

  render() {
    return (
      <div className="docs-demo-stack">
        <div style={{ textAlign: 'center' }}>
          <Calendar
            onChange={date => this.changeDate(date)}
            style={{ display: 'inline-block', marginTop: '10px' }}
            value={this.state.selectedDate}
            max={this.state.range.max}
            min={this.state.range.min}
          ></Calendar>
          <div className="docs-demo-output" style={{ marginTop: '10px' }}>选中日期： {this.state.selectedDate}</div>
        </div>
      </div>
    );
  }
}
