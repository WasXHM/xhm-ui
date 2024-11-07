import React, { Component, useState, useMemo } from 'react';

import { Tree } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            id: 'ID_1',
            name: '一级分类A',
            parentId: null,
            otherInfo: '(20)'
        },
        {
            id: 'ID_2',
            name: '一级分类B',
            parentId: null,
            otherInfo: '(10)'
        },
        {
            id: 'ID_3',
            name: '一级分类C',
            parentId: null,
            otherInfo: '(17)'
        },
        {
            id: 'ID_4',
            name: '二级分类A-1',
            parentId: 'ID_1',
            otherInfo: '(16)'
        },
        {
            id: 'ID_5',
            name: '二级分类A-2',
            parentId: 'ID_1',
            otherInfo: '(19)'
        },
        {
            id: 'ID_6',
            name: '二级分类B-1',
            parentId: 'ID_2',
            otherInfo: '(13)'
        },
        {
            id: 'ID_9',
            name: '一级分类F',
            parentId: null,
            otherInfo: '(1)'
        },
        {
            id: 'ID_10',
            name: '一级分类G',
            parentId: null,
            otherInfo: '(9)'
        },
        {
            id: 'ID_15',
            name: '二级分类G-1',
            parentId: 'ID_10',
            otherInfo: '(6)'
        },
        {
            id: 'ID_16',
            name: '二级分类G-2',
            parentId: 'ID_10',
            otherInfo: '(4)'
        },
        {
            id: 'ID_17',
            name: '二级分类G-3',
            parentId: 'ID_10',
            otherInfo: '(3)'
        },
        {
            id: 'ID_18',
            name: '二级分类G-4',
            parentId: 'ID_10',
            otherInfo: '(11)'
        },
        {
            id: 'ID_21',
            name: '三级分类A-1-1',
            parentId: 'ID_4',
            otherInfo: '(9)'
        },
        {
            id: 'ID_22',
            name: '三级分类G-2-1',
            parentId: 'ID_16',
            otherInfo: '(10)'
        },
        {
            id: 'ID_23',
            name: '三级分类A-1-2',
            parentId: 'ID_4',
            otherInfo: '(1)'
        }
    ];
};

export default function () {
    let [selectedId, setSelectedId] = useState(null);

    let treeDataList = useMemo(MakeDataList, []);

    let getSelectedNodeName = function () {
        if (selectedId) {
            let selectedNode = treeDataList.find(node => node.id === selectedId);

            return (selectedNode && selectedNode.name) || '';
        }
        return '';
    };

    return (
        <div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <Tree
                    list={treeDataList}
                    selectedId={selectedId}
                    onSelect={function (node) {
                        node && setSelectedId(node.id);
                    }}
                ></Tree>
            </div>
        </div>
    );
}
