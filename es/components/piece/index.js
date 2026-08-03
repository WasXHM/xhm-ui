import _extends from "@babel/runtime/helpers/esm/extends";
import _objectWithoutProperties from "@babel/runtime/helpers/esm/objectWithoutProperties";
const _excluded = ["className", "children", "onDelete"];
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { classes } from './../../utils';
import Input from './../form/input';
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
      'xhm-piece': true,
      "with-delete-icon": !!onDelete
    })
  }, reset), children, onDelete && /*#__PURE__*/React.createElement("span", {
    className: "xhm-piece-delete",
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
export const PieceList = function (props) {
  const {
    deleteAble,
    addAble,
    onChange
  } = props;
  let [options, setOptions] = useState(props.options);
  let [addMode, setAddMode] = useState(false);
  let [addPieceTxt, setAddPieceTxt] = useState('');
  useEffect(function () {
    if (options !== props.options) {
      setOptions(props.options);
    }
  }, [props.options]);
  useEffect(function () {
    if (options !== props.options) {
      onChange && typeof onChange === 'function' && onChange(options);
    }
  }, [options]);
  let pieceOptions = (options || []).map(opt => {
    if (opt && typeof opt === 'object') {
      let id = opt.id || opt.value;
      let name = opt.name || opt.label;
      return {
        id,
        name,
        origOpt: opt
      };
    } else {
      return {
        id: opt,
        name: opt.toString(),
        origOpt: opt
      };
    }
  });
  let deletePiece = function (targetOptId) {
    let newPieceOptions = pieceOptions.filter(opt => opt.id !== targetOptId);
    setOptions(newPieceOptions.map(opt => opt.origOpt));
  };
  let addPiece = function () {
    setOptions([].concat(options).concat([addPieceTxt]));
    setAddPieceTxt("");
    setAddMode(false);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "xhm-piece-list"
  }, pieceOptions && pieceOptions.length > 0 && pieceOptions.map(opt => /*#__PURE__*/React.createElement(Piece, {
    key: opt.id,
    onDelete: deleteAble ? function () {
      deletePiece(opt.id);
    } : null
  }, opt.name)), addAble && !addMode && /*#__PURE__*/React.createElement("span", {
    className: "iconfont cuicon-add_form add-piece-icon",
    onClick: function () {
      setAddMode(true);
    }
  }), addAble && addMode && /*#__PURE__*/React.createElement(Input, {
    size: "tiny",
    value: addPieceTxt,
    onChange: setAddPieceTxt,
    onEnter: addPiece
  }));
};
export default Piece;
//# sourceMappingURL=index.js.map