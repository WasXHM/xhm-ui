"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _input = _interopRequireDefault(require("./../form/input"));
var _button = _interopRequireDefault(require("./../button"));
var _tooltip = _interopRequireDefault(require("./../tooltip"));
var _translate = _interopRequireDefault(require("./../translate"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const ContextMennu = function (props) {
  let _useState = (0, _react.useState)(props.name),
    editName = _useState[0],
    setEditName = _useState[1];
  let _useState2 = (0, _react.useState)(''),
    newName = _useState2[0],
    setNewName = _useState2[1];
  let _useState3 = (0, _react.useState)(null),
    operation = _useState3[0],
    setOperation = _useState3[1];
  let _useState4 = (0, _react.useState)(''),
    errorMsg = _useState4[0],
    setErrorMsg = _useState4[1];
  let clickOperationBtn = function (e, opera) {
    e.stopPropagation();
    setOperation(opera);
  };
  let close = function () {
    setOperation(null);
    let closeFunc = props.triggerClose || props.close;
    return closeFunc && typeof closeFunc === 'function' && closeFunc();
  };
  let clickClose = function (e) {
    e.stopPropagation();
    close();
  };
  let submit = function (e) {
    e.stopPropagation();
    let data = {};

    // debugger

    let submitResult = null;
    if (operation && operation == 'CREATE') {
      data = {
        name: newName,
        parentId: props.id
      };
      submitResult = props.addNode && props.addNode && props.addNode(data);
    } else if (operation && operation == 'EDIT') {
      data = {
        id: props.id,
        name: editName
      };
      submitResult = props.updateNode && props.updateNode && props.updateNode(data);
    } else if (operation && operation == 'DELETE') {
      data = {
        id: props.id
      };
      submitResult = props.deleteNode && props.deleteNode && props.deleteNode(data);
    }

    // if (props.triggerSubmit && typeof props.triggerSubmit === 'function') {
    //     return props.triggerSubmit(operation, data);
    // }

    return Promise.resolve(submitResult).then(function (result) {
      close();
      return result || data;
    }).catch(e => {
      let msg = e.msg || e.message || e.title || e.content;
      setErrorMsg(msg);
      throw e;
    });
    return data;
  };
  (0, _react.useEffect)(function () {
    console.log('EFFECT VISIBLE: ', props.visible);
    if (props.visible) {
      // setOperation(null);
      setEditName(props.name);
      setNewName('');
      setErrorMsg('');
    } else {
      setOperation(null);
    }
    return function () {
      // setOperation(null);
      // console.log('--- UNUNUNUNUN ---')
    };
  }, [props.visible]);
  let addOption = Object.assign({
    label: 'NEW'
  }, props.addOption);
  let updateOption = Object.assign({
    label: 'EDIT'
  }, props.updateOption);
  let deleteOption = Object.assign({
    label: 'DELETE'
  }, props.deleteOption);
  if (operation) {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "tree-operator-editor"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "tree-operator-title"
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, operation === 'CREATE' && /*#__PURE__*/_react.default.createElement(_translate.default, null, addOption.label), operation === 'EDIT' && /*#__PURE__*/_react.default.createElement(_translate.default, null, updateOption.label), operation === 'DELETE' && /*#__PURE__*/_react.default.createElement(_translate.default, null, deleteOption.label), /*#__PURE__*/_react.default.createElement("span", {
      className: "close-icon iconfont cuicon-cancel",
      onClick: clickClose
    }), /*#__PURE__*/_react.default.createElement("span", {
      className: "arrow-icon"
    }))), /*#__PURE__*/_react.default.createElement("div", {
      className: "tree-operator-form"
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "tree-operator-form-label"
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "NAME"), "\uFF1A"), operation === 'CREATE' && /*#__PURE__*/_react.default.createElement(_input.default, {
      value: newName,
      onChange: function (value) {
        setNewName(value);
        setErrorMsg('');
      },
      style: {
        flex: 1
      }
    }), operation === 'EDIT' && /*#__PURE__*/_react.default.createElement(_input.default, {
      value: editName,
      onChange: function (value) {
        setEditName(value);
        setErrorMsg('');
      },
      style: {
        flex: 1
      }
    }), operation === 'DELETE' && /*#__PURE__*/_react.default.createElement("span", {
      className: "tree-operator-form-content"
    }, props.name), operation === 'DELETE' && /*#__PURE__*/_react.default.createElement(_tooltip.default, {
      mode: "auto"
    }, props.name)), /*#__PURE__*/_react.default.createElement("div", {
      className: "tree-operator-footer"
    }, /*#__PURE__*/_react.default.createElement(_button.default, {
      size: "tiny",
      onClick: clickClose
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "CANCEL")), operation === 'CREATE' && /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "primary",
      size: "tiny",
      disabled: !newName,
      onClick: submit
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "CONFIRM")), operation === 'EDIT' && /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "primary",
      size: "tiny",
      disabled: editName === props.name || !editName,
      onClick: submit
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "CONFIRM")), operation === 'DELETE' && props.deleteNode && /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "primary",
      size: "tiny",
      onClick: submit
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "CONFIRM"))), /*#__PURE__*/_react.default.createElement("div", {
      className: "operator-error-msg"
    }, errorMsg));
  }
  if (props.static) {
    return props.addNode ? /*#__PURE__*/_react.default.createElement("div", {
      className: "tree-operator-menu"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "tree-operator-menu-item",
      onClick: function (e) {
        clickOperationBtn(e, 'CREATE');
      }
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, addOption.label))) : null;
  }
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "tree-operator-menu"
  }, props.addNode && props.addNode && /*#__PURE__*/_react.default.createElement("div", {
    className: "tree-operator-menu-item",
    onClick: function (e) {
      clickOperationBtn(e, 'CREATE');
    }
  }, /*#__PURE__*/_react.default.createElement(_translate.default, null, addOption.label)), props.updateNode && /*#__PURE__*/_react.default.createElement("div", {
    className: "tree-operator-menu-item",
    onClick: function (e) {
      clickOperationBtn(e, 'EDIT');
    }
  }, /*#__PURE__*/_react.default.createElement(_translate.default, null, updateOption.label)), props.deleteNode && /*#__PURE__*/_react.default.createElement("div", {
    className: "tree-operator-menu-item",
    onClick: function (e) {
      clickOperationBtn(e, 'DELETE');
    }
  }, /*#__PURE__*/_react.default.createElement(_translate.default, null, deleteOption.label)));
};
var _default = exports.default = ContextMennu;
//# sourceMappingURL=contextmenu.js.map