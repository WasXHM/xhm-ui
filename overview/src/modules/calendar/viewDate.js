import moment from 'moment';
import React, { Component } from 'react';

import { Calendar } from 'xhm-ui';

export default class ChangeDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {};
    this.state.selectedDate = '';
    this.state.viewDate = moment().format('YYYY') + '-01';
  }

  changeDate(date) {
    this.state.selectedDate = date;
    this.setState({ selectedDate: this.state.selectedDate });
  }

  render() {
    return (
      <div className="docs-demo-stack">
        <div style={{ textAlign: 'center' }}>
          <div>使用当年第一个月作为展示月： <br/>this.state.viewDate = moment().format('YYYY') + '-01';</div>
          <Calendar
            onChange={date => this.changeDate(date)}
            style={{ display: 'inline-block', marginTop: '10px' }}
            value={this.state.selectedDate}
            viewDate={this.state.viewDate}
            onNav={viewDate => this.setState({ viewDate: viewDate })}
          ></Calendar>
          <div className="docs-demo-output" style={{ marginTop: '10px' }}>展示月日期： {this.state.viewDate}</div>
        </div>
      </div>
    );
  }
}
