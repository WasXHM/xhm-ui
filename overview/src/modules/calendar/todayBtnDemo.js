import React, { Component } from 'react';

import { Calendar } from 'xhm-ui';

export default class ChangeDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {};
    this.state.mode = 'day';
    this.state.selectedDate = '';
  }

  changeDate(date) {
    this.state.selectedDate = date;
    this.setState({ selectedDate: this.state.selectedDate });
  }

  render() {
    return (
      <div style={{ textAlign: 'center' }}>
        <Calendar
          onChange={date => this.changeDate(date)}
          style={{ display: 'inline-block', marginTop: '10px' }}
          value={this.state.selectedDate}
          withTodayBtn={true}
        ></Calendar>
        <div style={{ marginTop: '10px' }}>选中日期： {this.state.selectedDate}</div>
      </div>
    );
  }
}
