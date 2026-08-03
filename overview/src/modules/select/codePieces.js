const demo1 = `
import React, { useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            value: 'boboChicken',
            label: '钵钵鸡',
            disabled: true
        },
        {
            value: 'fish',
            label: '烤鱼'
        },
        {
            value: 'hot',
            label: '火锅'
        },
        {
            value: 'noodle',
            label: '面条'
        },
        {
            value: 'rice',
            label: '扬州炒饭'
        }
    ];
};

export default function (props) {
    const options = MakeDataList();

    let [dinner, setDinner] = useState();
    let [ selectedDinner, setSelectedDinner ] = useState();
    let [toggle, setToggle] = useState(false);

    let changeDinner = function (value, dinnerData) {
        setDinner(value);
        setSelectedDinner(dinnerData);
    };

    let 今晚吃什么 = selectedDinner ? selectedDinner.label : '待定';

    return (
        <div>
            <Select
                placeholder="XHM&DHL"
                value={dinner}
                options={options}
                onChange={changeDinner}
                style={{ width: '300px' }}
                popupClassName="custom-popup-classname"
                toggle={toggle}
                onVisibleChange={setToggle}
            ></Select>
            <span>
                今晚吃什么: {今晚吃什么} {toggle ? '开' : '关'}
            </span>
        </div>
    );
}

`;

const valueDemo = `
import React, { Component, useState } from 'react';

import { Button, SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            value: 'boboChicken',
            name: '钵钵鸡'
        },
        {
            value: 'fish',
            name: '烤鱼'
        },
        {
            value: 'hot',
            name: '火锅'
        },
        {
            value: 'noodle',
            name: '面条'
        },
        {
            value: 'rice',
            name: '扬州炒饭'
        }
    ];
};

export default function (props) {
    const options = MakeDataList();

    let [dinner, setDinner] = useState('fish');

    let selectedDinner = options.find(function (opt) {
        return opt.value === dinner;
    });
    let 今晚吃什么 = selectedDinner ? selectedDinner.name : '待定';

    return (
        <div>
            <div style={{ margin: '4px -4px' }}>
                {options &&
                    options.map(opt => (
                        <Button
                            size="tiny"
                            key={opt.value}
                            onClick={function () {
                                setDinner(opt.value);
                            }}
                        >
                            {opt.name}
                        </Button>
                    ))}
            </div>
            <Select value={dinner} options={options} onChange={setDinner}></Select>
            <span>今晚吃什么: {今晚吃什么}</span>
        </div>
    );
}

`;

const disabledDemo = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            value: 'boboChicken',
            label: '钵钵鸡',
            disabled: true
        },
        {
            value: 0,
            label: '烤鱼'
        },
        {
            value: 'hot',
            label: '火锅',
            disabled: true
        },
        {
            value: 'noodle',
            label: '面条'
        },
        {
            value: 'rice',
            label: '扬州炒饭'
        }
    ];
};

export default function (props) {
    const options = MakeDataList();

    let [dinner, setDinner] = useState();
    let [ selectedDinner, setSelectedDinner ] = useState();
    let [toggle, setToggle] = useState(false);

    let changeDinner = function (value, dinnerData) {
        setDinner(value);
        setSelectedDinner(dinnerData);
    };

    let 今晚吃什么 = selectedDinner ? selectedDinner.label : '待定';

    return (
        <>
        <div>
            <span style={{ fontSize: '13px', marginRight: '10px' }}> 整体禁用： </span>
            <Select
                value={dinner}
                options={options}
                onChange={changeDinner}
                popupClassName="custom-popup-classname"
                disabled
            ></Select>
        </div>
        <div>
            <span style={{ fontSize: '13px', marginRight: '10px' }}> 选项禁用： </span>
            <Select
                value={dinner}
                options={options}
                onChange={changeDinner}
                popupClassName="custom-popup-classname"
            ></Select>
        </div>
        </>
    );
}
`;

const demo2 = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    return ['钵钵鸡', '烤鱼', '火锅', '面条', '扬州炒饭'];
};

export default function (props) {
    let [dinner, setDinner] = useState();

    let 今晚吃什么 = dinner || '待定';

    return (
        <div>
            <Select options={MakeDataList()} value={dinner} onChange={setDinner}></Select>
            <span>今晚吃什么: {今晚吃什么}</span>
        </div>
    );
}
`;

const demo3 = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

import { MakeSegmentGroupList } from './data';

const MakeDataList = function () {
    return [
        {
            value: 'boboChicken',
            name: '钵钵鸡'
        },
        {
            value: 'fish',
            name: '烤鱼'
        },
        {
            value: 'hot',
            name: '火锅'
        },
        {
            value: 'noodle',
            name: '面条'
        },
        {
            value: 'rice',
            name: '扬州炒饭'
        }
    ];
};

const SegmentGroups = MakeSegmentGroupList();

export default function (props) {
    const options = SegmentGroups;

    let [groups, setGroups] = useState([]);

    let selectedGroups = options.filter(function (opt) {
        return groups.indexOf(opt.id) > -1;
    }); //.name;
    let selectedGroupNames =
        selectedGroups && selectedGroups.length > 0
            ? selectedGroups.map(d => d.name).join(' , ')
            : '';

    return (
        <div>
            <Select multi value={groups} options={options} onChange={setGroups}></Select>
            <span>选中人群分组: {selectedGroupNames}</span>
        </div>
    );
}

`;

const data = `
export const MakeSegmentGroupList = function () {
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
            name: 'Auto_SegG_\${now_date}',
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

`;

const demo4 = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

import { MakeSegmentGroupList } from './data';

const SegmentGroups = MakeSegmentGroupList();

export default function (props) {
    const options = SegmentGroups;

    let [groups, setGroups] = useState([]);

    let selectedGroups = options.filter(function (opt) {
        return groups.indexOf(opt.id) > -1;
    });
    let selectedGroupNames =
        selectedGroups && selectedGroups.length > 0
            ? selectedGroups.map(d => d.name).join(' , ')
            : '';

    return (
        <div>
            <Select
                multi
                checkStrictly
                value={groups}
                options={options}
                onChange={setGroups}
            ></Select>
            <span>选中人群分组: {selectedGroupNames}</span>
        </div>
    );
}
`;

const demo5 = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

import { MakeSegmentGroupList } from './data';

const SegmentGroups = MakeSegmentGroupList();

export default function (props) {
    const options = SegmentGroups;

    let [groups, setGroups] = useState([]);

    let selectedGroups = options.filter(function (opt) {
        return groups.indexOf(opt.id) > -1;
    });
    let selectedGroupNames =
        selectedGroups && selectedGroups.length > 0
            ? selectedGroups.map(d => d.name).join(' , ')
            : '';

    return (
        <div>
            <Select
                multi
                checkStrictly
                bulk
                value={groups}
                options={options}
                onChange={setGroups}
            ></Select>
            <span>选中人群分组: {selectedGroupNames}</span>
        </div>
    );
}
`;

const iconDemo = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            value: 'segment',
            name: '人群交并差',
            icon: 'cuicon-crowd'
        },
        {
            value: 'attr',
            name: '标签/属性',
            icon: 'cuicon-folder1'
        },
        {
            value: 'action',
            name: '行为模型',
            icon: 'cuicon-calendar'
        },
        {
            value: 'objectRelation',
            name: '对象关系',
            icon: 'cuicon-rubbish'
        },
        {
            value: 'sql',
            name: 'SQL执行',
            icon: 'cuicon-code'
        },
        {
            value: 'other',
            name: '其他方式'
        },
        {
            value: 'waiting',
            name: '敬请期待'
        }
    ];
};

export default function (props) {
    const options = MakeDataList();

    let [value, setValue] = useState();

    let selectedValue = options.find(function (opt) {
        return opt.value === value;
    });
    let name = selectedValue ? selectedValue.name : '待定';

    return (
        <div>
            <Select
                value={value}
                options={options}
                onChange={setValue}
                icon={'cuicon-night'}
            ></Select>
            <span>人群构建方式: {name}</span>
        </div>
    );
}

`;

const treeDemo = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeSegmentGroupList = function () {
    return [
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
            name: 'Auto_SegG_\${now_date}',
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
};

export default function (props) {
    let [segmentGroupId, setSegmentGroupId] = useState();

    return (
        <div>
            <Select
                value={segmentGroupId}
                options={MakeSegmentGroupList()}
                onChange={setSegmentGroupId}
                style={{ width: '220px' }}
            ></Select>
            <span>选中人群分组ID: {segmentGroupId}</span>
        </div>
    );
}
`;

const searchDemo = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

import { MakeSegmentGroupList } from './data';

const SegmentGroups = MakeSegmentGroupList();

export default function (props) {
    const options = SegmentGroups;

    let [groups, setGroups] = useState([]);

    let selectedGroups = options.filter(function (opt) {
        return groups.indexOf(opt.id) > -1;
    });
    let selectedGroupNames =
        selectedGroups && selectedGroups.length > 0
            ? selectedGroups.map(d => d.name).join(' , ')
            : '';

    return (
        <div>
            <Select search value={groups} options={options} onChange={setGroups}></Select>
            <span>选中人群分组: {selectedGroupNames}</span>
        </div>
    );
}

`;

const suffixIconDemo = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            value: 'boboChicken',
            name: '钵钵鸡'
        },
        {
            value: 'fish',
            name: '烤鱼'
        },
        {
            value: 'hot',
            name: '火锅'
        },
        {
            value: 'noodle',
            name: '面条'
        },
        {
            value: 'rice',
            name: '扬州炒饭'
        }
    ];
};

