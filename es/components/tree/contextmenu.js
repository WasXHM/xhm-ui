import React, { Component, useState, useEffect } from 'react';
import Input from './../form/input';
import Button from './../button';
import Tooltip from './../tooltip';
import Tw from './../translate';
const ContextMennu = function (props) {
  let _useState = useState(props.name),
    editName = _useState[0],
    setEditName = _useState[1];
  let _useState2 = useState(''),
    newName = _useState2[0],
    setNewName = _useState2[1];
  let _useState3 = useState(null),
    operation = _useState3[0],
    setOperation = _useState3[1];
  let _useState4 = useState(''),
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
  useEffect(function () {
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
    return /*#__PURE__*/React.createElement("div", {
      className: "tree-operator-editor"
    }, /*#__PURE__*/React.createElement("div", {
      className: "tree-operator-title"
    }, /*#__PURE__*/React.createElement(Tw, null, operation === 'CREATE' && /*#__PURE__*/React.createElement(Tw, null, addOption.label), operation === 'EDIT' && /*#__PURE__*/React.createElement(Tw, null, updateOption.label), operation === 'DELETE' && /*#__PURE__*/React.createElement(Tw, null, deleteOption.label), /*#__PURE__*/React.createElement("span", {
      className: "close-icon iconfont cuicon-cancel",
      onClick: clickClose
    }), /*#__PURE__*/React.createElement("span", {
      className: "arrow-icon"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "tree-operator-form"
    }, /*#__PURE__*/React.createElement("span", {
      className: "tree-operator-form-label"
    }, /*#__PURE__*/React.createElement(Tw, null, "NAME"), "\uFF1A"), operation === 'CREATE' && /*#__PURE__*/React.createElement(Input, {
      value: newName,
      onChange: function (value) {
        setNewName(value);
        setErrorMsg('');
      },
      style: {
        flex: 1
      }
    }), operation === 'EDIT' && /*#__PURE__*/React.createElement(Input, {
      value: editName,
      onChange: function (value) {
        setEditName(value);
        setErrorMsg('');
      },
      style: {
        flex: 1
      }
    }), operation === 'DELETE' && /*#__PURE__*/React.createElement("span", {
      className: "tree-operator-form-content"
    }, props.name), operation === 'DELETE' && /*#__PURE__*/React.createElement(Tooltip, {
      mode: "auto"
    }, props.name)), /*#__PURE__*/React.createElement("div", {
      className: "tree-operator-footer"
    }, /*#__PURE__*/React.createElement(Button, {
      size: "tiny",
      onClick: clickClose
    }, /*#__PURE__*/React.createElement(Tw, null, "CANCEL")), operation === 'CREATE' && /*#__PURE__*/React.createElement(Button, {
      type: "primary",
      size: "tiny",
      disabled: !newName,
      onClick: submit
    }, /*#__PURE__*/React.createElement(Tw, null, "CONFIRM")), operation === 'EDIT' && /*#__PURE__*/React.createElement(Button, {
      type: "primary",
      size: "tiny",
      disabled: editName === props.name || !editName,
      onClick: submit
    }, /*#__PURE__*/React.createElement(Tw, null, "CONFIRM")), operation === 'DELETE' && props.deleteNode && /*#__PURE__*/React.createElement(Button, {
      type: "primary",
      size: "tiny",
      onClick: submit
    }, /*#__PURE__*/React.createElement(Tw, null, "CONFIRM"))), /*#__PURE__*/React.createElement("div", {
      className: "operator-error-msg"
    }, errorMsg));
  }
  if (props.static) {
    return props.addNode ? /*#__PURE__*/React.createElement("div", {
      className: "tree-operator-menu"
    }, /*#__PURE__*/React.createElement("div", {
      className: "tree-operator-menu-item",
      onClick: function (e) {
        clickOperationBtn(e, 'CREATE');
      }
    }, /*#__PURE__*/React.createElement(Tw, null, addOption.label))) : null;
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "tree-operator-menu"
  }, props.addNode && props.addNode && /*#__PURE__*/React.createElement("div", {
    className: "tree-operator-menu-item",
    onClick: function (e) {
      clickOperationBtn(e, 'CREATE');
    }
  }, /*#__PURE__*/React.createElement(Tw, null, addOption.label)), props.updateNode && /*#__PURE__*/React.createElement("div", {
    className: "tree-operator-menu-item",
    onClick: function (e) {
      clickOperationBtn(e, 'EDIT');
    }
  }, /*#__PURE__*/React.createElement(Tw, null, updateOption.label)), props.deleteNode && /*#__PURE__*/React.createElement("div", {
    className: "tree-operator-menu-item",
    onClick: function (e) {
      clickOperationBtn(e, 'DELETE');
    }
  }, /*#__PURE__*/React.createElement(Tw, null, deleteOption.label)));
};
export default ContextMennu;
//# sourceMappingURL=contextmenu.js.map