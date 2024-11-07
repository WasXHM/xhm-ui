import React, { Component, useState, useMemo, useEffect } from 'react';

import { Tree, CheckableTree, Piece, Input } from 'xhm-ui';

const MakeDataList = function () {
    let list = [
        {
            id: 0,
            name: '一级分类A',
            parentId: null,
            disabled: true
            // checkAble: false
        },
        {
            id: 'ID_2',
            name: '一级分类B',
            parentId: null,
            // checkAble: false
        },
        {
            id: 'ID_3',
            name: '一级分类C',
            parentId: null
        },
        {
            id: 'ID_4',
            name: '二级分类A-1',
            parentId: 0
        },
        {
            id: 'ID_5',
            name: '二级分类A-2',
            parentId: 0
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
    return list;
    // return list.map(item => Object.assign({}, item, { name: item.id, origName: item.name }));
};

export default function () {
    let [checkedIds, setCheckedIds] = useState(['ID_21', 'ID_23', 'ID_5']);
    let [ treeInstance, setTreeInstance ] = useState(null);
    let [ predicate, setPredicate ] = useState('');
    let [ treeDataList, setTreeDataList ] = useState(MakeDataList());

    // let treeDataList = useMemo(MakeDataList, []);


    useEffect(function () {
        // treeInstance && treeInstance.search && treeInstance.search(predicate);
        if (predicate) {
            let newTreeDataList = [].concat(treeDataList);

            newTreeDataList[2] = { ...newTreeDataList[2], disabled: true };
            newTreeDataList[1] = { ...newTreeDataList[1], disabled: true };

            setTreeDataList(newTreeDataList);
        }
    }, [predicate]);



    let getCheckedNodeName = function () {
        if (checkedIds && checkedIds.length > 0) {
            let checkedNodes = treeDataList.filter(node => checkedIds.indexOf(node.id) > -1);

            return checkedNodes.map(node => node.name).join(' , ');
        }
        return '';
    };

    let unCheckNode = function (nodeId) {

        let newCheckedIds = [].concat(checkedIds);
        newCheckedIds.remove(nodeId);

        console.log(newCheckedIds);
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
            // return (
            //     <Tree list={checkedNodes}></Tree>
            // )
        }
        return null;
    };

    return (
        <div>
            <div>
                <Input value={predicate} onChange={setPredicate} />
            </div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <CheckableTree
                    injectInstance={function (instance) { setTreeInstance(instance) }}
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
