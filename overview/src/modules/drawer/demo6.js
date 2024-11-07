import React, { Component, useState, useEffect } from 'react';

import { Drawer, Button, Input, SuperSelect as Select, RadioboxGroup, Radiobox, Textarea, Message as message } from 'xhm-ui';

// import { message } from 'antd';

import XHMImg from './xhm.img';

export default function (props) {
    let [visible, setVisible] = useState(false);

    let [ tagName, setTagName ] = useState('')
    let [ type, setType ] = useState(0);
    let [ groupId, setGroupId ] = useState(null);
    let [ remark, setRemark ] = useState(null);

    let [ confirmData, setConfirmData ] = useState(null);

    let onConfirm = function () {
        let confirmEnable = !!(tagName && groupId && remark);

        if (confirmEnable) {
            return new Promise(function (resolve, reject) {
                setTimeout(function () {
                    message.error('名称重复!')
                    return resolve(false);
                }, 5000);
            });
        } else {
            message.error('缺少必填项!!')
            return false;
        }
    };

    return (
        <div style={{ position: 'relative' }}>
            <div>
                <Button onClick={function () { setVisible(true); }}>打开抽屉</Button>

                <div>
                {confirmData &&
                <>
                    <div>提交的数据：</div>
                    <pre
                        style={{
                            color: '#1890ff',
                            fontSize: '11px',
                            fontFamily: 'Monaco, Menlo, Consolas, DejaVu Sans Mono, monospace'
                        }}
                    >
                        {JSON.stringify(confirmData, null, 4)}
                    </pre>
                </>
                }
                </div>
            </div>

            <Drawer
                toggle={visible}
                title={'I MISS YOU'}
                onClosed={function () {setVisible(false);}}
                buttonPosition="top"
                style={{ width: '660px' }}
                onConfirm={onConfirm}
            >
                <div style={{ padding: '20px 0' }}>
                    <div className="cc-form-row">
                        <span className="cc-form-label require">标签名称</span>
                        <div className="cc-form-input-container">
                            <Input
                                require
                                name="tagName"
                                value={tagName}
                                maxLength={8}
                                onChange={setTagName}
                            />
                        </div>
                    </div>
                    <div className="cc-form-row">
                        <span className="cc-form-label require">类型</span>
                        <div className="cc-form-input-container">
                            <RadioboxGroup value={type} onChange={setType}>
                                <Radiobox value={0}>单值</Radiobox>
                                <Radiobox value={1}>多值</Radiobox>
                            </RadioboxGroup>
                        </div>
                    </div>
                    <div className="cc-form-row">
                        <span className="cc-form-label require">所属分组</span>
                        <div className="cc-form-input-container">
                            <Select value={groupId} onChange={setGroupId}
                                options={[
                                    { id: 'GROUP_1', name: '分组1' },
                                    { id: 'GROUP_2', name: '分组2' },
                                    { id: 'GROUP_3', name: '分组3' },
                                    { id: 'GROUP_4', name: '分组4' },
                                ]}
                                style={{ width: "300px" }}
                            >
                            </Select>
                        </div>
                    </div>
                    <div className="cc-form-row">
                        <span className="cc-form-label require" style={{ top: "4px", marginTop: 0 }}>备注</span>
                        <div className="cc-form-input-container">
                            <Textarea value={remark} onChange={setRemark} maxLength="100"
                                style={{ width: "300px" }}
                            >
                            </Textarea>
                        </div>
                    </div>
                </div>
            </Drawer>
        </div>
    );
}
