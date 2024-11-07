import React, { Component, useState, useMemo } from 'react';

import { Tree } from 'xhm-ui';

const MakeSegmentGroupList = function () {
    const segmentGroupList = [
        {
            id: 'ALL',
            name: '全部',
            parentId: null,
            expanded: true,
            deleteAble: false,
            updateAble: false
        },
        {
            id: 'feature_manager',
            name: '功能管理',
            parentId: 'ALL',
            expanded: true,
        },
        {
            id: 'methods_manage',
            name: '方法管理',
            parentId: 'ALL',
            updateAble: false
        },
        {
            id: 'id_type_manage',
            name: 'ID类型管理',
            parentId: 'feature_manager',
            deleteAble: false
        },
        {
            id: 'object_id_manage',
            name: '对象ID管理',
            parentId:  'feature_manager',
            addAble: false,
            deleteAble: false
        },
        {
            id: 'dic_manage',
            name: '字典管理',
            parentId: 'feature_manager',
            addAble: false
        },
        {
            id: 'methods_manage_child',
            name: '方法管理',
            parentId: 'methods_manage'
        },
        {
            id: 'system_manage_child',
            name: '系统管理',
            parentId: 'ALL',
        },
        {
            id: 'other',
            name: '其他',
            parentId: 'ALL',
            addAble: false,
            deleteAble: false,
            updateAble: false
        }
    ];

    // segmentGroupList.map(item => (item.icon='cuicon-folder1'));

    return segmentGroupList;
};

export default function () {
    let [selectedId, setSelectedId] = useState(null);

    let treeDataList1 = useMemo(MakeSegmentGroupList, []);

    return (
        <div>
            <div style={{ display: 'inline-block', width: '230px', verticalAlign: 'top' }}>
                <Tree
                    search
                    searchPlaceholder="搜索人群分组"
                    list={treeDataList1}
                    contextMenu
                ></Tree>
            </div>
        </div>
    );
}
