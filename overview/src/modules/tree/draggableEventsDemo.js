import React, { Component, useState, useMemo } from 'react';

import { DraggableTree } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            id: 'ID_1',
            name: '一级分类A',
            parentId: null
        },
        {
            id: 'ID_2',
            name: '一级分类B',
            parentId: null
        },
        {
            id: 'ID_3',
            name: '一级分类C',
            parentId: null
        },
        {
            id: 'ID_4',
            name: '二级分类A-1',
            parentId: 'ID_1'
        },
        {
            id: 'ID_5',
            name: '二级分类A-2',
            parentId: 'ID_1'
        },
        {
            id: 'ID_6',
            name: '二级分类B-1',
            parentId: 'ID_2'
        },
        {
            id: 'ID_9',
            name: '一级分类F',
            parentId: null
        },
        {
            id: 'ID_10',
            name: '一级分类G',
            parentId: null
        },
        {
            id: 'ID_15',
            name: '二级分类G-1',
            parentId: 'ID_10'
        },
        {
            id: 'ID_16',
            name: '二级分类G-2',
            parentId: 'ID_10'
        },
        {
            id: 'ID_17',
            name: '二级分类G-3',
            parentId: 'ID_10'
        },
        {
            id: 'ID_18',
            name: '二级分类G-4',
            parentId: 'ID_10'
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
            parentId: 'ID_4'
        }
    ];
};

const postionNameMap = {
    before: '之前',
    after: '之后',
    inner: '之内'
};

export default function () {
    let treeDataList = useMemo(MakeDataList, []);
    let [dragStatus, setDragStatus] = useState(null);
    let [dropStatus, setDropStatus] = useState(null);

    return (
        <div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <DraggableTree
                    list={treeDataList}
                    onDragStart={function (node) {
                        setDragStatus({ status: '拖拽开始', node: node });
                    }}
                    onDragEnd={function (node) {
                        setDragStatus({ status: '拖拽结束', node: node });
                    }}
                    onDrop={function (dropEvent) {
                        setDropStatus(dropEvent);console.log(dropEvent,'dropEvent')
                    }}
                ></DraggableTree>
            </div>
            <div style={{ display: 'inline-block', width: '200px', verticalAlign: 'top' }}>
                {dragStatus && (
                    <div>
                        <div>
                            当前： <span className="content-important">{dragStatus.status}</span>
                        </div>
                        <div>
                            节点：{' '}
                            <span className="content-important">
                                {dragStatus.node && dragStatus.node.name}
                            </span>
                        </div>
                    </div>
                )}
                {dropStatus && (
                    <div style={{ marginTop: '30px' }}>
                        <div>
                            拖拽节点{' '}
                            <span className="content-important">{dropStatus.dragNode.name}</span>
                            <br />
                            放置于节点{' '}
                            <span className="content-important">{dropStatus.dropNode.name}</span>
                            <br />
                            位置
                            <span className="content-important" style={{ color: 'green' }}>
                                {postionNameMap[dropStatus.dropPostion]}
                            </span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
