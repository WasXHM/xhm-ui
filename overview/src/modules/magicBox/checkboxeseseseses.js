import React, { Component } from 'react';
import ReactDom from 'react-dom';

import {
  Accordion,
  Calendar,
  DatePicker,
  Timer,
  TimePicker,
  DateTimePicker,
  Tree,
  Radiobox,
  RadioboxGroup,
  Checkbox,
  CheckboxGroup,
  Form,
  Input,
  Select
} from 'xhm-ui';

export default class MyForm extends Component {
  constructor(props) {
    super(props);

    var mockList = [];
    // mockList.length = 3000;
    for (var i = 0; i < 3000; i++) {
      mockList.push('m_' + i);
    }

    // mockList.length = 30;

    this.state = {
      checkedFoods: ['hotPot', 'boboChicken'],
      mockList: mockList
    };
  }

  render() {
    console.log(this.state.mockList);

    return (
      <div style={{ padding: '10px' }}>
        <div className="cc-form-row">
          <span className="cc-form-label">想吃什么:</span>
          <div className="cc-form-input-container">
            <CheckboxGroup value={this.state.checkedFoods} onChange={console.log} name="xkeaLikes">
              {true && <Checkbox value="hotPot">火锅</Checkbox>}
              <Checkbox value="fish">烤鱼</Checkbox>
              {true && (
                <Checkbox selected value="boboChicken">
                  钵钵鸡
                </Checkbox>
              )}
              {true && <Checkbox value={'adfasdf'}>钵钵鸡</Checkbox>}
              <div>
                {this.state.mockList.map((data, idx) => (
                  <Checkbox value={data}>钵钵鸡</Checkbox>
                ))}
              </div>
            </CheckboxGroup>
          </div>
          <div>
            <span
              onClick={() => {
                this.state.checkedFoods = ['hotPot', 'boboChicken', 'fish'];
                console.log(this.state);
                this.setState({ checkedFoods: this.state.checkedFoods });
              }}
            >
              Update Props
            </span>
          </div>
        </div>
      </div>
    );
  }
}
