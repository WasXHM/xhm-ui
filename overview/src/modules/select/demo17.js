import React, { Component, useState } from 'react';

import { SuperSelect as Select, Button, Input, SearchInput, Empty, Utils } from 'xhm-ui';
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
        // console.log('OVER: ', data);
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
            onChange={setIdTypeIds}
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
