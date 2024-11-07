import _extends from "@babel/runtime/helpers/esm/extends";
import _objectWithoutProperties from "@babel/runtime/helpers/esm/objectWithoutProperties";
const _excluded = ["className", "children", "onDelete"];
import React from 'react';
import PropTypes from 'prop-types';
import { classes } from './../../utils';
const Piece = function (props) {
  const {
      className,
      children,
      onDelete
    } = props,
    reset = _objectWithoutProperties(props, _excluded);
  return /*#__PURE__*/React.createElement("span", _extends({
    className: classes({
      [className]: true,
      'cc-piece': true
    })
  }, reset), children, onDelete && /*#__PURE__*/React.createElement("span", {
    className: "cc-piece-delete",
    onClick: onDelete
  }, /*#__PURE__*/React.createElement("span", {
    className: "iconfont cuicon-cancel"
  })));
};
Piece.propTypes = {
  className: PropTypes.string,
  onDelete: PropTypes.func,
  children: PropTypes.node.isRequired
};
export default Piece;
//# sourceMappingURL=index.js.map