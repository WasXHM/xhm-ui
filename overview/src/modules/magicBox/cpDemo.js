import React, { Component } from 'react';

class ParentCP extends Component {
  constructor(props) {
    super(props);

    console.log('-- CONSTRUCTOR PARENT --');

    // this.cloneChildren();
  }

  cloneChildren() {
    var children = this.props.children;
    // var children = this.props.children;

    // this.clonedChildren = React.cloneElement(children, Object.assign({ key: '11' }, children.props))
    // this.clonedChildren = React.cloneElement(this.clonedChildren, Object.assign({ }, children.props))

    this.clonedChildren = React.Children.map(children, (child, idx) => {
      return React.cloneElement(child, Object.assign({}, child.props));
    });
  }

  UNSAFE_componentWillReceiveProps() {
    console.log('-- RECEIVENEWPROPS PARENT --');
  }

  render() {
    this.cloneChildren();

    console.log('-- RENDER PARENT --');

    return (
      <div>
        ----- PARENT -----
        <div>{this.props.data}</div>
        <div style={{ padding: '20px' }}>{this.clonedChildren}</div>
      </div>
    );
  }
}

class ChildCP extends Component {
  constructor(props) {
    super(props);

    console.log('-- CONSTRUCTOR CHILD --');
  }

  UNSAFE_componentWillReceiveProps() {
    console.log('-- RECEIVENEWPROPS CHILD --');
  }

  render() {
    console.log('-- RENDER CHILD --');

    return (
      <div>
        ---- Child ----
        {this.props.data}
      </div>
    );
  }
}

export default class CPDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {};
    this.state.data1 = 'data_1';

    this.triggerChange = this.triggerChange.bind(this);
  }

  triggerChange() {
    this.state.data1 = 'data_1_changed';

    this.setState({ data1: this.state.data1 });
  }

  render() {
    return (
      <div>
        <ParentCP data={this.state.data1}>
          <div key={'spkey_001'}>
            <ChildCP data={this.state.data1} />
          </div>
        </ParentCP>

        <div>
          <span onClick={this.triggerChange}>BTN</span>
        </div>
      </div>
    );
  }
}
