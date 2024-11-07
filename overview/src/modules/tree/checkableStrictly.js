import React, { Component, useState, useMemo } from 'react';

import { CheckableTree, Piece } from 'xhm-ui';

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

export default function () {
    let [checkedIds, setCheckedIds] = useState([]);

    let treeDataList = useMemo(MakeDataList, []);

    let unCheckNode = function (nodeId) {
        let newCheckedIds = [].concat(checkedIds);
        newCheckedIds.remove(nodeId);

        setCheckedIds(newCheckedIds);
    };

    let renderCheckedNodes = function () {
        if (checkedIds && checkedIds.length > 0) {
            let checkedNodes = treeDataList.filter(node => checkedIds.indexOf(node.id) > -1);

            return checkedNodes.map(node => (
                <Piece
                    key={node.id}
                    onDelete={function () {
                        unCheckNode(node.id);
                    }}
                >
                    {node.name}
                </Piece>
            ));
        }
        return null;
    };

    return (
        <div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <CheckableTree
                    checkStrictly
                    list={treeDataList}
                    checkedIds={checkedIds}
                    onCheckChanged={setCheckedIds}
                ></CheckableTree>
            </div>
            <div style={{ display: 'inline-block', width: '200px', verticalAlign: 'top' }}>
                <div>
                    当前选中节点：
                    <div>{renderCheckedNodes()}</div>
                </div>
            </div>
        </div>
    );
}
