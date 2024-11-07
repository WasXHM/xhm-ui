import React, { Component, useState } from 'react';

import { DropDown } from 'xhm-ui';

import XHMImg from './xhm.img';

export default function (props) {
    let [visible, setVisible] = useState(false);

    return (
        <div style={{ position: 'relative' }}>
            <span>{visible ? 'SHOW' : 'HIDE'}</span>

            <br />

            <DropDown open={visible} onOpenChange={setVisible} trigger={['click']}>
                <span className="span-btn">HoverOpen</span>
                <div
                    style={{
                        width: '400px',
                        padding: '0 20px',
                        background: '#fff',
                        boxShadow: '0 1px 6px rgba(0, 0, 0, 0.2)'
                    }}
                >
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
            </DropDown>
        </div>
    );
}
