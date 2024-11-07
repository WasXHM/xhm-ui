import React, { Component, useState, useEffect } from 'react';

import { Dialog, Input, Button } from 'xhm-ui';

import './style.scss';

const CustomContextMenu = function (props) {
    let [editMode, setEditMode] = useState(false);
    let [editName, setEditName] = useState(props.name);

    let [dialogAction, setDialogAction] = useState();
    let [newNodeName, setNewNodeName] = useState('');

    let service = props.service;
    let getParentName = function () {
        let parentName = '--';
        if (props.parentId && service && service.getData) {
            let parentData = service.getData(props.parentId);
            parentData && parentData.name && (parentName = parentData.name);
        }
        return parentName;
    };

    let editNameIptBlur = function () {
        setTimeout(function () {
            setEditMode(false);
        }, 200);
    };

    let updateName = function () {
        // debugger
        Promise.resolve(props.updateNode && props.updateNode({ name: editName })).then(() =>
            setEditMode(false)
        );
    };

    let addNewNode = function () {
        return Promise.resolve(
            newNodeName && props.addNode && props.addNode({ name: newNodeName })
        );
    };

    let deleteNode = function () {
        return Promise.resolve(props.deleteNode && props.deleteNode(props.id));
    };

    return (
        <div className="tree-operator-menu">
            <div className="detail-panel">
                <div className="detail-row">
                    <span className="detail-label">ID:</span>
                    <span className="detail-content">{props.id}</span>
                </div>
                <div className="detail-row">
                    <span className="detail-label">名称:</span>
                    {!editMode && (
                        <span
                            className="detail-content"
                            style={{ color: '#1890ff', cursor: 'pointer' }}
                            onClick={function () {
                                setEditMode(true);
                                setEditName(props.name);
                            }}
                        >
                            {props.name}
                        </span>
                    )}
                    {editMode && (
                        <span className="detail-content">
                            <Input autoFocus value={editName} onChange={setEditName}></Input>
                            <span
                                className="iconfont cuicon-Submission"
                                style={{ paddingLeft: '4px', cursor: 'pointer' }}
                                onClick={updateName}
                            ></span>
                            <span
                                className="iconfont cuicon-cancel"
                                style={{ paddingLeft: '4px', cursor: 'pointer' }}
                                onClick={function () {
                                    setEditMode(false);
                                }}
                            ></span>
                        </span>
                    )}
                </div>
                <div className="detail-row">
                    <span className="detail-label">人群数量:</span>
                    <span className="detail-content">{props.segmentCount}</span>
                </div>
                <div className="detail-row">
                    <span className="detail-label">所属分组:</span>
                    <span className="detail-content">{getParentName()}</span>
                </div>
                <div className="detail-row">
                    <span className="detail-label">子分组:</span>
                    <span className="detail-content">
                        <span>{props.children && props.children.length}</span>
                    </span>
                </div>
            </div>
            <div className="detail-operator" style={{ textAlign: 'right', paddingBottom: '4px' }}>
                <Button
                    size="tiny"
                    onClick={function () {
                        setDialogAction('CREATE');
                    }}
                >
                    新建子分组
                </Button>
                <Button
                    type="text"
                    onClick={function () {
                        setDialogAction('DELETE');
                    }}
                    size="tiny"
                    style={{ color: 'red' }}
                >
                    删除分组
                </Button>
            </div>
            <Dialog
                toggle={dialogAction === 'CREATE'}
                title="新建子分组"
                onClosed={function () {
                    setDialogAction(null);
                }}
                onConfirm={addNewNode}
                confirmEnable={!!newNodeName}
            >
                <div>
                    <Input
                        placeholder="输入名称"
                        value={newNodeName}
                        onChange={setNewNodeName}
                        style={{ width: '100%' }}
                    />
                </div>
            </Dialog>
            <Dialog
                toggle={dialogAction === 'DELETE'}
                title="删除分组"
                onClosed={function () {
                    setDialogAction(null);
                }}
                onConfirm={deleteNode}
            >
                <div>请确认是否删除分组“{props.name}”</div>
            </Dialog>
        </div>
    );
};

export default CustomContextMenu;
