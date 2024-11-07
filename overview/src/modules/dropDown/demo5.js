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
