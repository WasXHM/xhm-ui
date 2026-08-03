"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.PieceList = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _objectWithoutProperties2 = _interopRequireDefault(require("@babel/runtime/helpers/objectWithoutProperties"));
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("./../../utils");
var _input = _interopRequireDefault(require("./../form/input"));
const _excluded = ["className", "children", "onDelete"];
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const Piece = function (props) {
  const {
      className,
      children,
      onDelete
    } = props,
    reset = (0, _objectWithoutProperties2.default)(props, _excluded);
  return /*#__PURE__*/_react.default.createElement("span", (0, _extends2.default)({
    className: (0, _utils.classes)({
      [className]: true,
      'xhm-piece': true,
      "with-delete-icon": !!onDelete
    })
  }, reset), children, onDelete && /*#__PURE__*/_react.default.createElement("span", {
    className: "xhm-piece-delete",
    onClick: onDelete
  }, /*#__PURE__*/_react.default.createElement("span", {
    className: "iconfont cuicon-cancel"
  })));
};
Piece.propTypes = {
  className: _propTypes.default.string,
  onDelete: _propTypes.default.func,
  children: _propTypes.default.node.isRequired
};
const PieceList = function (props) {
  const {
    deleteAble,
    addAble,
    onChange
  } = props;
  let [options, setOptions] = (0, _react.useState)(props.options);
  let [addMode, setAddMode] = (0, _react.useState)(false);
  let [addPieceTxt, setAddPieceTxt] = (0, _react.useState)('');
  (0, _react.useEffect)(function () {
    if (options !== props.options) {
      setOptions(props.options);
    }
  }, [props.options]);
  (0, _react.useEffect)(function () {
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
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-piece-list"
  }, pieceOptions && pieceOptions.length > 0 && pieceOptions.map(opt => /*#__PURE__*/_react.default.createElement(Piece, {
    key: opt.id,
    onDelete: deleteAble ? function () {
      deletePiece(opt.id);
    } : null
  }, opt.name)), addAble && !addMode && /*#__PURE__*/_react.default.createElement("span", {
    className: "iconfont cuicon-add_form add-piece-icon",
    onClick: function () {
      setAddMode(true);
    }
  }), addAble && addMode && /*#__PURE__*/_react.default.createElement(_input.default, {
    size: "tiny",
    value: addPieceTxt,
    onChange: setAddPieceTxt,
    onEnter: addPiece
  }));
};
exports.PieceList = PieceList;
var _default = exports.default = Piece;
//# sourceMappingURL=index.js.map