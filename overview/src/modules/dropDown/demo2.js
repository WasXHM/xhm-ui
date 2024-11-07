import React, { Component, useState } from 'react';

import { DropDown, Button } from 'xhm-ui';

import XHMImg from './xhm.img';

export default function (props) {
    let [visible, setVisible] = useState(false);

    return (
        <div style={{ position: 'relative' }}>
            <DropDown visible={visible} trigger={[]} preventHide withArrow>
                <span
                    className="span-btn"
                    onClick={function () {
                        setVisible(true);
                    }}
                >
                    CustomTriggerOpen
                </span>
                <div className="popup-container" style={{ width: '400px', padding: '1px 20px', position: 'relative' }}>
                    <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                        --- AnyThing That Inner Drop Panel ---
                    </div>
                    <i
                        className="iconfont cuicon-cancel"
                        style={{
                            position: 'absolute',
                            right: '20px',
                            top: '20px',
                            cursor: 'pointer',
                            fontSize: '14px'
                        }}
                        onClick={function () {
                            setVisible(false);
                        }}
                    ></i>
                    <div>
                        <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                            面向对象面相君, 不负代码不负卿
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                            <XHMImg />
                        </div>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '13px', padding: '10px 0' }}>
                        <Button
                            onClick={function () {
                                setVisible(false);
                            }}
                        >
                            确定
                        </Button>
                    </div>
                </div>
            </DropDown>
        </div>
    );
}
