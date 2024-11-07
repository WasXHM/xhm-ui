const demo1 = `
function (props) {
    return (
        <div style={{ position: 'relative' }}>
            <DropDown>
                <span className="span-btn">DropDownOpen</span>
                <div style={{ width: '400px', padding: '0 20px' }}>
                    <div
                        style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}
                    >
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
`;

const demo2 = `
import React, { Component, useState } from 'react';

import { DropDown, Button } from 'xhm-ui';

import XHMImg from './xhm.img';

export default function (props) {
    let [visible, setVisible] = useState(false);

    return (
        <div style={{ position: 'relative' }}>
            <DropDown visible={visible} trigger={[]} preventHide>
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

`;

const demo3 = `
function (props) {
    return (
        <div style={{ position: 'relative' }}>
            <DropDown trigger={[ 'click' ]}>
                <span className="span-btn">ClickOpen</span>
                <div style={{ width: '400px', padding: '0 20px' }}>
                    <div
                        style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}
                    >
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
`;

const demo4 = `
function (props) {
    const dropdownOverlay = (
        <div style={{ width: '400px', padding: '0 20px' }}>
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
`;

const demo5 = `
import React, { Component, useState } from 'react';

import { DropDown, Button, $ccDropDown } from 'xhm-ui';

import XHMImg from './xhm.img';

export default function (props) {
    return (
        <>
        <div style={{ position: 'relative', marginBottom: '20px' }}>
            <DropDown id={'Open_1'} trigger={[ 'click' ]}>
                <span
                    className="span-btn"
                >
                    Open_1
                </span>
                <div className="popup-container" style={{ width: '400px', padding: '0 20px', position: 'relative' }}>
                    <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                        --- AnyThing That Inner Drop Panel ---
                    </div>
                    <i
                        className="iconfont cuicon-cancel"
                        style={{
                            position: 'absolute',
                            right: '20px',
                            top: '0',
                            cursor: 'pointer',
                            fontSize: '14px'
                        }}
                        onClick={function () {
                            $ccDropDown.hide();
                        }}
                    ></i>
                    <div>
                        <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                            面向对象面相君, 不负代码不负卿
                        </div>
                        <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                            <DropDown id={'Open_3'} trigger={[ 'click' ]}>
                                <span
                                    className="span-btn"
                                >
                                    DropDown 内部 DropDown
                                </span>
                                <div className="popup-container" style={{ width: '400px', padding: '0 20px', position: 'relative' }}>
                                    <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                                        --- AnyThing That Inner Drop Panel ---
                                    </div>
                                    <i
                                        className="iconfont cuicon-cancel"
                                        style={{
                                            position: 'absolute',
                                            right: '20px',
                                            top: '0',
                                            cursor: 'pointer',
                                            fontSize: '14px'
                                        }}
                                        onClick={function () {
                                            $ccDropDown.hide();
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
                                                $ccDropDown.hide();
                                            }}
                                        >
                                            确定
                                        </Button>
                                    </div>
                                </div>
                            </DropDown>


                        </div>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '13px', padding: '10px 0' }}>
                        <Button
                            onClick={function () {
                                $ccDropDown.hide();
                            }}
                        >
                            确定
                        </Button>
                    </div>
                </div>
            </DropDown>

            <span style={{margin: '0 20px'}}> | </span>

            <DropDown id={'Open_2'} trigger={[ 'click' ]}>
                <span
                    className="span-btn"
                >
                    Open_2
                </span>
                <div className="popup-container" style={{ width: '400px', padding: '0 20px', position: 'relative' }}>
                    <div style={{ textAlign: 'center', fontSize: '13px', margin: '20px' }}>
                        --- AnyThing That Inner Drop Panel ---
                    </div>
                    <i
                        className="iconfont cuicon-cancel"
                        style={{
                            position: 'absolute',
                            right: '20px',
                            top: '0',
                            cursor: 'pointer',
                            fontSize: '14px'
                        }}
                        onClick={function () {
                            $ccDropDown.hide();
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
                                $ccDropDown.hide();
                            }}
                        >
                            确定
                        </Button>
                    </div>
                </div>
            </DropDown>
        </div>
        <div>
            <div>
            可在控制台输入 $ccDropDown.open() 测试依次打开页面上 dropdown 实例
            </div>
            <div>
            可在控制台输入 $ccDropDown.open('Open_1') 测试打开页面上 指定id 的 dropdown 实例
            </div>

            <div>
            可在控制台输入 $ccDropDown.hide() 测试依次关闭页面上 dropdown 实例
            </div>
            <div>
            可在控制台输入 $ccDropDown.hide('Open_1') 测试关闭页面上 指定id 的 dropdown 实例
            </div>
        </div>
        </>
    );
}

`;

export default {
    demo1: demo1,
    demo2: demo2,
    demo3: demo3,
    demo4: demo4,
    demo5
};
