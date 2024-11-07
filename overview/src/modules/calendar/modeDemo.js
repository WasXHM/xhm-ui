import React, { Component } from 'react';

import { Calendar, Radiobox, RadioboxGroup } from 'xhm-ui';

export default class ModeDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {};
    this.state.mode = 'month';
  }

  changeMode(mode) {
    console.log(mode);
    this.state.mode = mode;
    this.setState({ mode: this.state.mode });
  }

  render() {
    return (
      <div style={{ textAlign: 'center' }}>
        <RadioboxGroup value={this.state.mode} onChange={mode => this.changeMode(mode)}>
          <Radiobox value={'day'}>天</Radiobox>
          <Radiobox value={'month'}>月</Radiobox>
          <Radiobox value={'year'}>年</Radiobox>
        </RadioboxGroup>
        <Calendar
          selectMode={this.state.mode}
          style={{ display: 'inline-block', marginTop: '10px' }}
          onChangeMode={mode => this.changeMode(mode)}
        ></Calendar>
      </div>
    );
  }
}
