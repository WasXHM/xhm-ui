import React, { Component, useState, useEffect } from 'react';

import { SuperSelect as Select, Button, Input, SearchInput, Empty, Utils } from 'xhm-ui';
const classes = Utils.classes;
const Option = Select.Option;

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
