import React, { Component } from 'react';
import { Popup } from 'xhm-ui';

import DemoPage from './../../components/DemoPage';

// export default class Lzf extends Component {
//     constructor(props) {
//         super(props);
//
//         this.state = {};
//     }
//
//     render() {
//         return (
//             <div style={{ padding: '10px' }}>
//                 <span>TRIGGER</span>
//                 <Popup>
//                     <div>This is Popup Container ~</div>
//                 </Popup>
//             </div>
//         );
//     }
// }

import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';

const PropsInfoList = [
    {
        propsName: 'panelHold',
        desc: '鼠标移入气泡内， 是否需要维持气泡显示， false-不维持 true-维持',
        instancetType: 'Boolean',
        codeExamples: `默认: false`
    },
    {
        propsName: 'offset',
        desc: '悬浮偏移量, { top: 10, left: 10 }, 单位 px',
        instancetType: 'Object',
        codeExamples: `默认: null`
    }
];

const SampleList = [
    {
        title: '默认',
        component: <Demo1 />
    },
    {
        title: '悬浮维持显示',
        component: <Demo2 />
    },
    {
        title: '偏移',
        component: <Demo3 />
    }
];

export default class PopupDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Popup -- CCUI 气泡弹窗 组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>Popup 组件 气泡弹窗， 作为 Tooltip 类交互组件的基础功能实现</div>
                <div>
                    Popup 组件将前一个兄弟组件作为行为触发元素( 设计用以在于 1. 不破坏界面元素层级，
                    2. 参考 material-ui 设计 )，
                    <div>子组件将作为下拉框内的内容元素。</div>
                </div>
            </div>
        );
    }
}