export default function (props) {
    const options = MakeDataList();

    // let [ dinner, setDinner ] = useState(options[0].value);
    let [dinner, setDinner] = useState();

    let selectedDinner = options.find(function (opt) {
        return opt.value === dinner;
    }); //.name;
    let 今晚吃什么 = selectedDinner ? selectedDinner.name : '待定';

    return (
        <div>
        <div>
            <Select
                value={dinner}
                options={options}
                onChange={setDinner}
                suffixIcon={'cuicon-expand'}
            ></Select>
            <span>今晚吃什么: {今晚吃什么}</span>
        </div>
        <div>
            <Select
                value={dinner}
                options={options}
                onChange={setDinner}
                suffixIcon={
                    <span className="icon-drop iconfont cuicon-expand"></span>
                }
            ></Select>
            <span>今晚吃什么: {今晚吃什么}</span>
        </div>
        <div>
            <Select
                value={dinner}
                options={options}
                onChange={setDinner}
                suffixIcon={
                    function () { return <span className="icon-drop iconfont cuicon-expand"></span>; }
                }
            ></Select>
            <span>今晚吃什么: {今晚吃什么}</span>
        </div>
        </div>
    );
}

`;

const loadingDemo = `
import React, { useState, useEffect } from 'react';

import { SuperSelect as Select, Utils } from 'xhm-ui';

import { MakeSegmentGroupList } from './data';

const findArrayValue = Utils.findArrayValue;

export default function (props) {
    let [loading, setLoading] = useState(false);

    let [segmentGroupId, setSegmentGroupId] = useState(null);
    let [segmentGroupList, setSegmentGroupList] = useState([]);

    useEffect(function () {
        setLoading(true);

        setTimeout(function () {
            setSegmentGroupList(MakeSegmentGroupList());
            setLoading(false);
        }, 3000);
    }, []);

    return (
        <div>
            <Select
                loading={loading}
                options={segmentGroupList}
                value={segmentGroupId}
                onChange={function (value) {
                    setSegmentGroupId(value);
                }}
            ></Select>
            <div>
                选中人群分组名称： {findArrayValue(MakeSegmentGroupList(), segmentGroupId, 'name')}
            </div>
        </div>
    );
}
`;

const toggleDemo = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select, Button } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {
            value: 'segment',
            label: '人群交并差'
        },
        {
            value: 'action',
            label: '行为规则'
        }
    ];
};

export default function (props) {
    const options = MakeDataList();

    let [value, setValue] = useState();
    let [toggle, setToggle] = useState(false);

    let selectedOption = options.find(opt => (opt.value == value));

    return (
        <div>
            <Select
                placeholder="请选择构建方式"
                value={value}
                options={options}
                onChange={setValue}
                popupClassName="custom-popup-classname"
                toggle={toggle}
                onVisibleChange={setToggle}
            ></Select>
            <span>
                <Button onClick={function () { setToggle(true); }}>{ toggle ? '已开启' : '开启'}</Button>
            </span>
            <span>
                { selectedOption && <span style={{ marginLeft: '10px' }} onClick={function () { setToggle(true); }}>构建方式选用:  {selectedOption.label}</span> }
            </span>
        </div>
    );
}
`;


const demo6 = `
import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

const Option = Select.Option;

export default function (props) {
    let [ themePrimaryColor, setThemePrimaryColor ] = useState('rgb(0, 0, 0)');

    useEffect(function () {
        Utils.deployTheme({ 'primary-color': themePrimaryColor });
    }, [ themePrimaryColor ]);

    return (
        <Select
            placeholder="请选择主题色"
            value={themePrimaryColor}
            onChange={setThemePrimaryColor}
        >
            <Option value="red">RED</Option>
            <Option value="gold">GOLD</Option>
            <Option value="dodgerblue">BLUE</Option>
            <Option value="rgb(0, 0, 0)">BLACK</Option>
            <Option value="rgb(43, 149, 179)">rgb(43, 149, 179)</Option>
            <Option value="rgb(227, 174, 0)">百威黄</Option>
        </Select>
    );
}
`;

const demo7 = `
import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

const Option = Select.Option;

export default function (props) {
    let [ themePrimaryColor, setThemePrimaryColor ] = useState('rgb(0, 0, 0)');

    useEffect(function () {
        Utils.deployTheme({ 'primary-color': themePrimaryColor });
    }, [ themePrimaryColor ]);

    return (
        <Select
            placeholder="请选择主题色"
            value={themePrimaryColor}
            onChange={setThemePrimaryColor}
        >
            <Option>darkviolet</Option>
            <Option>slateblue</Option>
            <Option>#f08080</Option>
            <Option>dodgerblue</Option>
            <Option>rgb(43, 149, 179)</Option>
            <Option>#1790E4</Option>
            <Option>gold</Option>
            <Option>darkorange</Option>
            <Option>rgb(0, 0, 0)</Option>
        </Select>
    );
}

`;

const demo8 = `
import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

const Option = Select.Option;

const themeColors = [{
    value: 'red', label: 'RED',
}, {
    value: 'gold', label: 'GOLD',
}, {
    value: 'dodgerblue', label: 'BLUE',
}, {
    value: 'black', label: 'BLACK',
}, {
    value: 'rgb(43, 149, 179)', label: 'rgb(43, 149, 179)',
}, {
    value: 'rgb(227, 174, 0)', label: '百威黄',
}];

export default function (props) {
    let [ themePrimaryColor, setThemePrimaryColor ] = useState('rgb(0, 0, 0)');

    useEffect(function () {
        Utils.deployTheme({ 'primary-color': themePrimaryColor });
    }, [ themePrimaryColor ]);

    return (
        <Select
            placeholder="请选择主题色"
            value={themePrimaryColor}
            onChange={setThemePrimaryColor}
        >
            {
                themeColors.map(themeColor => (
                    <Option value={themeColor.value}>{themeColor.label}</Option>
                ))
            }
        </Select>
    );
}
`;

const demo9 = `
import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

export default function (props) {
    let [ themePrimaryColor, setThemePrimaryColor ] = useState('rgb(0, 0, 0)');

    useEffect(function () {
        Utils.deployTheme({ 'primary-color': themePrimaryColor });
    }, [ themePrimaryColor ]);

    return (
        <Select
            placeholder="请选择主题色"
            value={themePrimaryColor}
            onChange={setThemePrimaryColor}
        >
            <Select.OptGroup label="HEX">
            {
                [
                    '#f08080',
                    '#1790E4'
                ].map(color => (
                    <Select.Option value={color}><span style={{color: color}}>{color}</span></Select.Option>
                ))
            }
            </Select.OptGroup>
            <Select.OptGroup label="Color Name">
            {
                [
                    'darkviolet',
                    'slateblue',
                    'dodgerblue',
                    'turquoise',
                    'gold',
                    'darkorange'
                ].map(color => (
                    <Select.Option value={color}><span style={{color: color}}>{color}</span></Select.Option>
                ))
            }
            </Select.OptGroup>
            <Select.OptGroup label="RGB">
            {
                [
                    'rgb(43, 149, 179)',
                    'rgb(0, 0, 0)'
                ].map(color => (
                    <Select.Option value={color}><span style={{color: color}}>{color}</span></Select.Option>
                ))
            }
            </Select.OptGroup>
        </Select>
    );
}

`;

const demo10 = `
import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

export default function (props) {
    let [ themePrimaryColor, setThemePrimaryColor ] = useState('rgb(0, 0, 0)');

    useEffect(function () {
        Utils.deployTheme({ 'primary-color': themePrimaryColor });
    }, [ themePrimaryColor ]);

    return (
        <Select
            search
            placeholder="请选择主题色"
            value={themePrimaryColor}
            onChange={setThemePrimaryColor}
        >
            <Select.OptGroup label="HEX">
            {
                [
                    '#f08080',
                    '#1790E4'
                ].map(color => (
                    <Select.Option value={color}><span style={{color: color}}>{color}</span></Select.Option>
                ))
            }
            </Select.OptGroup>
            <Select.OptGroup label="Color Name">
            {
                [
                    'darkviolet',
                    'slateblue',
                    'dodgerblue',
                    'turquoise',
                    'gold',
                    'darkorange'
                ].map(color => (
                    <Select.Option value={color}><span style={{color: color}}>{color}</span></Select.Option>
                ))
            }
            </Select.OptGroup>
            <Select.OptGroup label="RGB">
            {
                [
                    'rgb(43, 149, 179)',
                    'rgb(0, 0, 0)'
                ].map(color => (
                    <Select.Option value={color}><span style={{color: color}}>{color}</span></Select.Option>
                ))
            }
            </Select.OptGroup>
        </Select>
    );
}
`;

