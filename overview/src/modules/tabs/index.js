import React, { useState, Component } from 'react';

import DemoPage from './../../components/DemoPage';
import PropsTable from './../../components/PropsTable';

import { Tabs } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'activeTabId',
        desc: '当前 激活 TabID',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'onChange',
        desc: '改变回调',
        instancetType: 'Function',
        codeExamples: `接受参数：activeTabId。 示例： function (activeTabId) {}`
    },
    {
        propsName: 'disabled',
        desc: 'Disable 状态',
        instancetType: 'Boolen',
        codeExamples: ``,
        todo: true
    }
];

const OptionPropsInfoList = [
    {
        propsName: 'id',
        desc: '标签页ID标识',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'title',
        desc: '标题',
        instancetType: 'String',
        codeExamples: ``
    },
    {
        propsName: 'disabled',
        desc: 'Disable 状态',
        instancetType: 'Boolen',
        codeExamples: ``,
        todo: true
    }
];


const Demo1 = function (props) {
    const [ activeTabId, setActiveTabId ] = useState('boboChicken');

    return (
        <div>
            <Tabs activeTabId={activeTabId} onChange={setActiveTabId}>
                <Tabs.TabContent id={'boboChicken'} title={'钵钵鸡'}>
                    <div>钵钵鸡制作步骤... </div>
                </Tabs.TabContent>
                <Tabs.TabContent id={'fish'} title={'烤鱼'}>
                    <div>烤鱼制作步骤... </div>
                </Tabs.TabContent>
                <Tabs.TabContent id={'riceNoodle'} title={'螺狮粉'}>
                    <div>螺狮粉制作步骤... </div>
                </Tabs.TabContent>
            </Tabs>
        </div>
    );
};

const SampleList = [
    {
        title: '默认',
        component: <Demo1 />,
        info: '常规用法',
        codeTxt: `
const Demo1 = function (props) {
    const [ activeTabId, setActiveTabId ] = useState('boboChicken');

    return (
        <div>
            <Tabs activeTabId={activeTabId} onChange={setActiveTabId}>
                <Tabs.TabContent id={'boboChicken'} title={'钵钵鸡'}>
                    <div>钵钵鸡制作步骤... </div>
                </Tabs.TabContent>
                <Tabs.TabContent id={'fish'} title={'烤鱼'}>
                    <div>烤鱼制作步骤... </div>
                </Tabs.TabContent>
                <Tabs.TabContent id={'riceNoodle'} title={'螺狮粉'}>
                    <div>螺狮粉制作步骤... </div>
                </Tabs.TabContent>
            </Tabs>
        </div>
    );
};
`
    }
];

export default class TabsDemoPage extends DemoPage {
    constructor (props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.OptionPropsInfoList = OptionPropsInfoList;
        this.DemoTitle = 'Tabs -- CCUI Tabs 标签页(选项卡)组件';

        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <div>Tabs 标签页(选项卡)组件</div>
            </div>
        );
    }

    render () {
        return (
            <div className="page">
                <div className="page-title"> {this.DemoTitle} </div>
                <div className="page-description">
                    <div className="page-content-title">概述</div>
                    <div className="page-content-body">
                        <div className="content-pg">{this.renderPageComments()}</div>
                    </div>
                </div>

                <div className="page-content-title">示例</div>

                <div className="page-content-body">
                    {this.renderSamples()}
                </div>

                <div className="page-content-title">Tabs 属性Api描述</div>
                <div className="page-content-body">
                    <div className="props-desc-table">
                        <PropsTable data={this.PropsInfoList} />
                    </div>
                </div>
                <div className="page-content-title">Tabs.TabContent 属性Api描述</div>
                <div className="page-content-body">
                    <div className="props-desc-table">
                        <PropsTable data={this.OptionPropsInfoList} />
                    </div>
                </div>
            </div>
        );
    }
}