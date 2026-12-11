import _extends from "@babel/runtime/helpers/esm/extends";
import _objectWithoutPropertiesLoose from "@babel/runtime/helpers/esm/objectWithoutPropertiesLoose";
const _excluded = ["className", "children", "onDelete"];
import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { classes } from './../../utils';
import Input from './../form/input';
const Piece = function (props) {
  const className = props.className,
    children = props.children,
    onDelete = props.onDelete,
    reset = _objectWithoutPropertiesLoose(props, _excluded);
  return /*#__PURE__*/React.createElement("span", _extends({
    className: classes({
      [className]: true,
      'xhm-piece': true,
      'with-delete-icon': !!onDelete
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
  const deleteAble = props.deleteAble,
    addAble = props.addAble,
    onChange = props.onChange,
    propsOptions = props.options;
  let _useState = useState(propsOptions),
    options = _useState[0],
    setOptions = _useState[1];
  let _useState2 = useState(false),
    addMode = _useState2[0],
    setAddMode = _useState2[1];
  let _useState3 = useState(''),
    addPieceTxt = _useState3[0],
    setAddPieceTxt = _useState3[1];
  const propsOptionsRef = useRef(propsOptions);
  propsOptionsRef.current = propsOptions;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  useEffect(function () {
    setOptions(currentOptions => currentOptions !== propsOptions ? propsOptions : currentOptions);
  }, [propsOptions]);
  useEffect(function () {
    if (options !== propsOptionsRef.current) {
      const currentOnChange = onChangeRef.current;
      currentOnChange && typeof currentOnChange === 'function' && currentOnChange(options);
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
    setAddPieceTxt('');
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
PieceList.propTypes = {
  deleteAble: PropTypes.bool,
  addAble: PropTypes.bool,
  onChange: PropTypes.func,
  options: PropTypes.array
};
export default Piece;
//# sourceMappingURL=index.js.map