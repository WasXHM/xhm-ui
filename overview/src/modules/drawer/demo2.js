import React, { Component, useState } from 'react';

import { Drawer, Button } from 'xhm-ui';

import XHMImg from './xhm.img';

export default function (props) {
    let [visible, setVisible] = useState(false);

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
                    </div>
                </div>
            </Drawer>
        </div>
    );
}
