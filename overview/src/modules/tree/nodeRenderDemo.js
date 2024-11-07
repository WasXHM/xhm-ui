import React, { Component, useState, useMemo } from 'react';

import { Tree } from "xhm-ui";

const MakeDataList = function () {
    return [
        {
            id: 'IDG_1',
            name: '一级分类A',
            parentId: null,
            static: true,
            selectAble: false,
            className: 'select-option-group'
        },
        {
            id: 'ID_1',
            name: '一级分类A',
            parentId: null,
        },
        {
            id: 'ID_2',
            name: '一级分类A',
            parentId: null,
        },
        {
            id: 'IDG_2',
            name: '一级分类B',
            parentId: null,
            static: true,
            selectAble: false,
            disabled: true,
            className: 'select-option-group'
        },
        {
            id: 'IDG_3',
            name: '一级分类C',
            parentId: null,
            static: true,
            selectAble: false,
            className: 'select-option-group'
        }
    ];
};

export default function () {
    let treeDataList = MakeDataList();


    return (
        <div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <Tree
                    list={treeDataList}
                ></Tree>
            </div>
        </div>
    );
}
