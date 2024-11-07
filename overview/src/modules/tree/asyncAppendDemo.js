import React, { Component, useState, useMemo } from 'react';

import { Tree, Utils } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            id: 0,
            name: '功能管理',
            parentId: null,
            count: 3,
            expandAble: true
        },
        {
            id: 'methods_manage',
            name: '方法管理',
            parentId: null,
            count: 2,
            expandAble: true
        },
        {
            id: 'system_manage_child',
            name: '系统管理',
            count: 4,
            expandAble: true
        }
    ];
};

const mockChildDataList = function (count, parentId) {
    let children = [];
    for (var i = 0; i < count; i++) {
        let newId = Utils.makeRandomID(`ND_${i}`);
        let count = Math.floor(Math.random() * 10);
        children.push({
            id: newId, name: newId, parentId: parentId,
            count: count,
            expandAble: count > 0
        });
    }
    return children;
}

export default function () {
    let [ loading, setLoading ] = useState(false);
    let [selectedId, setSelectedId] = useState(null);
    let [treeDataList, setTreeDataList] = useState(MakeDataList());

    let getSelectedNodeName = function () {
        if (selectedId !== undefined && selectedId !== null) {
            let selectedNode = treeDataList.find(node => node.id === selectedId);

            return (selectedNode && selectedNode.name) || '';
        }
        return '';
    };

    let asyncAppendDataList = function (targetNode) {
        if (!targetNode) { return ; }
        if (targetNode && targetNode.children && targetNode.children.length > 0) { return; }

        // console.log(JSON.stringify(targetNode));

        setLoading(true);

        setTimeout(function () {
            let children = mockChildDataList(targetNode.count, targetNode.id);
            // debugger
            treeDataList = treeDataList.concat(children);
            targetNode.fetched = true;
            setLoading(false);
            setTreeDataList([].concat(treeDataList));
        }, 1000);
    }

    return (
        <div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <Tree
                    loading={loading}
                    list={treeDataList}
                    selectedId={selectedId}
                    onSelect={function (node) {
                        node && setSelectedId(node.id);
                        setTreeDataList([].concat(treeDataList))
                    }}
                    actions={{
                        'expand': asyncAppendDataList
                    }}
                ></Tree>
            </div>
            <div style={{ display: 'inline-block', width: '100px', verticalAlign: 'top' }}>
                <div>
                    当前选中节点：
                    <span className="content-important"> {getSelectedNodeName()} </span>
                </div>
            </div>
        </div>
    );
}
