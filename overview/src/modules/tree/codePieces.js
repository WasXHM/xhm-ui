export default {
    demo1: `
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
                id: 'ID_7',
                name: '一级分类D',
                parentId: null
            },
            {
                id: 'ID_8',
                name: '一级分类E',
                parentId: null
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
                id: 'ID_11',
                name: '一级分类H',
                parentId: null
            },
            {
                id: 'ID_12',
                name: '一级分类I',
                parentId: null
            },
            {
                id: 'ID_13',
                name: '一级分类J',
                parentId: null
            },
            {
                id: 'ID_14',
                name: '一级分类K',
                parentId: null
            },
            {
                id: 'ID_15',
                name: '二级分类G-1',
                parentId: 'ID_10',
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
                id: 'ID_19',
                name: '一级分类L',
                parentId: null
            },
            {
                id: 'ID_20',
                name: '一级分类M',
                parentId: null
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
    }

    export default function () {
        let [selectedId, setSelectedId] = useState(null);

        let treeDataList = useMemo(MakeDataList, [])

        let getSelectedNodeName = function () {
            if (selectedId) {
                let selectedNode = treeDataList.find(node => node.id === selectedId);

                return selectedNode && selectedNode.name || '';
            }
            return '';
        }

        return (
            <div>
                <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                    <Tree
                        list={treeDataList}
                        selectedId={selectedId}
                        onSelect={function (node) { node && setSelectedId(node.id); }}
                    >
                    </Tree>
                </div>
                <div style={{ display: 'inline-block', width: '100px', verticalAlign: 'top' }}>
                    <div>当前选中节点：<span className="content-important"> { getSelectedNodeName() } </span></div>
                </div>
            </div>
        );
    };

`,
    iconDemo: `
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
                parentId: 'ID_10',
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
    }

    export default function () {
        let treeDataList1 = useMemo(MakeDataList, []);

        let treeDataList2 = useMemo(MakeDataList, []);
        treeDataList2[0].icon = 'cuicon-info';
        treeDataList2[2].icon = 'cuicon-info';
        treeDataList2[7].icon = 'cuicon-folder1';

        return (
            <div>
                <div style={{ display: 'inline-block', width: '240px', verticalAlign: 'top' }}>
                    <Tree
                        list={treeDataList1}
                        icon={'cuicon-night'}
                    >
                    </Tree>
                </div>
                <div style={{ display: 'inline-block', width: '240px', verticalAlign: 'top' }}>
                    <Tree
                        list={treeDataList2}
                        icon={'cuicon-night'}
                    >
                    </Tree>
                </div>
            </div>
        );
    };
`,
    loadingDemo: `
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
                parentId: 'ID_10',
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
    }

    export default function () {
        let [selectedId, setSelectedId] = useState(null);
        let [treeDataList, setTreeDataList] = useState(null)
        let [loading, setLoading] = useState(true);

        let triggerLoading = function () {
            setLoading(true);
            setTimeout(function () { setLoading(false); }, 2000);
        };

        let getSelectedNodeName = function () {
            if (selectedId) {
                let selectedNode = treeDataList.find(node => node.id === selectedId);

                return selectedNode && selectedNode.name || '';
            }
            return '';
        }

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
                        onSelect={function (node) { node && setSelectedId(node.id); }}
                    >
                    </Tree>
                </div>
                <div  style={{ display: 'inline-block', width: '200px', verticalAlign: 'top' }}>
                    <Button onClick={triggerLoading} loading={loading}>Loading触发</Button>
                    <div>当前选中节点：<span className="content-important"> { getSelectedNodeName() } </span></div>
                </div>
            </div>
        );
    };
`,
    otherInfoDemo: `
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
    }

    export default function () {
        let [selectedId, setSelectedId] = useState(null);

        let treeDataList = useMemo(MakeDataList, [])

        let getSelectedNodeName = function () {
            if (selectedId) {
                let selectedNode = treeDataList.find(node => node.id === selectedId);

                return selectedNode && selectedNode.name || '';
            }
            return '';
        }

        return (
            <div>
                <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                    <Tree
                        list={treeDataList}
                        selectedId={selectedId}
                        onSelect={function (node) { node && setSelectedId(node.id); }}
                    >
                    </Tree>
                </div>
            </div>
        );
    };

`,
    searchDemo: `
    import React, { Component, useState, useMemo } from 'react';

    import { Tree } from 'xhm-ui';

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
                name: 'Auto_SegG_now_date',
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

        // segmentGroupList.map(item => (item.icon='cuicon-folder1'));

        return segmentGroupList;
    };

    export default function () {
        let [selectedId, setSelectedId] = useState(null);

        let treeDataList = useMemo(MakeSegmentGroupList, []);

        let getSelectedNode = function () {
            if (selectedId) {
                let selectedNode = treeDataList.find(node => node.id === selectedId);

                return selectedNode;
            }
            return null;
        };

        return (
            <div>
                <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                    <Tree
                        search
                        searchPlaceholder="搜索人群分组"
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

`,
    contextMenuDemo: `
    import React, { Component, useState, useMemo } from 'react';

    import { Tree } from 'xhm-ui';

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
                name: 'Auto_SegG_now_date',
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
`,
    contextMenuDemo2: `
    import React, { Component, useState, useMemo } from 'react';

    import { Tree } from 'xhm-ui';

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
                name: 'Auto_SegG_now_date',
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

    export default function () {
        let [selectedId, setSelectedId] = useState(null);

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
            <div>
                <div style={{ display: 'inline-block', width: '230px', verticalAlign: 'top' }}>
                    <Tree
                        search
                        searchPlaceholder="搜索人群分组"
                        list={treeDataList}
                        contextMenu
                        maxLevel={3}
                    ></Tree>
                </div>
            </div>
        );
    }

`,
    contextMenuDemo3: `
import React, { Component, useState, useMemo } from 'react';

import { Tree, Utils } from 'xhm-ui';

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
            name: 'Auto_SegG_now_date',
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
        <div>
            <div style={{ display: 'inline-block', width: '230px', verticalAlign: 'top' }}>
                <Tree
                    search
                    searchPlaceholder="搜索人群分组"
                    list={treeDataList}
                    contextMenu
                    maxLevel={3}
                    actions={{
                        create: function (node) {
                            return createSegmentGroup(node).then(newNode => {
                                console.log(newNode);
                                return Object.assign({}, { parentId: 'ALL' }, newNode);
                            });
                        },
                        update: function (node) {
                            return updateSegmentGroup(node).then(updatedNode => {
                                return updatedNode;
                            });
                        },
                        delete: function (node) {
                            return deleteSegmentGroup(node);
                        }
                    }}
                ></Tree>
            </div>
        </div>
    );
}

`,
    contextMenuDemo4: `
import React, { Component, useState, useMemo } from 'react';

import { Tree, Utils } from 'xhm-ui';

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
            name: 'Auto_SegG_now_date',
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

            return reject(new Error('节点创建失败'));
        }, 2000);
    });
};

// 模拟Update接口请求
const updateSegmentGroup = function (newNode) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            return reject(new Error('节点更新失败'));
        }, 2000);
    });
};

const deleteSegmentGroup = function (node) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            return reject(new Error('节点删除失败'));
        }, 2000);
    });
};

export default function () {
    let [selectedId, setSelectedId] = useState(null);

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
        <div>
            <div style={{ display: 'inline-block', width: '230px', verticalAlign: 'top' }}>
                <Tree
                    search
                    searchPlaceholder="搜索人群分组"
                    list={treeDataList}
                    contextMenu
                    maxLevel={3}
                    actions={{
                        create: function (node) {
                            return createSegmentGroup(node).then(newNode => {
                                console.log(newNode);
                                return Object.assign({}, { parentId: 'ALL' }, newNode);
                            });
                        },
                        update: function (node) {
                            return updateSegmentGroup(node).then(updatedNode => {
                                return updatedNode;
                            });
                        },
                        delete: function (node) {
                            return deleteSegmentGroup(node);
                        }
                    }}
                ></Tree>
            </div>
        </div>
    );
}
`,
    CustomContextMenu: `
import React, { Component, useState, useEffect } from 'react';

import { Dialog, Input, Button } from 'xhm-ui';

import './style.scss';

const CustomContextMenu = function (props) {
    let [editMode, setEditMode] = useState(false);
    let [editName, setEditName] = useState(props.name);

    let [dialogAction, setDialogAction] = useState();
    let [newNodeName, setNewNodeName] = useState('');

    let service = props.service;
    let getParentName = function () {
        let parentName = '--';
        if (props.parentId && service && service.getData) {
            let parentData = service.getData(props.parentId);
            parentData && parentData.name && (parentName = parentData.name);
        }
        return parentName;
    };

    let editNameIptBlur = function () {
        setTimeout(function () {
            setEditMode(false);
        }, 200);
    };

    let updateName = function () {
        // debugger
        Promise.resolve(props.updateNode && props.updateNode({ name: editName })).then(() =>
            setEditMode(false)
        );
    };

    let addNewNode = function () {
        return Promise.resolve(
            newNodeName && props.addNode && props.addNode({ name: newNodeName })
        );
    };

    let deleteNode = function () {
        return Promise.resolve(props.deleteNode && props.deleteNode(props.id));
    };

    return (
        <div className="tree-operator-menu">
            <div className="detail-panel">
                <div className="detail-row">
                    <span className="detail-label">ID:</span>
                    <span className="detail-content">{props.id}</span>
                </div>
                <div className="detail-row">
                    <span className="detail-label">名称:</span>
                    {!editMode && (
                        <span
                            className="detail-content"
                            style={{ color: '#1890ff', cursor: 'pointer' }}
                            onClick={function () {
                                setEditMode(true);
                                setEditName(props.name);
                            }}
                        >
                            {props.name}
                        </span>
                    )}
                    {editMode && (
                        <span className="detail-content">
                            <Input autoFocus value={editName} onChange={setEditName}></Input>
                            <span
                                className="iconfont cuicon-Submission"
                                style={{ paddingLeft: '4px', cursor: 'pointer' }}
                                onClick={updateName}
                            ></span>
                            <span
                                className="iconfont cuicon-cancel"
                                style={{ paddingLeft: '4px', cursor: 'pointer' }}
                                onClick={function () {
                                    setEditMode(false);
                                }}
                            ></span>
                        </span>
                    )}
                </div>
                <div className="detail-row">
                    <span className="detail-label">人群数量:</span>
                    <span className="detail-content">{props.segmentCount}</span>
                </div>
                <div className="detail-row">
                    <span className="detail-label">所属分组:</span>
                    <span className="detail-content">{getParentName()}</span>
                </div>
                <div className="detail-row">
                    <span className="detail-label">子分组:</span>
                    <span className="detail-content">
                        <span>{props.children && props.children.length}</span>
                    </span>
                </div>
            </div>
            <div className="detail-operator" style={{ textAlign: 'right', paddingBottom: '4px' }}>
                <Button
                    size="tiny"
                    onClick={function () {
                        setDialogAction('CREATE');
                    }}
                >
                    新建子分组
                </Button>
                <Button
                    type="text"
                    onClick={function () {
                        setDialogAction('DELETE');
                    }}
                    size="tiny"
                    style={{ color: 'red' }}
                >
                    删除分组
                </Button>
            </div>
            <Dialog
                toggle={dialogAction === 'CREATE'}
                title="新建子分组"
                onClosed={function () {
                    setDialogAction(null);
                }}
                onConfirm={addNewNode}
                confirmEnable={!!newNodeName}
            >
                <div>
                    <Input
                        placeholder="输入名称"
                        value={newNodeName}
                        onChange={setNewNodeName}
                        style={{ width: '100%' }}
                    />
                </div>
            </Dialog>
            <Dialog
                toggle={dialogAction === 'DELETE'}
                title="删除分组"
                onClosed={function () {
                    setDialogAction(null);
                }}
                onConfirm={deleteNode}
            >
                <div>请确认是否删除分组“{props.name}”</div>
            </Dialog>
        </div>
    );
};

export default CustomContextMenu;

`,
    contextMenuDemo5: `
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
            name: 'Auto_SegG_now_date',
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
                                instanceOf: 'Function(Object: 新节点信息)',
                                info: '当前节点下提交创建新节点的动作， 参数举例：addNode({ name: '新节点名称', ... })'
                            },
                            {
                                name: 'updateNode',
                                instanceOf: 'Function(Object: 节点更新信息)',
                                info: '提交更新当前节点的动作， updateNode({ name: '新节点名称', ... })'
                            },
                            {
                                name: 'deleteNode',
                                instanceOf: 'Function',
                                info: '提交删除当前节点的动作'
                            },
                            {
                                name: 'service',
                                instanceOf: 'TreeCoreService',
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
`,
    checkableTreeDemo: `
    import React, { Component, useState, useMemo, useEffect } from 'react';

    import { Tree, CheckableTree, Piece, Input } from 'xhm-ui';

    const MakeDataList = function () {
        let list = [
            {
                id: 0,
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

        useEffect(function () {
            treeInstance && treeInstance.search && treeInstance.search(predicate);
        }, [predicate]);

        let treeDataList = useMemo(MakeDataList, []);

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

`,
    checkableTreeStrictlyDemo: `
import React, { Component, useState, useMemo } from 'react';

import { CheckableTree, Piece } from 'xhm-ui';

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
    let [checkedIds, setCheckedIds] = useState([]);

    let treeDataList = useMemo(MakeDataList, []);

    let unCheckNode = function (nodeId) {
        let newCheckedIds = [].concat(checkedIds);
        newCheckedIds.remove(nodeId);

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
        }
        return null;
    };

    return (
        <div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <CheckableTree
                    checkStrictly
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

`,
    bulkDemo: `
import React, { Component, useState, useMemo } from 'react';

import { CheckableTree, Piece } from 'xhm-ui';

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
    let [checkedIds, setCheckedIds] = useState([]);

    let treeDataList = useMemo(MakeDataList, []);

    let unCheckNode = function (nodeId) {
        let newCheckedIds = [].concat(checkedIds);
        newCheckedIds.remove(nodeId);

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
        }
        return null;
    };

    return (
        <div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <CheckableTree
                    bulk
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

`,
    draggableTreeDemo: `
import React, { Component, useState, useMemo } from 'react';

import { DraggableTree } from 'xhm-ui';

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
    let treeDataList = useMemo(MakeDataList, []);

    return (
        <div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <DraggableTree list={treeDataList}></DraggableTree>
            </div>
        </div>
    );
}
`,
    draggableTreeEventsDemo: `
import React, { Component, useState, useMemo } from 'react';

import { DraggableTree } from 'xhm-ui';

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

const postionNameMap = {
    before: '之前',
    after: '之后',
    inner: '之内'
};

export default function () {
    let treeDataList = useMemo(MakeDataList, []);
    let [dragStatus, setDragStatus] = useState(null);
    let [dropStatus, setDropStatus] = useState(null);

    return (
        <div>
            <div style={{ display: 'inline-block', width: '300px', verticalAlign: 'top' }}>
                <DraggableTree
                    list={treeDataList}
                    onDragStart={function (node) {
                        setDragStatus({ status: '拖拽开始', node: node });
                    }}
                    onDragEnd={function (node) {
                        setDragStatus({ status: '拖拽结束', node: node });
                    }}
                    onDrop={function (dropEvent) {
                        setDropStatus(dropEvent);
                    }}
                ></DraggableTree>
            </div>
            <div style={{ display: 'inline-block', width: '200px', verticalAlign: 'top' }}>
                {dragStatus && (
                    <div>
                        <div>
                            当前： <span className="content-important">{dragStatus.status}</span>
                        </div>
                        <div>
                            节点：{' '}
                            <span className="content-important">
                                {dragStatus.node && dragStatus.node.name}
                            </span>
                        </div>
                    </div>
                )}
                {dropStatus && (
                    <div style={{ marginTop: '30px' }}>
                        <div>
                            拖拽节点{' '}
                            <span className="content-important">{dropStatus.dragNode.name}</span>
                            <br />
                            放置于节点{' '}
                            <span className="content-important">{dropStatus.dropNode.name}</span>
                            <br />
                            位置
                            <span className="content-important" style={{ color: 'green' }}>
                                {postionNameMap[dropStatus.dropPostion]}
                            </span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

`,
    contextMenuOperationEnableDemo: `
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

`,
    asyncAppendDemo: `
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
            let newId = Utils.makeRandomID(\`ND_\$\{i\}\`);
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
`, 'hugeDataListDemo': `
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

`
};
