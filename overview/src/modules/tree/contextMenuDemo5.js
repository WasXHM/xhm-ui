import React, { Component, useState, useMemo } from 'react';

import { Tree, Utils, Table } from 'xhm-ui';

import CustomContextMenu from './customContextMenu';

const makeRandomID = Utils.makeRandomID;

const MakeSegmentGroupList = function () {
    const segmentGroupList = [
        { id: 1, name: '其它', parentId: 126, sequence: 647, segmentCount: 219 },
        { id: 12, name: '监测分析', parentId: null, sequence: 670, segmentCount: 301 },
        { id: 169, name: 'hh', parentId: 11, sequence: 673, segmentCount: 0 },
        { id: 14, name: '拆分_分发', parentId: null, sequence: 688, segmentCount: 50 },
        { id: 140, name: 'hello', parentId: 17, sequence: 691, segmentCount: 0 },
        { id: 23, name: 'Automation', parentId: null, sequence: 701, segmentCount: 4 },
        {
            id: 19,
            name: 'Quick_Audience',
            parentId: null,
            sequence: 763,
            segmentCount: 17
        },
        {
            id: 94,
            name: '行为规则更新-202005R1',
            parentId: null,
            sequence: 765,
            segmentCount: 19
        },
        {
            id: 136,
            name: 'Stand_Iteration',
            parentId: null,
            sequence: 770,
            segmentCount: 224
        },
        {
            id: 124,
            name: 'Audience_Explorer',
            parentId: null,
            sequence: 786,
            segmentCount: 1
        },
        { id: 118, name: '业务标识', parentId: 158, sequence: 808, segmentCount: 38 },
        { id: 164, name: 'dsp', parentId: null, sequence: 813, segmentCount: 60 },
        { id: 11, name: 'app_分析', parentId: 164, sequence: 819, segmentCount: 21 },
        { id: 158, name: '地方', parentId: 164, sequence: 820, segmentCount: 38 },
        { id: 180, name: '智慧导购', parentId: null, sequence: 836, segmentCount: 2 },
        { id: 185, name: 'Auto_test', parentId: 0, sequence: 842, segmentCount: 4 },
        {
            id: 187,
            name: 'auto_seggroup_2021-08-17-14-52-05',
            parentId: 185,
            sequence: 844,
            segmentCount: 0
        },
        {
            id: 188,
            name: 'auto_seggroup_test_vxoYZ',
            parentId: 185,
            sequence: 845,
            segmentCount: 0
        },
        {
            id: 189,
            name: 'Auto_SegG_${now_date}',
            parentId: 185,
            sequence: 846,
            segmentCount: 0
        },
        {
            id: 190,
            name: 'Auto_SegG_TlYF',
            parentId: 185,
            sequence: 847,
            segmentCount: 0
        },
        { id: 191, name: 'seg_create', parentId: 185, sequence: 848, segmentCount: 1 },
        { id: 113, name: '202010R1', parentId: 136, sequence: 853, segmentCount: 17 },
        { id: 104, name: '202009R2', parentId: 136, sequence: 854, segmentCount: 5 },
        { id: 100, name: '202008R2', parentId: 136, sequence: 855, segmentCount: 27 },
        { id: 116, name: '202011R1', parentId: 136, sequence: 856, segmentCount: 11 },
        { id: 138, name: 'oceanengine', parentId: 136, sequence: 857, segmentCount: 2 },
        { id: 128, name: '202101R1', parentId: 136, sequence: 858, segmentCount: 68 },
        { id: 135, name: '202002R1', parentId: 136, sequence: 859, segmentCount: 43 },
        { id: 137, name: '202003R1', parentId: 136, sequence: 860, segmentCount: 4 },
        { id: 142, name: '202004R1', parentId: 136, sequence: 861, segmentCount: 38 },
        { id: 177, name: '202105R1', parentId: 136, sequence: 863, segmentCount: 9 },
        { id: 178, name: '巨量', parentId: 177, sequence: 864, segmentCount: 7 },
        { id: 143, name: '上传人群', parentId: 142, sequence: 868, segmentCount: 10 },
        {
            id: 147,
            name: '人群规则更新',
            parentId: 142,
            sequence: 869,
            segmentCount: 17
        },
        { id: 148, name: '通知', parentId: 142, sequence: 870, segmentCount: 2 },
        { id: 129, name: 'new_seg', parentId: 128, sequence: 871, segmentCount: 29 },
        { id: 117, name: 'upload', parentId: 116, sequence: 874, segmentCount: 2 },
        { id: 114, name: '人群条件', parentId: 113, sequence: 876, segmentCount: 12 },
        {
            id: 105,
            name: '人群洞察优化',
            parentId: 104,
            sequence: 880,
            segmentCount: 3
        },
        { id: 106, name: '拆分更新', parentId: 104, sequence: 882, segmentCount: 0 },
        { id: 97, name: '惠而浦SFTP', parentId: 100, sequence: 886, segmentCount: 0 },
        { id: 99, name: '人群交叉', parentId: 100, sequence: 887, segmentCount: 18 },
        {
            id: 101,
            name: '行为规则更新',
            parentId: 100,
            sequence: 888,
            segmentCount: 3
        },
        { id: 102, name: '首末次', parentId: 100, sequence: 889, segmentCount: 0 },
        {
            id: 103,
            name: '属性规则合并',
            parentId: 100,
            sequence: 890,
            segmentCount: 6
        },
        { id: 126, name: 'dsp', parentId: 12, sequence: 951, segmentCount: 220 },
        { id: 2, name: '下单分析', parentId: 12, sequence: 952, segmentCount: 31 },
        { id: 133, name: 'fafaaff', parentId: 12, sequence: 953, segmentCount: 0 },
        { id: 15, name: '拆分', parentId: 14, sequence: 986, segmentCount: 10 },
        { id: 17, name: '上传', parentId: 14, sequence: 987, segmentCount: 34 },
        { id: 115, name: '排序', parentId: 15, sequence: 988, segmentCount: 0 },
        { id: 16, name: '分发', parentId: 15, sequence: 989, segmentCount: 3 }
    ];

    return segmentGroupList;
};

