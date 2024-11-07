import React, { Component, useState } from 'react';

import { Drawer, Button, Input, Select } from 'xhm-ui';

import XHMImg from './xhm.img';

export default function (props) {
    let [visible, setVisible] = useState(false);

    let [ iptValue, setIptValue ] = useState('')

    return (
        <div style={{ position: 'relative' }}>
            <div>
                <Button onClick={function () { setVisible(true); }}>打开抽屉</Button>
            </div>

            <Drawer
                toggle={visible}
                title={'I MISS YOU'}
                onClosed={function () {setVisible(false);}}
                buttonPosition="top"
                style={{ width: '400px' }}
                confirmEnable={!!iptValue}
            >
                <div>
                    <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                        --- AnyThing That Inner Drop Panel ---
                    </div>
                    <div>
                        <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                            面向对象面相君, 不负代码不负卿
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                            <XHMImg />
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                            <span>请输入值， 用以激活抽屉提交按钮: </span>
                            <Input value={iptValue} onChange={setIptValue} />
                        </div>
                    </div>
                </div>
            </Drawer>
        </div>
    );
}
