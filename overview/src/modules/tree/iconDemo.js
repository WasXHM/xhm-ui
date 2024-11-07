import React, { Component, useState, useMemo } from 'react';

import { Tree } from 'xhm-ui';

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
            parentId: null,
            icon: function (data) {
                return <span style={{ verticalAlign: 'middle' }}>CUSTOM ICON</span>
            }
        },
        {
            id: 'ID_3',
            name: '一级分类C',
            parentId: null,
            icon: <span style={{ verticalAlign: 'middle' }}>CI INSTANCE</span>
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
    let treeDataList1 = useMemo(MakeDataList, []);

    let treeDataList2 = useMemo(MakeDataList, []);
    treeDataList2[0].icon = 'cuicon-info';
    treeDataList2[2].icon = 'cuicon-info';
    treeDataList2[7].icon = 'cuicon-folder1';

    return (
        <div>
            <div style={{ display: 'inline-block', width: '240px', verticalAlign: 'top' }}>
                <Tree list={treeDataList1} icon={function (data) {
                    return <span style={{ verticalAlign: 'middle' }}>DEFAULT ICON</span>
                }}></Tree>
            </div>
            <div style={{ display: 'inline-block', width: '240px', verticalAlign: 'top' }}>
                <Tree list={treeDataList2} icon={'cuicon-night'}></Tree>
            </div>
        </div>
    );
}
