import React, { Component, useState, useMemo } from 'react';

import { Tree, Utils } from 'xhm-ui';

const MakeDataListBak = function () {
    return [
        {
            id: '0',
            name: '一级分类A',
            parentId: null,
            static: true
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
            parentId: '0'
        },
        {
            id: 'ID_5',
            name: '二级分类A-2',
            parentId: '0'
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

const MakeDataList = function () {
    let treeData = [{"id":1,"label":"其他","parentId":0,"custom":false,"tagNum":41,"offlineTagNum":37,"children":null,"propertyNum":1},{"id":9,"label":"车主","parentId":0,"custom":true,"tagNum":5,"offlineTagNum":5,"children":null,"propertyNum":2},{"id":278,"label":"22 ","parentId":9,"custom":true,"tagNum":0,"offlineTagNum":0,"children":null,"propertyNum":0},{"id":279,"label":"12345","parentId":278,"custom":true,"tagNum":0,"offlineTagNum":0,"children":null,"propertyNum":0},{"id":280,"label":"rrrrr","parentId":278,"custom":true,"tagNum":0,"offlineTagNum":0,"children":null,"propertyNum":0},{"id":281,"label":"测试刷新","parentId":9,"custom":true,"tagNum":0,"offlineTagNum":0,"children":null,"propertyNum":0},{"id":284,"label":"测试刷新2","parentId":281,"custom":true,"tagNum":0,"offlineTagNum":0,"children":null,"propertyNum":0},{"id":285,"label":"1212","parentId":9,"custom":true,"tagNum":0,"offlineTagNum":0,"children":null,"propertyNum":0},{"id":286,"label":"212","parentId":285,"custom":true,"tagNum":0,"offlineTagNum":0,"children":null,"propertyNum":0},{"id":0,"label":"全部","parentId":null,"custom":true,"tagNum":null,"offlineTagNum":null,"children":null,"propertyNum":null}];

    return treeData.map(node => Object.assign({}, node, { name: node.label }));
};

export default function () {
    let [ loading, setLoading ] = useState(false);
    let [selectedId, setSelectedId] = useState(null);
    let [treeDataList, setTreeDataList] = useState(MakeDataList());

    // let treeDataList = useMemo(MakeDataList, []);

    let getSelectedNodeName = function () {
        if (selectedId !== undefined && selectedId !== null) {
            let selectedNode = treeDataList.find(node => node.id === selectedId);

            return (selectedNode && selectedNode.name) || '';
        }
        return '';
    };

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
                    // actions={{
                    //     'expand': function (targetNode) {
                    //         setLoading(true);
                    //         setTimeout(function () {
                    //             let newId = Utils.makeRandomID('NEW_NODE');
                    //             treeDataList.push({ id: newId, name: newId, parentId: targetNode.id });
                    //             setLoading(false);
                    //             setTreeDataList([].concat(treeDataList));
                    //         }, 1000);
                    //     }
                    // }}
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
