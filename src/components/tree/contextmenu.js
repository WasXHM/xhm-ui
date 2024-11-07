import React, { Component, useState, useEffect } from 'react';

import Input from './../form/input';
import Button from './../button';
import Tooltip from './../tooltip';

import Tw from './../translate';

const ContextMennu = function (props) {
    let [editName, setEditName] = useState(props.name);
    let [newName, setNewName] = useState('');
    let [operation, setOperation] = useState(null);
    let [errorMsg, setErrorMsg] = useState('');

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
            data = { name: newName, parentId: props.id };
            submitResult = props.addNode && props.addNode && props.addNode(data);
        } else if (operation && operation == 'EDIT') {
            data = { id: props.id, name: editName };
            submitResult = props.updateNode && props.updateNode && props.updateNode(data);
        } else if (operation && operation == 'DELETE') {
            data = { id: props.id };
            submitResult = props.deleteNode && props.deleteNode && props.deleteNode(data);
        }

        // if (props.triggerSubmit && typeof props.triggerSubmit === 'function') {
        //     return props.triggerSubmit(operation, data);
        // }

        return Promise.resolve(submitResult)
            .then(function (result) {
                close();
                return result || data;
            })
            .catch(e => {
                let msg = e.msg || e.message || e.title || e.content;
                setErrorMsg(msg);
                throw e;
            });

        return data;
    };

    useEffect(
        function () {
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
        },
        [props.visible]
    );

    let addOption = Object.assign({
        label: 'NEW'
    }, props.addOption);
    let updateOption =  Object.assign({
        label: 'EDIT'
    }, props.updateOption);
    let deleteOption =  Object.assign({
        label: 'DELETE'
    }, props.deleteOption);

    if (operation) {
        return (
            <div className="tree-operator-editor">
                <div className="tree-operator-title">
                    <Tw>
                    {operation === 'CREATE' && <Tw>{addOption.label}</Tw>}
                    {operation === 'EDIT' && <Tw>{updateOption.label}</Tw>}
                    {operation === 'DELETE' && <Tw>{deleteOption.label}</Tw>}
                    <span className="close-icon iconfont cuicon-cancel" onClick={clickClose}></span>
                    <span className="arrow-icon"></span>
                    </Tw>
                </div>
                <div className="tree-operator-form">
                    <span className="tree-operator-form-label"><Tw>NAME</Tw>：</span>
                    {operation === 'CREATE' && (
                        <Input
                            value={newName}
                            onChange={function (value) {
                                setNewName(value);
                                setErrorMsg('');
                            }}
                            style={{ flex: 1 }}
                        />
                    )}
                    {operation === 'EDIT' && (
                        <Input
                            value={editName}
                            onChange={function (value) {
                                setEditName(value);
                                setErrorMsg('');
                            }}
                            style={{ flex: 1 }}
                        />
                    )}
                    {operation === 'DELETE' && <span className="tree-operator-form-content">{props.name}</span>}
                    {operation === 'DELETE' && <Tooltip mode="auto">{props.name}</Tooltip>}
                </div>
                <div className="tree-operator-footer">
                    <Button size="tiny" onClick={clickClose}>
                        <Tw>CANCEL</Tw>
                    </Button>
                    {operation === 'CREATE' && (
                        <Button type="primary" size="tiny" disabled={!newName} onClick={submit}>
                            <Tw>CONFIRM</Tw>
                        </Button>
                    )}
                    {operation === 'EDIT' && (
                        <Button
                            type="primary"
                            size="tiny"
                            disabled={editName === props.name || !editName}
                            onClick={submit}
                        >
                            <Tw>CONFIRM</Tw>
                        </Button>
                    )}
                    {operation === 'DELETE' && props.deleteNode && (
                        <Button type="primary" size="tiny" onClick={submit}>
                            <Tw>CONFIRM</Tw>
                        </Button>
                    )}
                </div>
                <div className="operator-error-msg">{errorMsg}</div>
            </div>
        );
    }

    if (props.static) {
        return props.addNode ? (
            <div className="tree-operator-menu">
                <div
                    className="tree-operator-menu-item"
                    onClick={function (e) {
                        clickOperationBtn(e, 'CREATE');
                    }}
                >
                  <Tw>{addOption.label}</Tw>
                </div>
            </div>
        ) : null;
    }
    return (
        <div className="tree-operator-menu">
            {props.addNode && props.addNode && (
                <div
                    className="tree-operator-menu-item"
                    onClick={function (e) {
                        clickOperationBtn(e, 'CREATE');
                    }}
                >
                    <Tw>{addOption.label}</Tw>
                </div>
            )}
            { props.updateNode && <div
                className="tree-operator-menu-item"
                onClick={function (e) {
                    clickOperationBtn(e, 'EDIT');
                }}
            >
                <Tw>{updateOption.label}</Tw>
            </div>}
            {props.deleteNode && <div
                className="tree-operator-menu-item"
                onClick={function (e) {
                    clickOperationBtn(e, 'DELETE');
                }}
            >
                <Tw>{deleteOption.label}</Tw>
            </div>}
        </div>
    );
};

export default ContextMennu;
