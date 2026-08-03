import react, { Component } from 'react';
import PropTypes from 'prop-types';
import { classes, translate } from '../../utils';
const propTypes = {
  icon: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
  message: PropTypes.string,
  style: PropTypes.object
};
class Empty extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    const icon = this.props.icon;
    return /*#__PURE__*/React.createElement("div", {
      className: "xhm-empty-wrapper",
      style: this.props.style
    }, !!icon && /*#__PURE__*/React.createElement("i", {
      className: classes({
        'iconfont': true,
        icon: typeof icon === 'string',
        'cuicon-a-enptystate': typeof icon === 'boolean'
      })
    }), /*#__PURE__*/React.createElement("span", null, this.props.message || translate('NO_DATA')));
  }
}
Empty.propTypes = propTypes;
export default Empty;
//# sourceMappingURL=index.js.map