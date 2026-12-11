"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.PieceList = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _objectWithoutPropertiesLoose2 = _interopRequireDefault(require("@babel/runtime/helpers/objectWithoutPropertiesLoose"));
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("./../../utils");
var _input = _interopRequireDefault(require("./../form/input"));
const _excluded = ["className", "children", "onDelete"];
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const Piece = function (props) {
  const className = props.className,
    children = props.children,
    onDelete = props.onDelete,
    reset = (0, _objectWithoutPropertiesLoose2.default)(props, _excluded);
  return /*#__PURE__*/_react.default.createElement("span", (0, _extends2.default)({
    className: (0, _utils.classes)({
      [className]: true,
      'xhm-piece': true,
      'with-delete-icon': !!onDelete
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
  const deleteAble = props.deleteAble,
    addAble = props.addAble,
    onChange = props.onChange,
    propsOptions = props.options;
  let _useState = (0, _react.useState)(propsOptions),
    options = _useState[0],
    setOptions = _useState[1];
  let _useState2 = (0, _react.useState)(false),
    addMode = _useState2[0],
    setAddMode = _useState2[1];
  let _useState3 = (0, _react.useState)(''),
    addPieceTxt = _useState3[0],
    setAddPieceTxt = _useState3[1];
  const propsOptionsRef = (0, _react.useRef)(propsOptions);
  propsOptionsRef.current = propsOptions;
  const onChangeRef = (0, _react.useRef)(onChange);
  onChangeRef.current = onChange;
  (0, _react.useEffect)(function () {
    setOptions(currentOptions => currentOptions !== propsOptions ? propsOptions : currentOptions);
  }, [propsOptions]);
  (0, _react.useEffect)(function () {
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
PieceList.propTypes = {
  deleteAble: _propTypes.default.bool,
  addAble: _propTypes.default.bool,
  onChange: _propTypes.default.func,
  options: _propTypes.default.array
};
var _default = exports.default = Piece;
//# sourceMappingURL=index.js.map