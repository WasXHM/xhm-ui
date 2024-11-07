import React, { Component, useState, useEffect } from 'react';

import {
    Tree,
    TreeNode,
    DraggableTree,
    DraggableNode,
    CheckableTree,
    TreeDraggableService,
    TreeComponentMaker,
    Input,
    Button
} from 'xhm-ui';

import TagCategoryData from './data.json';
import './styles.scss';

const MockTreeData = [
    {
        id: 'ID_1',
        name: '一级分类A',
        parentId: null,
        icon: 'cuicon-night',
        expanded: true
        // expandAble: false
    },
    {
        id: 'ID_2',
        name: '一级分类B',
        parentId: null,
        // icon: 'cuicon-night',
        iconType: 'cuicon-night',
        disabled: true
    },
    {
        id: 'ID_3',
        name: '一级分类C',
        parentId: null,
        // icon: 'cuicon-night',
        iconType: 'cuicon-night',
        disabled: true
    },
    {
        id: 'ID_4',
        name: '二级分类A-1',
        parentId: 'ID_1'
    },
    {
        id: 'ID_5',
        name: '二级分类A-2',
        parentId: 'ID_1',
        iconType: 'cuicon-night'
    },
    {
        id: 'ID_6',
        name: '二级分类B-1',
        parentId: 'ID_2'
    },
    {
        id: 'ID_7',
        name: '一级分类D',
        parentId: null,
        iconType: 'cuicon-night',
        disabled: true
    },
    {
        id: 'ID_8',
        name: '一级分类E',
        parentId: null
    },
    {
        id: 'ID_9',
        name: '一级分类F',
        parentId: null,
        iconType: 'cuicon-night'
    },
    {
        id: 'ID_10',
        name: '一级分类G',
        parentId: null
    },
    {
        id: 'ID_11',
        name: '一级分类H',
        parentId: null
    },
    {
        id: 'ID_12',
        name: '一级分类I',
        parentId: null
    },
    {
        id: 'ID_13',
        name: '一级分类J',
        parentId: null
    },
    {
        id: 'ID_14',
        name: '一级分类K',
        parentId: null
    },
    {
        id: 'ID_15',
        name: '二级分类G-1',
        parentId: 'ID_10',
        disabled: true
    },
    {
        id: 'ID_16',
        name: '二级分类G-2',
        parentId: 'ID_10'
    },
    {
        id: 'ID_17',
        name: '二级分类G-3',
        parentId: 'ID_10',
        iconType: 'cuicon-night'
    },
    {
        id: 'ID_18',
        name: '二级分类G-4',
        parentId: 'ID_10'
    },
    {
        id: 'ID_19',
        name: '一级分类L',
        parentId: null
    },
    {
        id: 'ID_20',
        name: '一级分类M',
        parentId: null,
        iconType: 'cuicon-night'
    },
    {
        id: 'ID_21',
        name: '三级分类A-1-1',
        parentId: 'ID_4'
    },
    {
        id: 'ID_22',
        name: '三级分类G-2-1',
        parentId: 'ID_16'
    },
    {
        id: 'ID_23',
        name: '三级分类A-1-2',
        parentId: 'ID_4',
        iconType: 'cuicon-night'
    }
];

class FileIconTreeNode extends TreeNode {
    renderItemIcon() {
        return <span className="iconfont tree-icon-a-folder cuicon-folder1"></span>;
    }
}

const FileIconTree = TreeComponentMaker(null, FileIconTreeNode);

class ActiveIconTreeNode extends TreeNode {
    renderItemIcon() {
        var iconType = this.state.data.iconType || 'cuicon-folder1';
        return <span className={'iconfont tree-icon-a-folder ' + iconType}></span>;
    }

    // render() {}
}
const ActiveIconTree = TreeComponentMaker(null, ActiveIconTreeNode);

// const DraggableTree = TreeComponentMaker(TreeDraggableService, DraggableNode);

