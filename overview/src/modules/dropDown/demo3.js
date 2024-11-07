import React, { Component } from 'react';

import { DropDown } from 'xhm-ui';

import XHMImg from './xhm.img';

export default function (props) {
    return (
        <div style={{ position: 'relative' }}>
            <DropDown trigger={['click']} withArrow>
                <span className="span-btn">ClickOpen</span>
                <div className="popup-container" style={{ width: '400px', padding: '1px 20px' }}>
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