// 模拟Create接口请求
const createSegmentGroup = function (newNode) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            let newNodeId = makeRandomID('MockNewNode');

            return resolve(Object.assign({}, newNode, { id: newNodeId }));
        }, 2000);
    });
};

// 模拟Update接口请求
const updateSegmentGroup = function (newNode) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            return resolve(Object.assign({}, newNode, { icon: 'cuicon-night' }));
        }, 2000);
    });
};

const deleteSegmentGroup = function (node) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            return resolve(node);
        }, 2000);
    });
};

export default function () {
    let [selectedId, setSelectedId] = useState(null);
    let [loading, setLoading] = useState(false);

    let treeDataList = useMemo(function () {
        let groupList = MakeSegmentGroupList();

        let allNode = {
            id: 'ALL',
            name: '全部',
            expanded: true,
            parentId: null,
            static: true
        };
        groupList.map(node => !node.parentId && (node.parentId = allNode.id));

        groupList.push(allNode);

        return groupList;
    }, []);

    return (
        <div style={{ display: 'flex' }}>
            <div style={{ display: 'inline-block', width: '230px', verticalAlign: 'top' }}>
                <div style={{ lineHeight: '40px', textAlign: 'center' }}>完全定制ContextMenu</div>
                <Tree
                    loading={loading}
                    search
                    searchPlaceholder="搜索人群分组"
                    list={treeDataList}
                    contextMenu={{
                        render: CustomContextMenu
                    }}
                    maxLevel={3}
                    actions={{
                        create: function (node) {
                            setLoading(true);
                            return createSegmentGroup(node).then(newNode => {
                                setLoading(false);
                                return Object.assign({}, { parentId: 'ALL' }, newNode);
                            });
                        },
                        update: function (node) {
                            setLoading(true);
                            return updateSegmentGroup(node).then(updatedNode => {
                                setLoading(false);
                                return updatedNode;
                            });
                        },
                        delete: function (node) {
                            return deleteSegmentGroup(node);
                        }
                    }}
                ></Tree>
            </div>
            <div>
                <div style={{ lineHeight: '40px', paddingBottom: '8px', textAlign: 'center' }}>
                    ContextMenu对象实例化接收的可用属性(展开查看详情)
                </div>
                <div style={{ border: '1px solid #eee' }}>
                    <Table
                        columns={[
                            {
                                title: '字段名',
                                key: 'name',
                                percentWidth: '45'
                            },
                            {
                                title: '类型',
                                key: 'instanceOf',
                                percentWidth: '55'
                            }
                        ]}
                        dataSource={[
                            {
                                name: 'id',
                                instanceOf: 'String',
                                info: '当前节点ID（ 唯一标识 ）'
                            },
                            {
                                name: 'name',
                                instanceOf: 'String',
                                info: '当前节点name字段'
                            },
                            {
                                name: 'children',
                                instanceOf: 'Array[Object]',
                                info: '子节点信息数组'
                            },
                            {
                                name: 'parentId',
                                instanceOf: 'String',
                                info: '父节点ID'
                            },
                            {
                                name: 'close',
                                instanceOf: 'Function',
                                info: '主动关闭ContextMenu的方法'
                            },
                            {
                                name: 'addNode',
                                instanceOf: `Function(Object: 新节点信息)`,
                                info: `当前节点下提交创建新节点的动作， 参数举例：addNode({ name: '新节点名称', ... })`
                            },
                            {
                                name: 'updateNode',
                                instanceOf: `Function(Object: 节点更新信息)`,
                                info: `提交更新当前节点的动作， updateNode({ name: '新节点名称', ... })`
                            },
                            {
                                name: 'deleteNode',
                                instanceOf: `Function`,
                                info: '提交删除当前节点的动作'
                            },
                            {
                                name: 'service',
                                instanceOf: `TreeCoreService`,
                                info: '数据源对象实例， 提供 getData(节点ID)... 等获取节点数据详情的方法， 后续会以 tree Instance 的方式输出， 提供通用的功能方法以及数据状态'
                            },
                            {
                                name: '其他待补充'
                            }
                        ]}
                        expandRow={{ key: 'info' }}
                    ></Table>
                </div>
            </div>
        </div>
    );
}