const demo11 = `
import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

export default function (props) {
    let [ selectedFoods, setSelectedFoods ] = useState([]);
    let [ foods, setFoods ] = useState([
        { value: 'hotPot-hotPot-hotPot', name: 'hotPot-hotPot-hotPot' },
        { value: 'hotPot', name: 'hotPot' },
        { value: 'boboChicken-boboChicken-boboChicken-boboChicken', name: 'boboChicken-boboChicken-boboChicken-boboChicken' },
        { value: 'fish', name: 'fish' },
        { value: 'milk', label: 'milk' },
        { value: 'milk2', label: 'milk2' },
        { value: 'milk3', label: 'milk3' },
        { value: 'milk4', label: 'milk4' },
        { value: 'milk5', label: 'milk5' },
    ]);

    return (
        <Select
            search
            multi
            value={selectedFoods}
            onChange={setSelectedFoods}
        >
            { foods.map(food => (
                <Select.Option value={food.value}>{food.name || food.label}</Select.Option>
            )) }
        </Select>
    );
}

`;

const demo12 = `
import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

export default function (props) {
    let [ selectedFoods, setSelectedFoods ] = useState([]);
    let [ foods, setFoods ] = useState([
        { value: 'hotPot-hotPot-hotPot', name: 'hotPot-hotPot-hotPot' },
        { value: 'hotPot', name: 'hotPot', disabled: true },
        { value: 'boboChicken-boboChicken-boboChicken-boboChicken', name: 'boboChicken-boboChicken-boboChicken-boboChicken' },
        { value: 'fish', name: 'fish' },
        { value: 'milk', label: 'milk' },
        { value: 'milk2', label: 'milk2' },
        { value: 'milk3', label: 'milk3', disabled: true },
        { value: 'milk4', label: 'milk4', disabled: true },
        { value: 'milk5', label: 'milk5' },
    ]);

    return (
        <>
        <div>
            <span style={{ fontSize: '13px', marginRight: '10px' }}> 整体禁用： </span>
            <Select
                search
                multi
                disabled
                value={selectedFoods}
                onChange={setSelectedFoods}
            >
                { foods.map(food => (
                    <Select.Option value={food.value}>{food.name || food.label}</Select.Option>
                )) }
            </Select>
        </div>
        <div>
            <span style={{ fontSize: '13px', marginRight: '10px' }}> 选项禁用： </span>
            <Select
                search
                multi
                value={selectedFoods}
                onChange={setSelectedFoods}
            >
                { foods.map(food => (
                    <Select.Option value={food.value} disabled={food.disabled}>{food.name || food.label}</Select.Option>
                )) }
            </Select>
        </div>
        </>
    );
}

`;

const demo13 = `
import React, { useState } from 'react';

import { SuperSelect as Select } from 'xhm-ui';

const MakeSegmentGroupList = function () {
    return [
        {
            value: 'boboChicken',
            label: '钵钵鸡'
        },
        {
            value: 0,
            label: '烤鱼'
        },
        {
            value: 'hot',
            label: '火锅'
        },
        {
            value: 'noodle',
            label: '面条'
        },
        {
            value: 'rice',
            label: '扬州炒饭'
        }
    ];
};

export default function TagSelectDemo() {
    const [segmentGroupIds, setSegmentGroupIds] = useState(['boboChicken', 'rice']);

    return (
        <div>
            <Select
                value={segmentGroupIds}
                options={MakeSegmentGroupList()}
                onChange={setSegmentGroupIds}
                multi
                mode="tag"
                style={{ width: '300px' }}
            ></Select>
            <div>当前值：{segmentGroupIds.join(', ') || '暂无'}</div>
        </div>
    );
}

`;

const demo14 = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select, Utils } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {"id":10,"name":"浏览下单","objectName":"下单买家"},
        {"id":11,"name":"交易模型","objectName":"注册会员"},
        {"id":15,"name":"消费者模型","objectName":"消费者v3"},
        {"id":33,"name":"京东会员","objectName":"注册会员"},
        {"id":35,"name":"拼多多会员","objectName":"注册会员"}
    ];
};

const options = MakeDataList();

export default function (props) {
    let [action, setAction] = useState();

    let primaryColor = Utils.getThemeColors('primary-color');

    let selectedAction = options.find(function (opt) {
        return action && (action == opt.id)
    }); //.name;

    return (
        <div>
            <Select
                value={action} options={options} onChange={setAction}
                style={{ width: '300px' }}
                customRenderer={{
                    selectedValue: function (defaultComponent, dataSourceList) {
                        return selectedAction ? <>
                            {selectedAction.objectName && <span style={{ padding: '10px 4px', background: '#F3F6FB', borderRadius: '2px', marginRight: '4px', color: primaryColor }}>{selectedAction.objectName}</span>}
                            {defaultComponent}
                        </> : null
                    }
                }}
            ></Select>
        </div>
    );
}

`;

const demo15JS = `
import React, { Component, useState } from 'react';

import { DropDownV2 as Dropdown, SuperSelect as Select, CheckboxGroup, Utils, Input, Tree, HilightTextWrapper } from 'xhm-ui';
const Option = Select.Option;

import subjectList from './demo.json';

const options = subjectList;
let actionList = [];
subjectList.forEach(subject => (actionList = actionList.concat(subject.actionList)));
let objectList = [];
actionList.forEach(action => {
    action.objectId = action.objectId || action.mergeObjectId;
    !(objectList.find(obj => obj.value == (action.objectId || action.mergeObjectId))) && objectList.push({ value: (action.objectId || action.mergeObjectId), name: action.objectName });
});

let subjectTreeList = [{ id: 'ALL', name: '全部', expanded: true, expandAble: false, icon: 'cuicon-folder1' }].concat(subjectList.map(subject => ({
    id: subject.id, name: subject.name, parentId: subject.parentId || 'ALL'
})));

