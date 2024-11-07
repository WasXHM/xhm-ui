import React, { Component, useState, useEffect, useMemo } from 'react';

import { Tree } from 'xhm-ui';

import HugeData from './hugeData.json';

const getHugeList = function () {
    return new Promise(function (resolve) {
        setTimeout(function () {
            return resolve(HugeData);
        }, 2000);
    });
}

export default function () {
    let [ loading, setLoading ] = useState(true);
    let [selectedId, setSelectedId] = useState(null);
    let [treeDataList, setTreeDataList] = useState([]);

    let getSelectedNodeName = function () {
        if (selectedId !== undefined && selectedId !== null) {
            let selectedNode = treeDataList.find(node => node.id === selectedId);

            return (selectedNode && selectedNode.name) || '';
        }
        return '';
    };

    useEffect(function () {
        getHugeList().then(function (response) {
            let list = response.data || [];
            list.map(item => (item.name = item.label));

            setTreeDataList(list);
            setLoading(false);
        });
    }, []);

    return (
        <div>
            <div className="custom-scroll-container" style={{ display: 'inline-block', width: '300px', verticalAlign: 'top', maxHeight: '600px', overflow: 'auto' }}>
                <Tree
                    loading={loading}
                    list={treeDataList}
                    selectedId={selectedId}
                    onSelect={function (node) {
                        node && setSelectedId(node.id);
                        setTreeDataList([].concat(treeDataList))
                    }}
                    childrenAsync={true}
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
