import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {classes, translate} from '../../utils';
const propTypes = {
  icon: PropTypes.oneOfType([PropTypes.bool,PropTypes.string]),
  message: PropTypes.string,
  style: PropTypes.object
};

class Empty extends Component{
  constructor(props){
    super(props);
    this.state = {

    };
  }
  render() {
    const icon = this.props.icon;
    return (
      <div className="xhm-empty-wrapper" style={this.props.style}>
          {!!icon && (<i className={classes({'iconfont': true, icon: typeof icon === 'string', 'cuicon-a-enptystate': typeof icon === 'boolean'})} />)}
          <span>{this.props.message || translate('NO_DATA')}</span>
      </div>
    );
  }
}

Empty.propTypes = propTypes;
export default Empty;
