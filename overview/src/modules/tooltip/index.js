import React, { Component } from 'react';
import { Tooltip } from 'xhm-ui';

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
//                 <Tooltip>
//                     <div>This is Tooltip Container ~</div>
//                 </Tooltip>
//             </div>
//         );
//     }
// }

import Demo1 from './demo1';
import Demo2 from './demo2';
import Demo3 from './demo3';
import AutoModeDemo from './autoModeDemo';
import Demo4 from './demo4';

import codePieces from './codePieces';


const PropsInfoList = [
    {
        propsName: 'panelHold',
        desc: '继承自Popup: 鼠标移入气泡内， 是否需要维持气泡显示， false-不维持 true-维持',
        instancetType: 'Boolean',
        codeExamples: `默认: false`
    },
    {
        propsName: 'offset',
        desc: '继承自Popup: 悬浮偏移量, { top: 10, left: 10 }, 单位 px',
        instancetType: 'Object',
        codeExamples: `默认: null`
    },
    {
        propsName: 'mode',
        desc: 'Tooltip 渲染模式, "visible"-显示(默认)； "auto"-自适应Handler元素是否有被隐藏部分',
        instancetType: 'String',
        codeExamples: `默认: "visible"`
    }
];

const SampleList = [
    {
        title: '默认',
        component: <Demo1 />,
        info: '常规使用方式',
        codeTxt: codePieces.demo1
    },
    {
        title: 'Auto Mode',
        component: <AutoModeDemo />,
        info: 'Auto 模式可根据Handler元素是否有被隐藏的部分决定是否展示 tooltip 内容',
        codeTxt: codePieces.autoDemo
    },
    {
        title: '悬浮维持显示',
        component: <Demo2 />,
        info: '鼠标移入弹出框可阻止弹出框消失',
        codeTxt: codePieces.demo2
    },
    {
        title: '偏移',
        component: <Demo3 />,
        info: '悬浮偏移量设置',
        codeTxt: codePieces.demo3
    },
    {
        title: '全局控制支持',
        component: <Demo4 />,
        info: '通过 $ccTooltip 凭空挂载 tooltip 元素到指定 dom 节点',
        codeTxt: `
...
componentDidMount () {
    $ccTooltip.appendTooltip('.any-special-class-selector-001');

    $ccTooltip.appendTooltip('.ant-picker-body .ant-picker-calendar-date-value', 'visible');

    $ccTooltip.appendTooltip('.ant-table-filter-dropdown .ant-tree-node-content-wrapper.ant-tree-node-content-wrapper-normal', 'visible');
}

componentWillUnmount() {
    $ccTooltip.removeTooltip('.any-special-class-selector-001');

    $ccTooltip.removeTooltip('.ant-picker-body .ant-picker-calendar-date-value');

    $ccTooltip.removeTooltip('.ant-table-filter-dropdown .ant-tree-node-content-wrapper.ant-tree-node-content-wrapper-normal');
}
...
        `
    }
];

export default class TooltipDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Tooltip -- CCUI Tooltip 组件';

        this.SampleList = SampleList;
    }

    // render () {
    //     return <Demo4 />;
    // }

    renderPageComments() {
        return (
            <div>
                <div>Tooltip 组件， 继承自 Popup 类交互组件的基础功能实现， 增加动态判断是否需要展示 tooltip 的属性</div>
                <div>
                    Tooltip 组件将前一个兄弟组件作为行为触发元素( 设计用以在于 1. 不破坏界面元素层级，
                    2. 参考 material-ui 设计 )，
                    <div>子组件将作为下拉框内的内容元素。</div>
                </div>
            </div>
        );
    }
}
