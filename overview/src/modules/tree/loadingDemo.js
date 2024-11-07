import React, { Component, useState, useEffect } from 'react';

import { Tree, Button } from 'xhm-ui';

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
    let [selectedId, setSelectedId] = useState(null);
    let [treeDataList, setTreeDataList] = useState(null);
    let [loading, setLoading] = useState(true);

    let triggerLoading = function () {
        setLoading(true);
        setTimeout(function () {
            setLoading(false);
        }, 2000);
    };

    let getSelectedNodeName = function () {
        if (selectedId) {
            let selectedNode = treeDataList.find(node => node.id === selectedId);

            return (selectedNode && selectedNode.name) || '';
        }
        return '';
    };

    useEffect(function () {
        setTimeout(function () {
            setTreeDataList(MakeDataList());
            setLoading(false);
        }, 2000);
    }, []);

    return (
        <div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <Tree
                    loading={loading}
                    list={treeDataList}
                    selectedId={selectedId}
                    onSelect={function (node) {
                        node && setSelectedId(node.id);
                    }}
                ></Tree>
            </div>
            <div style={{ display: 'inline-block', width: '200px', verticalAlign: 'top' }}>
                <Button onClick={triggerLoading} loading={loading}>
                    Loading触发
                </Button>
                <div>
                    当前选中节点：
                    <span className="content-important"> {getSelectedNodeName()} </span>
                </div>
            </div>
        </div>
    );
}
