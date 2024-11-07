import React, { Component } from 'react';

import { DropDown } from 'xhm-ui';

import XHMImg from './xhm.img';

export default function (props) {
    const dropdownOverlay = (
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
    );

    return (
        <div style={{ position: 'relative' }}>
            <DropDown menu={dropdownOverlay}>
                <span className="span-btn">HoverOpen</span>
            </DropDown>
        </div>
    );
}
