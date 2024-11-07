import React, { Component } from 'react';

import { Checkbox, CheckboxGroup } from 'xhm-ui';
import { CheckboxGenerator } from 'xhm-ui';

export default class CPDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {};
    this.state.data1 = 'data_1';

    this.state.plainOptions = ['烤鱼', '火锅', '钵钵鸡'];

    this.state.complexOptions = [
      {
        name: '烤鱼',
        value: 'fish',
        Label: function (props) {
          return <div>THIS IS SOME CUSTOM COMPONENT</div>;
        }
      },
      {
        name: '火锅',
        value: 'hot',
        Wrapper: function (props) {
          return (
            <div>
              THIS IS Wrapper
              <div style={{ padding: '20px' }}>{props && props.component}</div>
            </div>
          );
        }
      },
      {
        name: '钵钵鸡',
        value: 'boboChicken'
      }
    ];
    this.state.selectedValues = ['hot', 'boboChicken'];

    this.triggerChange = this.triggerChange.bind(this);
  }

  triggerChange() {
    // this.state.data1 = 'data_1_changed';
    // this.state.selected = !this.state.selected;
    //
    // this.setState({ selected: this.state.selected });
  }

  render() {
    const { AllCheckbox: ObserverAllCheckbox, Checkbox: ObserverCheckbox } = CheckboxGenerator(
      this.state.complexOptions
    );

    return (
      <div>
        <Checkbox selected={this.state.selected}>XHM</Checkbox>

        <div>
          <span onClick={this.triggerChange}>B-T-N</span>
        </div>

        <CheckboxGroup options={this.state.plainOptions}></CheckboxGroup>
        <CheckboxGroup
          options={this.state.complexOptions}
          value={this.state.selectedValues}
        ></CheckboxGroup>

        <ObserverAllCheckbox>ALL</ObserverAllCheckbox>
        <div>
          {this.state.complexOptions.map(option => (
            <ObserverCheckbox value={option.value} key={option.value}>{option.name}</ObserverCheckbox>
          ))}
        </div>
      </div>
    );
  }
}
