import React, { Component, useState } from 'react';

import { DropDownV2 as Dropdown, SuperSelect as Select, CheckboxGroup, Utils, Input, Tree, HilightTextWrapper } from 'xhm-ui';
const Option = Select.Option;

const subjectList = [{"id":13,"name":"行为事件","subjectId":13,"subjectName":"行为事件","actionList":[{"keyword":null,"createdBy":"saijie.qiu","createdDt":"2023-08-07 16:19:19","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"行为事件","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":10,"viewId":null,"mergeObjectId":0,"objectId":2,"objectName":"下单买家","subjectId":13,"name":"浏览下单","projectId":"prj_855142fde7294baf8cddf3817580734f","projectName":null,"modelId":"6","modelName":"交易模型","ccid":null,"ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"00","objectIdMapping":[{"objectIdId":1002,"dimensionId":"38"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","11","12"],"refUsage":"10,11,12","availableInAudience":true,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null,"actionId":10,"actionName":"浏览下单","time":null,"meta":{"keyword":null,"createdBy":"saijie.qiu","createdDt":"2023-08-07 16:19:19","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"行为事件","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":10,"viewId":null,"mergeObjectId":0,"objectId":2,"objectName":"下单买家","subjectId":13,"name":"浏览下单","projectId":"prj_855142fde7294baf8cddf3817580734f","projectName":null,"modelId":"6","modelName":"交易模型","ccid":null,"ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"00","objectIdMapping":[{"objectIdId":1002,"dimensionId":"38"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","11","12"],"refUsage":"10,11,12","availableInAudience":true,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null}},{"keyword":null,"createdBy":"saijie.qiu","createdDt":"2023-08-07 16:20:11","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"行为事件","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":11,"viewId":null,"mergeObjectId":0,"objectId":1,"objectName":"注册会员","subjectId":13,"name":"交易模型","projectId":"prj_855142fde7294baf8cddf3817580734f","projectName":null,"modelId":"6","modelName":"交易模型","ccid":null,"ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"00","objectIdMapping":[{"objectIdId":1008,"dimensionId":"39"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","12"],"refUsage":"10,12","availableInAudience":false,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null,"actionId":11,"actionName":"交易模型","time":null,"meta":{"keyword":null,"createdBy":"saijie.qiu","createdDt":"2023-08-07 16:20:11","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"行为事件","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":11,"viewId":null,"mergeObjectId":0,"objectId":1,"objectName":"注册会员","subjectId":13,"name":"交易模型","projectId":"prj_855142fde7294baf8cddf3817580734f","projectName":null,"modelId":"6","modelName":"交易模型","ccid":null,"ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"00","objectIdMapping":[{"objectIdId":1008,"dimensionId":"39"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","12"],"refUsage":"10,12","availableInAudience":false,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null}}]},{"id":4,"name":"APP123555333","subjectId":4,"subjectName":"APP123555333","actionList":[{"keyword":null,"createdBy":"saijie.qiu","createdDt":"2023-08-10 19:18:41","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"APP123555333","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":15,"viewId":null,"mergeObjectId":32,"objectId":null,"objectName":"消费者v3","subjectId":4,"name":"消费者模型","projectId":"prj_855142fde7294baf8cddf3817580734f","projectName":null,"modelId":"6","modelName":"交易模型","ccid":null,"ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"10","objectIdMapping":[{"objectIdId":1008,"dimensionId":"39"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","11","12"],"refUsage":"10,11,12","availableInAudience":true,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null,"actionId":15,"actionName":"消费者模型","time":null,"meta":{"keyword":null,"createdBy":"saijie.qiu","createdDt":"2023-08-10 19:18:41","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"APP123555333","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":15,"viewId":null,"mergeObjectId":32,"objectId":null,"objectName":"消费者v3","subjectId":4,"name":"消费者模型","projectId":"prj_855142fde7294baf8cddf3817580734f","projectName":null,"modelId":"6","modelName":"交易模型","ccid":null,"ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"10","objectIdMapping":[{"objectIdId":1008,"dimensionId":"39"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","11","12"],"refUsage":"10,11,12","availableInAudience":true,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null}}]},{"id":2,"name":"其他","subjectId":2,"subjectName":"其他","actionList":[{"keyword":null,"createdBy":"admin","createdDt":"2023-08-29 09:44:48","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"其他","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":29,"viewId":null,"mergeObjectId":32,"objectId":null,"objectName":"消费者v3","subjectId":2,"name":"测试模型","projectId":"prj_af925eb45505445ab8e8c62853284e0f","projectName":null,"modelId":"3","modelName":"订单模型","ccid":"19","ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"10","objectIdMapping":[{"objectIdId":-99,"dimensionId":"19"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","11","12"],"refUsage":"10,11,12","availableInAudience":true,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null,"actionId":29,"actionName":"测试模型","time":null,"meta":{"keyword":null,"createdBy":"admin","createdDt":"2023-08-29 09:44:48","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"其他","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":29,"viewId":null,"mergeObjectId":32,"objectId":null,"objectName":"消费者v3","subjectId":2,"name":"测试模型","projectId":"prj_af925eb45505445ab8e8c62853284e0f","projectName":null,"modelId":"3","modelName":"订单模型","ccid":"19","ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"10","objectIdMapping":[{"objectIdId":-99,"dimensionId":"19"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","11","12"],"refUsage":"10,11,12","availableInAudience":true,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null}},{"keyword":null,"createdBy":"saijie.qiu","createdDt":"2023-09-06 18:25:59","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"其他","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":33,"viewId":null,"mergeObjectId":0,"objectId":1,"objectName":"注册会员","subjectId":2,"name":"京东会员","projectId":"prj_855142fde7294baf8cddf3817580734f","projectName":null,"modelId":"6","modelName":"交易模型","ccid":null,"ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"00","objectIdMapping":[{"objectIdId":1008,"dimensionId":"39"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","11","12"],"refUsage":"10,11,12","availableInAudience":true,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null,"actionId":33,"actionName":"京东会员","time":null,"meta":{"keyword":null,"createdBy":"saijie.qiu","createdDt":"2023-09-06 18:25:59","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"其他","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":33,"viewId":null,"mergeObjectId":0,"objectId":1,"objectName":"注册会员","subjectId":2,"name":"京东会员","projectId":"prj_855142fde7294baf8cddf3817580734f","projectName":null,"modelId":"6","modelName":"交易模型","ccid":null,"ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"00","objectIdMapping":[{"objectIdId":1008,"dimensionId":"39"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","11","12"],"refUsage":"10,11,12","availableInAudience":true,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null}},{"keyword":null,"createdBy":"saijie.qiu","createdDt":"2023-09-06 18:27:02","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"其他","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":35,"viewId":null,"mergeObjectId":0,"objectId":1,"objectName":"注册会员","subjectId":2,"name":"拼多多会员","projectId":"prj_855142fde7294baf8cddf3817580734f","projectName":null,"modelId":"6","modelName":"交易模型","ccid":null,"ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"00","objectIdMapping":[{"objectIdId":1008,"dimensionId":"39"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","12"],"refUsage":"10,12","availableInAudience":false,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null,"actionId":35,"actionName":"拼多多会员","time":null,"meta":{"keyword":null,"createdBy":"saijie.qiu","createdDt":"2023-09-06 18:27:02","updatedBy":null,"updatedDt":null,"version":null,"subjectName":"其他","lastExecutionDatetime":null,"lastSegmentDatetime":null,"lineStatusName":"已上线","relyStatusName":"正常","dimensionList":null,"metricList":null,"metricPage":null,"id":35,"viewId":null,"mergeObjectId":0,"objectId":1,"objectName":"注册会员","subjectId":2,"name":"拼多多会员","projectId":"prj_855142fde7294baf8cddf3817580734f","projectName":null,"modelId":"6","modelName":"交易模型","ccid":null,"ccidName":null,"actDimensionId":null,"actDimensionIdName":null,"actDimensionValueId":null,"actDimensionValueName":null,"lineStatus":1,"recordStatus":null,"relyStatus":1,"comment":null,"businessId":null,"remarks":null,"modelType":"00","objectIdMapping":[{"objectIdId":1008,"dimensionId":"39"}],"viewIds":null,"mergeObjectIds":null,"dimensionDefine":null,"type":null,"onlyObjectCreateModel":false,"refUsages":["10","12"],"refUsage":"10,12","availableInAudience":false,"availableInExplorer":true,"unitId":null,"availableInView":true,"mergeObjectRefObjectIds":null}}]}]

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
                suffixIcon={'cuicon-expand'}
                customRenderer={{
                    selectedValue: function (defaultComponent, dataSourceList) {
                        return selectedAction ? <>
                            {selectedAction.objectName && <span style={{ padding: '10px 4px', background: '#F3F6FB', borderRadius: '2px', marginRight: '4px', color: primaryColor }}>{selectedAction.objectName}</span>}
                            {defaultComponent}
                        </> : null
                    }
                }}
            >
                <div className="custom-selector-drop-panel" style={{ width: '448px', display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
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
                    <div className="custom-selector-drop-panel-middle-line"></div>
                    <div style={{ width: '50%', padding: '4px 0' }}>
                        <div className="action-filter-header" style={{ lineHeight: '18px', padding: '8px 16px', position: 'relative' }}>
                            <span style={{paddingRight: '6px'}}>行为</span>
                            <Input placeholder="请输入关键字..." value={actionKeyword} onChange={setActionKeyword} onBlur={() => setActionKeywordToggle(false)} style={{ width: '140px', display: actionKeywordToggle || actionKeyword ? '' : 'none' }}/>
                            <span className="search-action-icon iconfont cuicon-search" onClick={() => setActionKeywordToggle(true)} style={{ display: actionKeywordToggle || actionKeyword ? 'none' : 'block' }}></span>
                            <Dropdown trigger={['click']}>
                                <span className="filter-obj-icon iconfont cuicon-linearfilter"></span>
                                <div className="object-filter-checkboxgroup-wrapper" style={{ padding: '4px 16px', background: '#FFF', boxShadow: '0 1px 6px rgba(0, 0, 0, 0.2)' }}>
                                    <div style={{ padding: '4px 0' }}>所属对象</div>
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
