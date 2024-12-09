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

const enableRangeDemo = `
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
      <div style={{ textAlign: 'center' }}>
        <Calendar
          onChange={date => this.changeDate(date)}
          style={{ display: 'inline-block', marginTop: '10px' }}
          value={this.state.selectedDate}
          max={this.state.range.max}
          min={this.state.range.min}
        ></Calendar>
        <div style={{ marginTop: '10px' }}>选中日期： {this.state.selectedDate}</div>
      </div>
    );
  }
}
`;

const weekRowCountDemo = `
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
      <div style={{ textAlign: 'center' }}>
        <div>配置周行数： <NumberInput value={this.state.weekRowCount} onChange={value => this.setState({weekRowCount: value})} /></div>
        <Calendar
          onChange={date => this.changeDate(date)}
          style={{ display: 'inline-block', marginTop: '10px' }}
          value={this.state.selectedDate}
          weekRowCount={this.state.weekRowCount}
        ></Calendar>
        <div style={{ marginTop: '10px' }}>选中日期： {this.state.selectedDate}</div>
      </div>
    );
  }
}

`;

const viewDate = `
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
      <div style={{ textAlign: 'center' }}>
        <div>使用当年第一个月作为展示月： <br/>this.state.viewDate = moment().format('YYYY') + '-01';</div>
        <Calendar
          onChange={date => this.changeDate(date)}
          style={{ display: 'inline-block', marginTop: '10px' }}
          value={this.state.selectedDate}
          viewDate={this.state.viewDate}
          onNav={viewDate => this.setState({ viewDate: viewDate })}
        ></Calendar>
        <div style={{ marginTop: '10px' }}>展示月日期： {this.state.viewDate}</div>
      </div>
    );
  }
}

`

export default {
  modeDemo: modeDemo,
  changeDemo: changeDemo,
  todayBtnDemo: todayBtnDemo,
  enableRangeDemo: enableRangeDemo,
  weekRowCountDemo: weekRowCountDemo,
  viewDate: viewDate
};
