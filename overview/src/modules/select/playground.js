import React, { Component } from 'react';
import ReactDom from 'react-dom';

import { Accordion, Select, SuperSelect } from 'xhm-ui';
import DropDownDemo from '../dropDown/demo1';

import ManyCheckbox from './../magicBox/checkboxeseseseses';

import { MakeSegmentGroupList } from './data';

const Option = SuperSelect.Option;

export default class Lzf extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.selectDataList = [
            {
                value: 'boboChicken',
                label: '钵钵鸡',
                name: '钵钵鸡',
                disabled: true
            },
            {
                value: 'fish',
                label: '烤鱼',
                name: '烤鱼'
            }
        ];

        this.state.segmentGroupList = [];
        this.state.testSelected = false;
        this.state.loading = true;

        this.state.selectedSegmentStatusValues = [0, 2, 1, 3, 4, -1];
        this.state.segmentStatusOptions = [
            { id: 'Deleted', value: 0, name: '删除' },
            { id: 'Normal', value: 2, name: '成功' },
            { id: 'Generating', value: 1, name: '计算中' },
            { id: 'Exception', value: 3, name: '异常' },
            { id: 'Fail', value: 4, name: '失败' },
            { id: 'Preparing', value: -1, name: '等待计算' }
        ];
    }

    componentDidMount() {
        // setTimeout(() => {
        //     this.setState({
        //         selectDataList: [
        //             {
        //                 value: 'boboChicken',
        //                 label: '钵钵鸡',
        //                 disabled: true
        //             },
        //             {
        //               value: 'fish',
        //               label: '烤鱼'
        //             }
        //         ],
        //         selectedValue: ['fish']
        //     });
        // }, 2000);

        setTimeout(() => {
            this.setState({
                loading: false,
                segmentGroupList: MakeSegmentGroupList()
            });
        }, 3000);
    }

    render11() {
        return (
            <div style={{ padding: '10px' }}>
                <ManyCheckbox />
                <Accordion activeIndex={0}>
                    <Accordion.Item title={'Select'}>
                        <div style={{ padding: '10px' }}>
                            <Select
                                onChange={console.log}
                                value={this.state.selectedValue}
                                disabled={false}
                                searchAble
                                multi
                            >
                                {(this.state.selectDataList || []).map(item => (
                                    <Select.Option key={item.value} value={item.value}>
                                        {item.label}
                                    </Select.Option>
                                ))}
                            </Select>
                        </div>
                    </Accordion.Item>
                </Accordion>
            </div>
        );
    }

    render22() {
        return (
            <div>
                <div className="">----- DATA LIST MODE -----</div>
                <div className="">-------- Multi --------</div>
                <div>
                    <SuperSelect
                        multi
                        checkStrictly
                        options={this.state.segmentGroupList}
                        value={[23, 19]}
                        onChange={console.log}
                    ></SuperSelect>
                </div>
                <div className="">-------- Single --------</div>
                <div>
                    <SuperSelect
                        options={this.state.segmentGroupList}
                        value={23}
                        onChange={console.log}
                    ></SuperSelect>
                </div>
                <div style={{ height: '200px' }}></div>
                <div className="">----- OPTION COMPONENT LIST MODE -----</div>
                <div className="">-------- Multi --------</div>
                <div>
                    <SuperSelect multi>
                        <Option value="abc">ABC</Option>
                        <Option value="def">DEF</Option>
                        <Option value="something">
                            <div style={{ width: '400px', height: '400px' }}>---SOMETHING---</div>
                        </Option>
                    </SuperSelect>
                </div>
                <div className="">-------- Single --------</div>
                <div>
                    <SuperSelect>
                        <Option value="abc">ABC</Option>
                        <Option value="def">DEF</Option>
                        <Option value="something">
                            <div style={{ width: '400px', height: '400px' }}>---SOMETHING---</div>
                        </Option>
                    </SuperSelect>
                </div>
            </div>
        );

        // return (
        //     <SuperSelect.Option multi selected={this.state.testSelected} onCheckChanged={ checked => { console.log(checked); this.setState({ testSelected: checked })} }>ABCDEFG</SuperSelect.Option>
        // )
    }

    render33() {
        return (
            <div>
                <SuperSelect
                    multi
                    loading={this.state.loading}
                    options={this.state.segmentGroupList}
                    onChange={console.log}
                ></SuperSelect>
            </div>
        );
    }

    render() {
        return (
            <div>
                <SuperSelect
                    multi
                    loading={this.state.loading}
                    options={this.state.segmentStatusOptions}
                    onChange={console.log}
                    value={this.state.selectedSegmentStatusValues}
                ></SuperSelect>
            </div>
        );
    }
}
