import React, { Component } from 'react';

import { Calendar, NumberInput } from 'xhm-ui';

export default class ChangeDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {};
    this.state.mode = 'day';
    this.state.selectedDate = '';

    this.state.weekRowCount = 6;
  }

  changeDate(date) {
    this.state.selectedDate = date;
    this.setState({ selectedDate: this.state.selectedDate });
  }

  render() {
    return (
      <div className="docs-demo-stack">
        <div style={{ textAlign: 'center' }}>
          <div>配置周行数： <NumberInput value={this.state.weekRowCount} onChange={value => this.setState({weekRowCount: value})} /></div>
          <Calendar
            onChange={date => this.changeDate(date)}
            style={{ display: 'inline-block', marginTop: '10px' }}
            value={this.state.selectedDate}
            weekRowCount={this.state.weekRowCount}
          ></Calendar>
          <div className="docs-demo-output" style={{ marginTop: '10px' }}>选中日期： {this.state.selectedDate}</div>
        </div>
      </div>
    );
  }
}