const OperationMenu = function (props) {
    // console.log(props);

    let [editName, setEditName] = useState(props.name);
    let [newName, setNewName] = useState('');
    let [operation, setOperation] = useState(null);

    let clickOperationBtn = function (e, opera) {
        e.stopPropagation();
        setOperation(opera);
    };

    let clickClose = function (e) {
        e.stopPropagation();
        return (
            props.triggerClose && typeof props.triggerClose === 'function' && props.triggerClose()
        );
    };

    let submit = function (e) {
        e.stopPropagation();

        return Promise.resolve(clickClose(e)).then(function () {
            if (operation && operation == 'CREATE') {
                props.triggerSubmit &&
                    typeof props.triggerSubmit === 'function' &&
                    props.triggerSubmit(operation, { name: newName, parentId: props.id });
            } else if (operation && operation == 'EDIT') {
                props.triggerSubmit &&
                    typeof props.triggerSubmit === 'function' &&
                    props.triggerSubmit(operation, { id: props.id, name: editName });
            } else if (operation && operation == 'DELETE') {
                props.triggerSubmit &&
                    typeof props.triggerSubmit === 'function' &&
                    props.triggerSubmit(operation, { id: props.id });
            }
        });
    };

    useEffect(
        function () {
            console.log('EFFECT VISIBLE: ', props.visible);
            if (props.visible) {
                setOperation(null);
            }

            return function () {
                // setOperation(null);
                // console.log('--- UNUNUNUNUN ---')
            };
        },
        [props.visible]
    );

    if (operation) {
        return (
            <div className="tree-operator-editor">
                <div className="tree-operator-title">
                    {operation === 'CREATE' && '新建子分类'}
                    {operation === 'EDIT' && '编辑'}
                    {operation === 'DELETE' && '删除'}
                    <span className="close-icon iconfont cuicon-cancel" onClick={clickClose}></span>
                    <span className="arrow-icon"></span>
                </div>
                <div className="tree-operator-form">
                    <span>名称：</span>
                    {operation === 'CREATE' && (
                        <Input value={newName} onChange={setNewName} style={{ flex: 1 }} />
                    )}
                    {operation === 'EDIT' && (
                        <Input value={editName} onChange={setEditName} style={{ flex: 1 }} />
                    )}
                </div>
                <div className="tree-operator-footer">
                    {operation === 'CREATE' && (
                        <Button type="primary" size="tiny" disabled={!newName} onClick={submit}>
                            确定
                        </Button>
                    )}
                    {operation === 'EDIT' && (
                        <Button
                            type="primary"
                            size="tiny"
                            disabled={editName === props.name || !editName}
                            onClick={submit}
                        >
                            确定
                        </Button>
                    )}

                    <Button size="tiny" onClick={clickClose}>
                        取消
                    </Button>
                </div>
            </div>
        );
    }

    if (props.static) {
        return (
            <div className="tree-operator-menu">
                <div
                    className="tree-operator-menu-item"
                    onClick={function (e) {
                        clickOperationBtn(e, 'CREATE');
                    }}
                >
                    新建子分类
                </div>
            </div>
        );
    }
    return (
        <div className="tree-operator-menu">
            <div
                className="tree-operator-menu-item"
                onClick={function (e) {
                    clickOperationBtn(e, 'CREATE');
                }}
            >
                新建子分类
            </div>
            <div
                className="tree-operator-menu-item"
                onClick={function (e) {
                    clickOperationBtn(e, 'EDIT');
                }}
            >
                编辑
            </div>
            <div
                className="tree-operator-menu-item"
                onClick={function (e) {
                    clickOperationBtn(e, 'DELETE');
                }}
            >
                删除
            </div>
        </div>
    );
};

class TreeDemo extends Component {
    constructor(props) {
        super(props);

        this.state = {};

        this.state.dataList = [].concat(TagCategoryData.list);

        this.state.contextMenuDataList = this.state.dataList.map(data =>
            Object.assign({}, data, {
                contextMenu: {
                    enable: true
                }
            })
        );

        this.state.loading = false;
    }

    updateState() {
        let dataList = [].concat(TagCategoryData.list);
        let contextMenuDataList = dataList;

        this.setState({ contextMenuDataList: contextMenuDataList });
    }

    render() {
        return (
            <div>
                <div
                    style={{
                        display: 'inline-block',
                        verticalAlign: 'top',
                        width: '360px',
                        border: '1px solid #e0e0e0'
                    }}
                >
                    <DraggableTree
                        loading={this.state.loading}
                        list={this.state.contextMenuDataList}
                        beforeDataChange={this.state.beforeDataChange}
                        onDataChange={this.state.onDataChange}
                        contextMenu={true}
                        beforeUpdate={(operation, data) => {
                            // this.updateState();
                            this.setState({ loading: true });

                            return new Promise((resolve, reject) => {
                                setTimeout(() => {
                                    this.setState({ loading: false });
                                    return resolve(data);
                                }, 2000);
                            });
                        }}
                    ></DraggableTree>
                </div>

                <div
                    style={{
                        display: 'none',
                        verticalAlign: 'top',
                        width: '320px',
                        border: '1px solid #e0e0e0'
                    }}
                >
                    <FileIconTree list={this.state.dataList}></FileIconTree>
                </div>
                <div
                    style={{
                        display: 'none',
                        verticalAlign: 'top',
                        width: '320px',
                        border: '1px solid #e0e0e0'
                    }}
                >
                    <ActiveIconTree list={this.state.dataList}></ActiveIconTree>
                </div>
            </div>
        );
    }
}

function HDemo(props) {
    let [treeList, setTreeList] = useState(MockTreeData);

    let [loading, setLoading] = useState(false);

    window['SAVEDITEMS'] = window['SAVEDITEMS'] || [];
    window['SAVEDITEMS'].push(treeList);

    return (
        <div
            style={{
                display: 'inline-block',
                verticalAlign: 'top',
                width: '360px',
                border: '1px solid #e0e0e0'
            }}
        >
            <DraggableTree
                loading={loading}
                list={treeList}
                beforeDataChange={function () {}}
                contextMenu={function (data) {
                    return ['create', 'edit', 'delete'];
                }}
                maxLevel={2}
                onCheckChanged={console.log}
                // bulk
                // search

                // beforeUpdate={(operation, data) => {
                //     // this.updateState();
                //     setLoading(true);
                //
                //     return new Promise((resolve, reject) => {
                //         setTimeout(() => {
                //             setLoading(false);
                //             data.name = data.name + '7777';
                //             return resolve(data);
                //             // reject({ 'ERROR': 'SOME ERROR' });
                //         }, 2000);
                //     });
                // }}
            ></DraggableTree>
        </div>
    );
}

export default HDemo;