export default function (props) {
    let [subjectId, setSubjectId] = useState('ALL');
    let [subjectKeyword, setSubjectKeyword] = useState();
    let [subjectKeywordToggle, setSubjectKeywordToggle] = useState(false);

    let [action, setAction] = useState();
    let [actionKeyword, setActionKeyword] = useState();
    let [filterObjectIds, setFilterObjectIds] = useState(objectList.map(o => o.value));
    let [actionKeywordToggle, setActionKeywordToggle] = useState(false);

    let primaryColor = Utils.getThemeColors('primary-color');

    let selectedAction = actionList.find(function (opt) {
        return action && (action == opt.id)
    }); //.name;

    let getActionVisible = function (action) {
        return (filterObjectIds.indexOf(action.objectId) > -1)
            && (!actionKeyword || (action.name.indexOf(actionKeyword) > -1) || (action.objectName.indexOf(actionKeyword) > -1))
            && (!subjectId || (subjectId == 'ALL') || (action.subjectId == subjectId));
    }

    return (
        <>
        {/*<div>
            <Select
                options={actionList}
                value={action} onChange={setAction}
                style={{ width: '300px' }}
                customRenderer={{
                    selectedValue: function (defaultComponent, dataSourceList) {
                        return selectedAction ? <>
                            {selectedAction.objectName && <span style={{ padding: '10px 4px', background: '#F3F6FB', borderRadius: '2px', marginRight: '4px', color: primaryColor }}>{selectedAction.subjectName + " -- " + selectedAction.objectName}</span>}
                            {defaultComponent}
                        </> : null
                    }
                }}
            />
        </div>*/}
        <div>
            <Select
                value={action} onChange={setAction}
                style={{ width: '300px' }}
                inheritWidth={false}
                customRenderer={{
                    selectedValue: function (defaultComponent, dataSourceList) {
                        return selectedAction ? <>
                            {selectedAction.objectName && <span style={{ padding: '10px 4px', background: '#F3F6FB', borderRadius: '2px', marginRight: '4px', color: primaryColor }}>{selectedAction.objectName}</span>}
                            {defaultComponent}
                        </> : null
                    }
                }}
            >
                <div className="custom-selector-drop-panel" style={{ width: '448px', display: 'flex', justifyContent: 'space-between' }}>
                    <div style={{ width: '50%', padding: '4px 0' }}>
                        <div className="subject-filter-header" style={{ lineHeight: '18px', padding: '8px 16px', position: 'relative' }}>
                            <span style={{paddingRight: '6px'}}>互动主题</span>
                            <Input placeholder="请输入关键字..." value={subjectKeyword} onChange={setSubjectKeyword} onBlur={() => setSubjectKeywordToggle(false)} style={{ width: '130px', display: subjectKeywordToggle || subjectKeyword ? '' : 'none' }}/>
                            <span className="search-action-icon iconfont cuicon-search" onClick={() => setSubjectKeywordToggle(true)} style={{ display: subjectKeywordToggle || subjectKeyword ? 'none' : 'block' }}></span>
                        </div>
                        <Tree
                            search={false}
                            searchPlaceholder="搜索互动主题"
                            keyword={subjectKeyword}
                            list={subjectTreeList}
                            selectedId={subjectId}
                            onSelect={node => node && setSubjectId(node.id)}
                        />
                    </div>
                    <div style={{ width: '50%', padding: '4px 0' }}>
                        <div className="action-filter-header" style={{ lineHeight: '18px', padding: '8px 16px', position: 'relative' }}>
                            <span style={{paddingRight: '6px'}}>行为</span>
                            <Input placeholder="请输入关键字..." value={actionKeyword} onChange={setActionKeyword} onBlur={() => setActionKeywordToggle(false)} style={{ width: '140px', display: actionKeywordToggle || actionKeyword ? '' : 'none' }}/>
                            <span className="search-action-icon iconfont cuicon-search" onClick={() => setActionKeywordToggle(true)} style={{ display: actionKeywordToggle || actionKeyword ? 'none' : 'block' }}></span>
                            <Dropdown trigger={['click']}>
                                <span className="filter-obj-icon iconfont cuicon-linearfilter"></span>
                                <div className="object-filter-checkboxgroup-wrapper" style={{ padding: '4px 16px', background: '#FFF', boxShadow: '0 1px 6px rgba(0, 0, 0, 0.2)' }}>
                                    <div><CheckboxGroup options={objectList} value={filterObjectIds} onChange={setFilterObjectIds} /></div>
                                </div>
                            </Dropdown>
                        </div>
                        {
                            subjectList.map((subject, idx) => (
                                <div key={idx}>
                                    {/*<div>{subject.name}</div>*/}
                                    <div>
                                    {
                                        subject.actionList.map(action => (
                                            <div style={{ display: getActionVisible(action) ? 'block' : 'none' }}>
                                                <Option key={action.id} value={action.id}>
                                                    <HilightTextWrapper keyword={actionKeyword}>{action.name}</HilightTextWrapper>
                                                    <span className="object-name-wrapper"><HilightTextWrapper keyword={actionKeyword}>{action.objectName}</HilightTextWrapper></span>
                                                </Option>
                                            </div>
                                        ))
                                    }
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </Select>
        </div>
        </>
    );
}

`;

const demo15 = {
    demoJs: demo15JS,
    demoJson: `
    [
    {
        "id": 13,
        "name": "行为事件",
        "subjectId": 13,
        "subjectName": "行为事件",
        "actionList": [
            {
                "keyword": null,
                "createdBy": "saijie.qiu",
                "createdDt": "2023-08-07 16:19:19",
                "updatedBy": null,
                "updatedDt": null,
                "version": null,
                "subjectName": "行为事件",
                "lastExecutionDatetime": null,
                "lastSegmentDatetime": null,
                "lineStatusName": "已上线",
                "relyStatusName": "正常",
                "dimensionList": null,
                "metricList": null,
                "metricPage": null,
                "id": 10,
                "viewId": null,
                "mergeObjectId": 0,
                "objectId": 2,
                "objectName": "下单买家",
                "subjectId": 13,
                "name": "浏览下单",
                "projectId": "prj_855142fde7294baf8cddf3817580734f",
                "projectName": null,
                "modelId": "6",
                "modelName": "交易模型",
                "ccid": null,
                "ccidName": null,
                "actDimensionId": null,
                "actDimensionIdName": null,
                "actDimensionValueId": null,
                "actDimensionValueName": null,
                "lineStatus": 1,
                "recordStatus": null,
                "relyStatus": 1,
                "comment": null,
                "businessId": null,
                "remarks": null,
                "modelType": "00",
                "objectIdMapping": [
                    {
                        "objectIdId": 1002,
                        "dimensionId": "38"
                    }
                ],
                "viewIds": null,
                "mergeObjectIds": null,
                "dimensionDefine": null,
                "type": null,
                "onlyObjectCreateModel": false,
                "refUsages": [
                    "10",
                    "11",
                    "12"
                ],
                "refUsage": "10,11,12",
                "availableInAudience": true,
                "availableInExplorer": true,
                "unitId": null,
                "availableInView": true,
                "mergeObjectRefObjectIds": null,
                "actionId": 10,
                "actionName": "浏览下单",
                "time": null,
                "meta": {
                    "keyword": null,
                    "createdBy": "saijie.qiu",
                    "createdDt": "2023-08-07 16:19:19",
                    "updatedBy": null,
                    "updatedDt": null,
                    "version": null,
                    "subjectName": "行为事件",
                    "lastExecutionDatetime": null,
                    "lastSegmentDatetime": null,
                    "lineStatusName": "已上线",
                    "relyStatusName": "正常",
                    "dimensionList": null,
                    "metricList": null,
                    "metricPage": null,
                    "id": 10,
                    "viewId": null,
                    "mergeObjectId": 0,
                    "objectId": 2,
                    "objectName": "下单买家",
                    "subjectId": 13,
                    "name": "浏览下单",
                    "projectId": "prj_855142fde7294baf8cddf3817580734f",
                    "projectName": null,
                    "modelId": "6",
                    "modelName": "交易模型",
                    "ccid": null,
                    "ccidName": null,
                    "actDimensionId": null,
                    "actDimensionIdName": null,
                    "actDimensionValueId": null,
                    "actDimensionValueName": null,
                    "lineStatus": 1,
                    "recordStatus": null,
                    "relyStatus": 1,
                    "comment": null,
                    "businessId": null,
                    "remarks": null,
                    "modelType": "00",
                    "objectIdMapping": [
                        {
                            "objectIdId": 1002,
                            "dimensionId": "38"
                        }
                    ],
                    "viewIds": null,
                    "mergeObjectIds": null,
                    "dimensionDefine": null,
                    "type": null,
                    "onlyObjectCreateModel": false,
                    "refUsages": [
                        "10",
                        "11",
                        "12"
                    ],
                    "refUsage": "10,11,12",
                    "availableInAudience": true,
                    "availableInExplorer": true,
                    "unitId": null,
                    "availableInView": true,
                    "mergeObjectRefObjectIds": null
                }
            },
            {
                "keyword": null,
                "createdBy": "saijie.qiu",
                "createdDt": "2023-08-07 16:20:11",
                "updatedBy": null,
                "updatedDt": null,
                "version": null,
                "subjectName": "行为事件",
                "lastExecutionDatetime": null,
                "lastSegmentDatetime": null,
                "lineStatusName": "已上线",
                "relyStatusName": "正常",
                "dimensionList": null,
                "metricList": null,
                "metricPage": null,
                "id": 11,
                "viewId": null,
                "mergeObjectId": 0,
                "objectId": 1,
                "objectName": "注册会员",
                "subjectId": 13,
                "name": "交易模型",
                "projectId": "prj_855142fde7294baf8cddf3817580734f",
                "projectName": null,
                "modelId": "6",
                "modelName": "交易模型",
                "ccid": null,
                "ccidName": null,
                "actDimensionId": null,
                "actDimensionIdName": null,
                "actDimensionValueId": null,
                "actDimensionValueName": null,
                "lineStatus": 1,
                "recordStatus": null,
                "relyStatus": 1,
                "comment": null,
                "businessId": null,
                "remarks": null,
                "modelType": "00",
                "objectIdMapping": [
                    {
                        "objectIdId": 1008,
                        "dimensionId": "39"
                    }
                ],
                "viewIds": null,
                "mergeObjectIds": null,
                "dimensionDefine": null,
                "type": null,
                "onlyObjectCreateModel": false,
                "refUsages": [
                    "10",
                    "12"
                ],
                "refUsage": "10,12",
                "availableInAudience": false,
                "availableInExplorer": true,
                "unitId": null,
                "availableInView": true,
                "mergeObjectRefObjectIds": null,
                "actionId": 11,
                "actionName": "交易模型",
                "time": null,
                "meta": {
                    "keyword": null,
                    "createdBy": "saijie.qiu",
                    "createdDt": "2023-08-07 16:20:11",
                    "updatedBy": null,
                    "updatedDt": null,
                    "version": null,
                    "subjectName": "行为事件",
                    "lastExecutionDatetime": null,
                    "lastSegmentDatetime": null,
                    "lineStatusName": "已上线",
                    "relyStatusName": "正常",
                    "dimensionList": null,
                    "metricList": null,
                    "metricPage": null,
                    "id": 11,
                    "viewId": null,
                    "mergeObjectId": 0,
                    "objectId": 1,
                    "objectName": "注册会员",
                    "subjectId": 13,
                    "name": "交易模型",
                    "projectId": "prj_855142fde7294baf8cddf3817580734f",
                    "projectName": null,
                    "modelId": "6",
                    "modelName": "交易模型",
                    "ccid": null,
                    "ccidName": null,
                    "actDimensionId": null,
                    "actDimensionIdName": null,
                    "actDimensionValueId": null,
                    "actDimensionValueName": null,
                    "lineStatus": 1,
                    "recordStatus": null,
                    "relyStatus": 1,
                    "comment": null,
                    "businessId": null,
                    "remarks": null,
                    "modelType": "00",
                    "objectIdMapping": [
                        {
                            "objectIdId": 1008,
                            "dimensionId": "39"
                        }
                    ],
                    "viewIds": null,
                    "mergeObjectIds": null,
                    "dimensionDefine": null,
                    "type": null,
                    "onlyObjectCreateModel": false,
                    "refUsages": [
                        "10",
                        "12"
                    ],
                    "refUsage": "10,12",
                    "availableInAudience": false,
                    "availableInExplorer": true,
                    "unitId": null,
                    "availableInView": true,
                    "mergeObjectRefObjectIds": null
                }
            }
        ]
    },
    {
        "id": 4,
        "name": "APP123555333",
        "subjectId": 4,
        "subjectName": "APP123555333",
        "actionList": [
            {
                "keyword": null,
                "createdBy": "saijie.qiu",
                "createdDt": "2023-08-10 19:18:41",
                "updatedBy": null,
                "updatedDt": null,
                "version": null,
                "subjectName": "APP123555333",
                "lastExecutionDatetime": null,
                "lastSegmentDatetime": null,
                "lineStatusName": "已上线",
                "relyStatusName": "正常",
                "dimensionList": null,
                "metricList": null,
                "metricPage": null,
                "id": 15,
                "viewId": null,
                "mergeObjectId": 32,
                "objectId": null,
                "objectName": "消费者v3",
                "subjectId": 4,
                "name": "消费者模型",
                "projectId": "prj_855142fde7294baf8cddf3817580734f",
                "projectName": null,
                "modelId": "6",
                "modelName": "交易模型",
                "ccid": null,
                "ccidName": null,
                "actDimensionId": null,
                "actDimensionIdName": null,
                "actDimensionValueId": null,
                "actDimensionValueName": null,
                "lineStatus": 1,
                "recordStatus": null,
                "relyStatus": 1,
                "comment": null,
                "businessId": null,
                "remarks": null,
                "modelType": "10",
                "objectIdMapping": [
                    {
                        "objectIdId": 1008,
                        "dimensionId": "39"
                    }
                ],
                "viewIds": null,
                "mergeObjectIds": null,
                "dimensionDefine": null,
                "type": null,
                "onlyObjectCreateModel": false,
                "refUsages": [
                    "10",
                    "11",
                    "12"
                ],
                "refUsage": "10,11,12",
                "availableInAudience": true,
                "availableInExplorer": true,
                "unitId": null,
                "availableInView": true,
                "mergeObjectRefObjectIds": null,
                "actionId": 15,
                "actionName": "消费者模型",
                "time": null,
                "meta": {
                    "keyword": null,
                    "createdBy": "saijie.qiu",
                    "createdDt": "2023-08-10 19:18:41",
                    "updatedBy": null,
                    "updatedDt": null,
                    "version": null,
                    "subjectName": "APP123555333",
                    "lastExecutionDatetime": null,
                    "lastSegmentDatetime": null,
                    "lineStatusName": "已上线",
                    "relyStatusName": "正常",
                    "dimensionList": null,
                    "metricList": null,
                    "metricPage": null,
                    "id": 15,
                    "viewId": null,
                    "mergeObjectId": 32,
                    "objectId": null,
                    "objectName": "消费者v3",
                    "subjectId": 4,
                    "name": "消费者模型",
                    "projectId": "prj_855142fde7294baf8cddf3817580734f",
                    "projectName": null,
                    "modelId": "6",
                    "modelName": "交易模型",
                    "ccid": null,
                    "ccidName": null,
                    "actDimensionId": null,
                    "actDimensionIdName": null,
                    "actDimensionValueId": null,
                    "actDimensionValueName": null,
                    "lineStatus": 1,
                    "recordStatus": null,
                    "relyStatus": 1,
                    "comment": null,
                    "businessId": null,
                    "remarks": null,
                    "modelType": "10",
                    "objectIdMapping": [
                        {
                            "objectIdId": 1008,
                            "dimensionId": "39"
                        }
                    ],
                    "viewIds": null,
                    "mergeObjectIds": null,
                    "dimensionDefine": null,
                    "type": null,
                    "onlyObjectCreateModel": false,
                    "refUsages": [
                        "10",
                        "11",
                        "12"
                    ],
                    "refUsage": "10,11,12",
                    "availableInAudience": true,
                    "availableInExplorer": true,
                    "unitId": null,
                    "availableInView": true,
                    "mergeObjectRefObjectIds": null
                }
            }
        ]
    },
    {
        "id": 2,
        "name": "其他",
        "subjectId": 2,
        "subjectName": "其他",
        "actionList": [
            {
                "keyword": null,
                "createdBy": "admin",
                "createdDt": "2023-08-29 09:44:48",
                "updatedBy": null,
                "updatedDt": null,
                "version": null,
                "subjectName": "其他",
                "lastExecutionDatetime": null,
                "lastSegmentDatetime": null,
                "lineStatusName": "已上线",
                "relyStatusName": "正常",
                "dimensionList": null,
                "metricList": null,
                "metricPage": null,
                "id": 29,
                "viewId": null,
                "mergeObjectId": 32,
                "objectId": null,
                "objectName": "消费者v3",
                "subjectId": 2,
                "name": "测试模型",
                "projectId": "prj_af925eb45505445ab8e8c62853284e0f",
                "projectName": null,
                "modelId": "3",
                "modelName": "订单模型",
                "ccid": "19",
                "ccidName": null,
                "actDimensionId": null,
                "actDimensionIdName": null,
                "actDimensionValueId": null,
                "actDimensionValueName": null,
                "lineStatus": 1,
                "recordStatus": null,
                "relyStatus": 1,
                "comment": null,
                "businessId": null,
                "remarks": null,
                "modelType": "10",
                "objectIdMapping": [
                    {
                        "objectIdId": -99,
                        "dimensionId": "19"
                    }
                ],
                "viewIds": null,
                "mergeObjectIds": null,
                "dimensionDefine": null,
                "type": null,
                "onlyObjectCreateModel": false,
                "refUsages": [
                    "10",
                    "11",
                    "12"
                ],
                "refUsage": "10,11,12",
                "availableInAudience": true,
                "availableInExplorer": true,
                "unitId": null,
                "availableInView": true,
                "mergeObjectRefObjectIds": null,
                "actionId": 29,
                "actionName": "测试模型",
                "time": null,
                "meta": {
                    "keyword": null,
                    "createdBy": "admin",
                    "createdDt": "2023-08-29 09:44:48",
                    "updatedBy": null,
                    "updatedDt": null,
                    "version": null,
                    "subjectName": "其他",
                    "lastExecutionDatetime": null,
                    "lastSegmentDatetime": null,
                    "lineStatusName": "已上线",
                    "relyStatusName": "正常",
                    "dimensionList": null,
                    "metricList": null,
                    "metricPage": null,
                    "id": 29,
                    "viewId": null,
                    "mergeObjectId": 32,
                    "objectId": null,
                    "objectName": "消费者v3",
                    "subjectId": 2,
                    "name": "测试模型",
                    "projectId": "prj_af925eb45505445ab8e8c62853284e0f",
                    "projectName": null,
                    "modelId": "3",
                    "modelName": "订单模型",
                    "ccid": "19",
                    "ccidName": null,
                    "actDimensionId": null,
                    "actDimensionIdName": null,
                    "actDimensionValueId": null,
                    "actDimensionValueName": null,
                    "lineStatus": 1,
                    "recordStatus": null,
                    "relyStatus": 1,
                    "comment": null,
                    "businessId": null,
                    "remarks": null,
                    "modelType": "10",
                    "objectIdMapping": [
                        {
                            "objectIdId": -99,
                            "dimensionId": "19"
                        }
                    ],
                    "viewIds": null,
                    "mergeObjectIds": null,
                    "dimensionDefine": null,
                    "type": null,
                    "onlyObjectCreateModel": false,
                    "refUsages": [
                        "10",
                        "11",
                        "12"
                    ],
                    "refUsage": "10,11,12",
                    "availableInAudience": true,
                    "availableInExplorer": true,
                    "unitId": null,
                    "availableInView": true,
                    "mergeObjectRefObjectIds": null
                }
            },
            {
                "keyword": null,
                "createdBy": "saijie.qiu",
                "createdDt": "2023-09-06 18:25:59",
                "updatedBy": null,
                "updatedDt": null,
                "version": null,
                "subjectName": "其他",
                "lastExecutionDatetime": null,
                "lastSegmentDatetime": null,
                "lineStatusName": "已上线",
                "relyStatusName": "正常",
                "dimensionList": null,
                "metricList": null,
                "metricPage": null,
                "id": 33,
                "viewId": null,
                "mergeObjectId": 0,
                "objectId": 1,
                "objectName": "注册会员",
                "subjectId": 2,
                "name": "京东会员",
                "projectId": "prj_855142fde7294baf8cddf3817580734f",
                "projectName": null,
                "modelId": "6",
                "modelName": "交易模型",
                "ccid": null,
                "ccidName": null,
                "actDimensionId": null,
                "actDimensionIdName": null,
                "actDimensionValueId": null,
                "actDimensionValueName": null,
                "lineStatus": 1,
                "recordStatus": null,
                "relyStatus": 1,
                "comment": null,
                "businessId": null,
                "remarks": null,
                "modelType": "00",
                "objectIdMapping": [
                    {
                        "objectIdId": 1008,
                        "dimensionId": "39"
                    }
                ],
                "viewIds": null,
                "mergeObjectIds": null,
                "dimensionDefine": null,
                "type": null,
                "onlyObjectCreateModel": false,
                "refUsages": [
                    "10",
                    "11",
                    "12"
                ],
                "refUsage": "10,11,12",
                "availableInAudience": true,
                "availableInExplorer": true,
                "unitId": null,
                "availableInView": true,
                "mergeObjectRefObjectIds": null,
                "actionId": 33,
                "actionName": "京东会员",
                "time": null,
                "meta": {
                    "keyword": null,
                    "createdBy": "saijie.qiu",
                    "createdDt": "2023-09-06 18:25:59",
                    "updatedBy": null,
                    "updatedDt": null,
                    "version": null,
                    "subjectName": "其他",
                    "lastExecutionDatetime": null,
                    "lastSegmentDatetime": null,
                    "lineStatusName": "已上线",
                    "relyStatusName": "正常",
                    "dimensionList": null,
                    "metricList": null,
                    "metricPage": null,
                    "id": 33,
                    "viewId": null,
                    "mergeObjectId": 0,
                    "objectId": 1,
                    "objectName": "注册会员",
                    "subjectId": 2,
                    "name": "京东会员",
                    "projectId": "prj_855142fde7294baf8cddf3817580734f",
                    "projectName": null,
                    "modelId": "6",
                    "modelName": "交易模型",
                    "ccid": null,
                    "ccidName": null,
                    "actDimensionId": null,
                    "actDimensionIdName": null,
                    "actDimensionValueId": null,
                    "actDimensionValueName": null,
                    "lineStatus": 1,
                    "recordStatus": null,
                    "relyStatus": 1,
                    "comment": null,
                    "businessId": null,
                    "remarks": null,
                    "modelType": "00",
                    "objectIdMapping": [
                        {
                            "objectIdId": 1008,
                            "dimensionId": "39"
                        }
                    ],
                    "viewIds": null,
                    "mergeObjectIds": null,
                    "dimensionDefine": null,
                    "type": null,
                    "onlyObjectCreateModel": false,
                    "refUsages": [
                        "10",
                        "11",
                        "12"
                    ],
                    "refUsage": "10,11,12",
                    "availableInAudience": true,
                    "availableInExplorer": true,
                    "unitId": null,
                    "availableInView": true,
                    "mergeObjectRefObjectIds": null
                }
            },
            {
                "keyword": null,
                "createdBy": "saijie.qiu",
                "createdDt": "2023-09-06 18:27:02",
                "updatedBy": null,
                "updatedDt": null,
                "version": null,
                "subjectName": "其他",
                "lastExecutionDatetime": null,
                "lastSegmentDatetime": null,
                "lineStatusName": "已上线",
                "relyStatusName": "正常",
                "dimensionList": null,
                "metricList": null,
                "metricPage": null,
                "id": 35,
                "viewId": null,
                "mergeObjectId": 0,
                "objectId": 1,
                "objectName": "注册会员",
                "subjectId": 2,
                "name": "拼多多会员",
                "projectId": "prj_855142fde7294baf8cddf3817580734f",
                "projectName": null,
                "modelId": "6",
                "modelName": "交易模型",
                "ccid": null,
                "ccidName": null,
                "actDimensionId": null,
                "actDimensionIdName": null,
                "actDimensionValueId": null,
                "actDimensionValueName": null,
                "lineStatus": 1,
                "recordStatus": null,
                "relyStatus": 1,
                "comment": null,
                "businessId": null,
                "remarks": null,
                "modelType": "00",
                "objectIdMapping": [
                    {
                        "objectIdId": 1008,
                        "dimensionId": "39"
                    }
                ],
                "viewIds": null,
                "mergeObjectIds": null,
                "dimensionDefine": null,
                "type": null,
                "onlyObjectCreateModel": false,
                "refUsages": [
                    "10",
                    "12"
                ],
                "refUsage": "10,12",
                "availableInAudience": false,
                "availableInExplorer": true,
                "unitId": null,
                "availableInView": true,
                "mergeObjectRefObjectIds": null,
                "actionId": 35,
                "actionName": "拼多多会员",
                "time": null,
                "meta": {
                    "keyword": null,
                    "createdBy": "saijie.qiu",
                    "createdDt": "2023-09-06 18:27:02",
                    "updatedBy": null,
                    "updatedDt": null,
                    "version": null,
                    "subjectName": "其他",
                    "lastExecutionDatetime": null,
                    "lastSegmentDatetime": null,
                    "lineStatusName": "已上线",
                    "relyStatusName": "正常",
                    "dimensionList": null,
                    "metricList": null,
                    "metricPage": null,
                    "id": 35,
                    "viewId": null,
                    "mergeObjectId": 0,
                    "objectId": 1,
                    "objectName": "注册会员",
                    "subjectId": 2,
                    "name": "拼多多会员",
                    "projectId": "prj_855142fde7294baf8cddf3817580734f",
                    "projectName": null,
                    "modelId": "6",
                    "modelName": "交易模型",
                    "ccid": null,
                    "ccidName": null,
                    "actDimensionId": null,
                    "actDimensionIdName": null,
                    "actDimensionValueId": null,
                    "actDimensionValueName": null,
                    "lineStatus": 1,
                    "recordStatus": null,
                    "relyStatus": 1,
                    "comment": null,
                    "businessId": null,
                    "remarks": null,
                    "modelType": "00",
                    "objectIdMapping": [
                        {
                            "objectIdId": 1008,
                            "dimensionId": "39"
                        }
                    ],
                    "viewIds": null,
                    "mergeObjectIds": null,
                    "dimensionDefine": null,
                    "type": null,
                    "onlyObjectCreateModel": false,
                    "refUsages": [
                        "10",
                        "12"
                    ],
                    "refUsage": "10,12",
                    "availableInAudience": false,
                    "availableInExplorer": true,
                    "unitId": null,
                    "availableInView": true,
                    "mergeObjectRefObjectIds": null
                }
            }
        ]
    }
]
    `,
    demoCss: `
    .custom-selector-drop-panel {
        position: relative;
        .xhm-select-option-wrapper { padding: 2px 0; }
        .xhm-select-option { display: block; position: relative; padding-left: 16px; padding-right: 16px; }

        .object-name-wrapper {
            padding: 0px 8px;
            background: #FAFBFC;
            line-height: 22px;
            height: 22px;
            position: absolute;
            right: 16px;
            top: 50%; margin-top: -11px;
        }

        .xhm-select-option-wrapper:hover .object-name-wrapper,
        .xhm-select-option-wrapper.selected .object-name-wrapper {
            background: #FFF;
            color: #707E9B;
        }

        .search-action-icon, .filter-obj-icon {
            position: absolute; cursor: pointer;
            right: 40px;
            top: 50%; line-height: 16px; font-size: 16px;
            margin-top: -8px;
            color: #858D95;
        }
        .filter-obj-icon {
            right: 16px; font-size: 20px;
        }

        .subject-filter-header, .action-filter-header {
            .xhm-form-input-wrap { border: none; padding: 1px 8px; }
            .xhm-form-input-wrap input {
                line-height: 16px;
            }
        }

        .subject-filter-header {
            .search-action-icon { right: 16px;  }
        }

        .custom-selector-drop-panel-middle-line {
            position: absolute;
            width: 1px;
            background: #e0e0e0;
            height: 100%;
            left: 50%;
        }
    }
    .object-filter-checkboxgroup-wrapper {
        .xhm-checkbox { display: block; }
    }
    `
};

const demo16 = `
import React, { Component, useState, useEffect } from 'react';
import { SuperSelect as Select, Utils } from 'xhm-ui';

export default function (props) {
    let [ selectedFoods, setSelectedFoods ] = useState([]);
    let [ foods, setFoods ] = useState([
        { value: 'hotPot-hotPot-hotPot', name: 'hotPot-hotPot-hotPot' },
        { value: 'hotPot', name: 'hotPot' },
        { value: 'boboChicken-boboChicken-boboChicken-boboChicken', name: 'boboChicken-boboChicken-boboChicken-boboChicken' },
        { value: 'fish', name: 'fish' },
        { value: 'milk', label: 'milk' },
        { value: 'milk2', label: 'milk2' },
        { value: 'milk3', label: 'milk3' },
        { value: 'milk4', label: 'milk4' },
        { value: 'milk5', label: 'milk5' },
    ]);

    return (
        <Select
            search
            multi
            bulk
            value={selectedFoods}
            onChange={setSelectedFoods}
        >
            { foods.map(food => (
                <Select.Option key={food.value} value={food.value}>{food.name || food.label}</Select.Option>
            )) }
        </Select>
    );
}
`;

const demo17JS = `
import React, { Component, useState } from 'react';

import { SuperSelect as Select, Button, Input, SearchInput, Empty, Utils } from 'xhm-ui';
const Option = Select.Option;

import idTypes from './demo.json';

const encryptMethodMap = {
    '00': '不加密',
    '10': '外部加密',
    '20': '系统加密'
};

export default function (props) {
    let [ idTypeIds, setIdTypeIds ] = useState(props.value);
    let [ keyword, setKeyword ] = useState();

    let [ selectedIdType, setSelectedIdType ] = useState(null);

    function hoverIdType (data) {
        console.log('OVER: ', data);
    }

    function selecIdType (data) {
        setSelectedIdType(data);
    }

    let primaryColor = Utils.getThemeColors('primary-color');

    return (
        <Select
            value={idTypeIds}
            style={{ width: '300px' }}
            inheritWidth={false}
            multi
            mode="tag"
        >
            <div className="id-type-selector-drop-panel" style={{ width: '624px', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ width: '223px', padding: '4px 0' }}>
                    <div className="id-filter-header" style={{ lineHeight: '18px', padding: '4px 8px', position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <SearchInput placeholder="搜索对象ID..." value={keyword} onChange={setKeyword} style={{ width: '166px' }}/>
                        <Button size="tiny" type="text" style={{ margin: 0, padding: 0, minWidth: '30px' }}>全选</Button>
                    </div>
                    <div>
                    {
                        idTypes.map(idType => (
                            <Option className={idType.id == (selectedIdType && selectedIdType.id) ? 'current-selected' : ''} key={idType.id} value={idType.id} onMouseOver={function () { hoverIdType(idType); }} onClick={function () { selecIdType(idType); }}><div>{idType.name}</div></Option>
                        ))
                    }
                    </div>
                </div>
                <div className="custom-selector-drop-panel-middle-line"></div>
                <div style={{ width: '400px', padding: '4px 0' }}>
                {selectedIdType ? <div className="id-filter-panel">
                        <div className="title">{selectedIdType.name}<span className="icon-navToLink iconfont cuicon-openLink" style={{ color: primaryColor }}></span></div>
                        <div className="content">
                            <div className="field-row">
                                <span><span className="field-label">加密方式：</span><span>{encryptMethodMap[selectedIdType.encryptMethod]}</span></span>
                                {selectedIdType.encryptMethod != '00' && (<span style={{ width: "50%", display: "inline-block", float: "right" }}><span>加密规则：</span><span>{selectedIdType.encryptRule}</span></span>)}
                            </div>
                            <div className="field-row">
                                <span className="field-label">渠道标识：</span><span>{selectedIdType.communicateChannelName}</span>
                            </div>
                            <div className="field-row">
                                <span className="field-label">说明：</span><span>{selectedIdType.description}</span>
                            </div>
                        </div>
                    </div> : <Empty />}
                </div>
            </div>
        </Select>
    );
}

`;

const demo17 = {
    demoJs: demo17JS,
    demoJson: `
    [
        {
            "id": 1008,
            "name": "MOBILE_md5",
            "encryptMethod": "20",
            "encryptRule": "MD5",
            "description": "手机号码, 这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明",
            "remarks": null,
            "createdBy": "admin",
            "createdDt": "2023-05-23 16:01:06",
            "updatedBy": null,
            "updatedDt": null,
            "version": 0,
            "encryptRuleId": null,
            "encryptRuleType": null,
            "dpProjectId": null,
            "extraFlag": false,
            "objectId": null,
            "objectName": null,
            "objectProfileId": null,
            "objectProfileName": null,
            "communicatable": true,
            "communicateChannel": "00",
            "communicateChannelName": "电话/短信",
            "encryptRuleGroup": null,
            "ruleLinkId": null,
            "isCustom": true,
            "status": 1
        },
        {
            "id": 1004,
            "name": "UNIONID",
            "encryptMethod": "00",
            "encryptRule": null,
            "description": "这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明",
            "remarks": null,
            "createdBy": null,
            "createdDt": "2023-05-18 02:30:23",
            "updatedBy": null,
            "updatedDt": null,
            "version": 0,
            "encryptRuleId": null,
            "encryptRuleType": null,
            "dpProjectId": null,
            "extraFlag": false,
            "objectId": null,
            "objectName": null,
            "objectProfileId": null,
            "objectProfileName": null,
            "communicatable": null,
            "communicateChannel": null,
            "communicateChannelName": null,
            "encryptRuleGroup": null,
            "ruleLinkId": null,
            "isCustom": false,
            "status": 1
        },
        {
            "id": 1005,
            "name": "UNIONID_sha256",
            "encryptMethod": "00",
            "encryptRule": null,
            "description": "使用sha256加密",
            "remarks": null,
            "createdBy": null,
            "createdDt": "2023-05-18 02:30:23",
            "updatedBy": null,
            "updatedDt": null,
            "version": 0,
            "encryptRuleId": null,
            "encryptRuleType": null,
            "dpProjectId": null,
            "extraFlag": false,
            "objectId": null,
            "objectName": null,
            "objectProfileId": null,
            "objectProfileName": null,
            "communicatable": null,
            "communicateChannel": null,
            "communicateChannelName": null,
            "encryptRuleGroup": null,
            "ruleLinkId": null,
            "isCustom": false,
            "status": 1
        },
        {
            "id": 1006,
            "name": "MEMBER_ID",
            "encryptMethod": "00",
            "encryptRule": null,
            "description": "这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明",
            "remarks": null,
            "createdBy": null,
            "createdDt": "2023-05-18 02:30:23",
            "updatedBy": null,
            "updatedDt": null,
            "version": 0,
            "encryptRuleId": null,
            "encryptRuleType": null,
            "dpProjectId": null,
            "extraFlag": false,
            "objectId": null,
            "objectName": null,
            "objectProfileId": null,
            "objectProfileName": null,
            "communicatable": null,
            "communicateChannel": null,
            "communicateChannelName": null,
            "encryptRuleGroup": null,
            "ruleLinkId": null,
            "isCustom": false,
            "status": 1
        },
        {
            "id": 1007,
            "name": "MEMBER_ID_sha256",
            "encryptMethod": "00",
            "encryptRule": null,
            "description": "使用sha256加密",
            "remarks": null,
            "createdBy": null,
            "createdDt": "2023-05-18 02:30:23",
            "updatedBy": null,
            "updatedDt": null,
            "version": 0,
            "encryptRuleId": null,
            "encryptRuleType": null,
            "dpProjectId": null,
            "extraFlag": false,
            "objectId": null,
            "objectName": null,
            "objectProfileId": null,
            "objectProfileName": null,
            "communicatable": null,
            "communicateChannel": null,
            "communicateChannelName": null,
            "encryptRuleGroup": null,
            "ruleLinkId": null,
            "isCustom": false,
            "status": 1
        },
        {
            "id": 1001,
            "name": "COOKIE_ID",
            "encryptMethod": "00",
            "encryptRule": null,
            "description": "这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明",
            "remarks": null,
            "createdBy": null,
            "createdDt": "2023-05-18 02:30:22",
            "updatedBy": null,
            "updatedDt": null,
            "version": 0,
            "encryptRuleId": null,
            "encryptRuleType": null,
            "dpProjectId": null,
            "extraFlag": false,
            "objectId": null,
            "objectName": null,
            "objectProfileId": null,
            "objectProfileName": null,
            "communicatable": null,
            "communicateChannel": null,
            "communicateChannelName": null,
            "encryptRuleGroup": null,
            "ruleLinkId": null,
            "isCustom": false,
            "status": 1
        },
        {
            "id": 1002,
            "name": "OPEN_ID",
            "encryptMethod": "00",
            "encryptRule": null,
            "description": "这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明",
            "remarks": null,
            "createdBy": null,
            "createdDt": "2023-05-18 02:30:22",
            "updatedBy": null,
            "updatedDt": null,
            "version": 0,
            "encryptRuleId": null,
            "encryptRuleType": null,
            "dpProjectId": null,
            "extraFlag": false,
            "objectId": null,
            "objectName": null,
            "objectProfileId": null,
            "objectProfileName": null,
            "communicatable": null,
            "communicateChannel": null,
            "communicateChannelName": null,
            "encryptRuleGroup": null,
            "ruleLinkId": null,
            "isCustom": false,
            "status": 1
        },
        {
            "id": 1003,
            "name": "OPEN_ID_sha256",
            "encryptMethod": "00",
            "encryptRule": null,
            "description": "使用sha256加密",
            "remarks": null,
            "createdBy": null,
            "createdDt": "2023-05-18 02:30:22",
            "updatedBy": null,
            "updatedDt": null,
            "version": 0,
            "encryptRuleId": null,
            "encryptRuleType": null,
            "dpProjectId": null,
            "extraFlag": false,
            "objectId": null,
            "objectName": null,
            "objectProfileId": null,
            "objectProfileName": null,
            "communicatable": null,
            "communicateChannel": null,
            "communicateChannelName": null,
            "encryptRuleGroup": null,
            "ruleLinkId": null,
            "isCustom": false,
            "status": 1
        }
    ]
    `,
    demoCss: `
    .id-type-selector-drop-panel {
        position: relative;
        .custom-selector-drop-panel-middle-line {
            position: absolute;
            width: 1px;
            background: #e0e0e0;
            height: 100%;
            left: 224px;
        }

        .id-filter-header {
            .xhm-form-input-wrap { padding: 2px 8px; padding-left: 22px; }
            .xhm-form-input-wrap input {
                line-height: 22px;
            }
        }

        .id-filter-panel {
            color: rgba(0,0,0,0.60);
            .title { padding: 6px 12px; font-weight: 500; font-size: 13px; }
            .icon-navToLink { cursor: pointer; margin-left: 10px; font-size: 14px; }
            .content {
                color: rgba(0,0,0,0.50);
                padding: 0 12px;
                .field-row {
                    line-height: 20px; padding: 6px 0;
                    .field-label { padding-right: 2px; }
                }
            }
        }
    }
    `
};

const demo18 = {
    demoJs: `
    import React, { Component, useState, useEffect } from 'react';

    import { SuperSelect as Select, Button, Input, SearchInput, Empty, Utils } from 'xhm-ui';
    const classes = Utils.classes;
    const Option = Select.Option;

    import { idTypes, concatTypes, channelTypes } from './demoJson.js';

    const encryptMethodMap = {
        '00': '不加密',
        '10': '外部加密',
        '20': '系统加密'
    };

    let getTypesOptions = function (type) {
        if (type == 'id') { return idTypes; }
        if (type == 'concat') { return concatTypes; }
        if (type == 'channel') { return channelTypes; }
        return idTypes;
    }
    let TypeNameMap = { "id": "对象ID", "concat": "联系方式", "channel": "来源渠道" }

    const TypeSelector = function (props) {
        let type = props.value;
        let onChange = props.onChange;

        let getClassNames = function (optionType) {
            return classes({
                'type-option-item': true,
                'selected': optionType == type
            });
        };

        return (
            <div className="type-selector">
                <span className={getClassNames('id')} onClick={function () { onChange && onChange('id') }}>对象ID</span>
                <span className={getClassNames('concat')} onClick={function () { onChange && onChange('concat') }}>联系方式</span>
                <span className={getClassNames('channel')} onClick={function () { onChange && onChange('channel') }}>来源渠道</span>
            </div>
        );
    };

    const AttrDetail = function (props) {
        if (!props.attrId || !props.type) { return null; }

        let attrList = getTypesOptions(props.type);
        let detailData = attrList.find(attr => (attr.id === props.attrId));
        if (!detailData) { return null; }

        return (
            <div style={{ width: "200px", padding: "8px", borderLeft: "1px solid #e0e0e0" }}>
                <div style={{ fontWeight: 500, lineHeight: "20px" }}>{detailData.name}</div>
                <div style={{ padding: "8px 0", color: "#777" }}>
                    { detailData.description }
                </div>
            </div>
        );
    }

    export default function (props) {
        let propType = props.type || 'id';
        let [ attrId, setAttrId ] = useState(props.value);
        let [ type, setType ] = useState(propType);
        let [ typesOptions, setTypesOptions ] = useState([]);

        useEffect(function () {
            if (attrId !== props.value) {
                setAttrId(props.value);
            }
            if (propType !== type) {
                setType(propType);
            }
        }, [ props.value, propType ]);

        useEffect(function () {
            setTypesOptions(getTypesOptions(type));
            setAttrId(null);
        }, [ type ]);

        useEffect(function () {
            if (attrId !== props.value || type !== propType) {
                props.onChange && typeof props.onChange === 'function' && props.onChange(attrId, type);
            }
        }, [ attrId, type ]);

        let primaryColor = Utils.getThemeColors('primary-color');

        console.log(type, attrId, typesOptions);

        return (
            <Select
                value={attrId}
                onChange={setAttrId}
                style={{ width: '300px' }}
                inheritWidth={false}
                options={typesOptions}
                search
                selectedHold
                customRenderer={{
                    selectedValue: function (defaultComponent) {
                        return attrId && type ? <><span style={{ padding: '10px 4px', background: '#F3F6FB', borderRadius: '2px', marginRight: '4px', color: primaryColor }}>{TypeNameMap[type]}</span>{defaultComponent}</> : defaultComponent
                    },
                    options: function (defaultComponent) {
                        return (
                            <div style={{ display: 'flex' }}>
                                <TypeSelector value={type} onChange={setType} />
                                {defaultComponent}
                                <AttrDetail attrId={attrId} type={type} />
                            </div>
                        );
                    }
                }}
            >
            </Select>
        );
    }
    `,
    demoJson: `
    const idTypes = [
        {"id":1008,"name":"MOBILE_md5","encryptMethod":"20","encryptRule":"MD5","description":"手机号码, 这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明","remarks":null,"createdBy":"admin","createdDt":"2023-05-23 16:01:06","updatedBy":null,"updatedDt":null,"version":0,"encryptRuleId":null,"encryptRuleType":null,"dpProjectId":null,"extraFlag":false,"objectId":null,"objectName":null,"objectProfileId":null,"objectProfileName":null,"communicatable":true,"communicateChannel":"00","communicateChannelName":"电话/短信","encryptRuleGroup":null,"ruleLinkId":null,"isCustom":true,"status":1},
        {"id":1004,"name":"UNIONID","encryptMethod":"00","encryptRule":null,"description":"这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明","remarks":null,"createdBy":null,"createdDt":"2023-05-18 02:30:23","updatedBy":null,"updatedDt":null,"version":0,"encryptRuleId":null,"encryptRuleType":null,"dpProjectId":null,"extraFlag":false,"objectId":null,"objectName":null,"objectProfileId":null,"objectProfileName":null,"communicatable":null,"communicateChannel":null,"communicateChannelName":null,"encryptRuleGroup":null,"ruleLinkId":null,"isCustom":false,"status":1},
        {"id":1005,"name":"UNIONID_sha256","encryptMethod":"00","encryptRule":null,"description":"使用sha256加密","remarks":null,"createdBy":null,"createdDt":"2023-05-18 02:30:23","updatedBy":null,"updatedDt":null,"version":0,"encryptRuleId":null,"encryptRuleType":null,"dpProjectId":null,"extraFlag":false,"objectId":null,"objectName":null,"objectProfileId":null,"objectProfileName":null,"communicatable":null,"communicateChannel":null,"communicateChannelName":null,"encryptRuleGroup":null,"ruleLinkId":null,"isCustom":false,"status":1},
        {"id":1006,"name":"MEMBER_ID","encryptMethod":"00","encryptRule":null,"description":"这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明","remarks":null,"createdBy":null,"createdDt":"2023-05-18 02:30:23","updatedBy":null,"updatedDt":null,"version":0,"encryptRuleId":null,"encryptRuleType":null,"dpProjectId":null,"extraFlag":false,"objectId":null,"objectName":null,"objectProfileId":null,"objectProfileName":null,"communicatable":null,"communicateChannel":null,"communicateChannelName":null,"encryptRuleGroup":null,"ruleLinkId":null,"isCustom":false,"status":1},
        {"id":1007,"name":"MEMBER_ID_sha256","encryptMethod":"00","encryptRule":null,"description":"使用sha256加密","remarks":null,"createdBy":null,"createdDt":"2023-05-18 02:30:23","updatedBy":null,"updatedDt":null,"version":0,"encryptRuleId":null,"encryptRuleType":null,"dpProjectId":null,"extraFlag":false,"objectId":null,"objectName":null,"objectProfileId":null,"objectProfileName":null,"communicatable":null,"communicateChannel":null,"communicateChannelName":null,"encryptRuleGroup":null,"ruleLinkId":null,"isCustom":false,"status":1},
        {"id":1001,"name":"COOKIE_ID","encryptMethod":"00","encryptRule":null,"description":"这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明","remarks":null,"createdBy":null,"createdDt":"2023-05-18 02:30:22","updatedBy":null,"updatedDt":null,"version":0,"encryptRuleId":null,"encryptRuleType":null,"dpProjectId":null,"extraFlag":false,"objectId":null,"objectName":null,"objectProfileId":null,"objectProfileName":null,"communicatable":null,"communicateChannel":null,"communicateChannelName":null,"encryptRuleGroup":null,"ruleLinkId":null,"isCustom":false,"status":1},
        {"id":1002,"name":"OPEN_ID","encryptMethod":"00","encryptRule":null,"description":"这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明","remarks":null,"createdBy":null,"createdDt":"2023-05-18 02:30:22","updatedBy":null,"updatedDt":null,"version":0,"encryptRuleId":null,"encryptRuleType":null,"dpProjectId":null,"extraFlag":false,"objectId":null,"objectName":null,"objectProfileId":null,"objectProfileName":null,"communicatable":null,"communicateChannel":null,"communicateChannelName":null,"encryptRuleGroup":null,"ruleLinkId":null,"isCustom":false,"status":1},
        {"id":1003,"name":"OPEN_ID_sha256","encryptMethod":"00","encryptRule":null,"description":"使用sha256加密","remarks":null,"createdBy":null,"createdDt":"2023-05-18 02:30:22","updatedBy":null,"updatedDt":null,"version":0,"encryptRuleId":null,"encryptRuleType":null,"dpProjectId":null,"extraFlag":false,"objectId":null,"objectName":null,"objectProfileId":null,"objectProfileName":null,"communicatable":null,"communicateChannel":null,"communicateChannelName":null,"encryptRuleGroup":null,"ruleLinkId":null,"isCustom":false,"status":1}];

    const concatTypes = [
        { id: '1', name: '微信公众号', static: true, selectAble: false, expanded: true },
        { id: '1-1', name: '微信_Openid', parentId: '1', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra justo commodo.' },
        { id: '1-2', name: '微信_邮箱', parentId: '1', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra justo commodo.' },
        { id: '2', name: '电话短信', static: true, selectAble: false },
        { id: '2-1', name: '会员注册手机号', parentId: '2', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra justo commodo.' },
        { id: '2-2', name: '会员联系方式', parentId: '2', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra justo commodo.' },
    ];

    const channelTypes = [
        { id: 'TMAL', name: '天猫', "description":"这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明" },
        { id: 'JD', name: '京东', "description":"RRRMARK RRRMARK" },
        { id: 'TB', name: '淘宝', "description":"RRRMARK RRRMARK"  },
        { id: 'MT', name: '美团', "description":"这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明" },
        { id: 'Elm', name: '饿了么', "description":"RRRMARK RRRMARK"  },
        { id: 'PDD', name: '拼多多', "description":"这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明"  },
        { id: 'BD', name: '头条', "description":"这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明这里是说明"  },
    ];

    export { idTypes, concatTypes, channelTypes };
    `,
    demoCss: `
    .type-selector {
        min-width: 100px; border-right: 1px solid #e0e0e0;
        .type-option-item { display: block; padding: 2px 20px; line-height: 28px; }
        .type-option-item.selected { background: rgba(24, 144, 255, 0.06); color: rgba(24, 144, 255, 1); }
    }
    `
}

export default {
    demo1,
    demo2,
    valueDemo,
    disabledDemo,
    demo3,
    data,
    demo4,
    demo5,
    iconDemo,
    treeDemo,
    searchDemo,
    suffixIconDemo,
    loadingDemo,
    toggleDemo,
    demo6,
    demo7,
    demo8,
    demo9,
    demo10,
    demo11,
    demo12,
    demo13,
    demo14,
    demo15,
    demo16,
    demo17,
    demo18
};
