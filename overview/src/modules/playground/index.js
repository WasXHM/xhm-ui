import React, { Component, useState, useRef } from 'react';

import {
    Button as CCButton,
    DropDown,
    Calendar,
    RangeCalendar,
    CalendarGroup,
    DatePicker,
    DateRangePicker,
    DateTimePicker,
    TimePicker,
    Input,
    SearchInput,
    CheckboxGroup,
    Checkbox,
    Radiobox,
    RadioboxGroup,
    SuperSelect as Select,
    Form,
    Piece, PieceList,
    Modal,
    TransferBox,
    Timer,
    Dialog,
    Message,
    Utils
} from 'xhm-ui';

import { TranslateWrapper as Tw } from 'xhm-ui';

import XHMImg from './../components/xhm.img';

import Typing from './typing';

import LimitAsyncDemo from './limitAsync';

export default class Playground extends Component {
    constructor(props) {
        super(props);

        this.state = {
            toggle: false,
            checkedFoods: ['hotPot', 'boboChicken'],
            dateRange: ['2021-06-11', '2021-06-23'],
            modalToggle: false,
            options: [
                { value: 'hotPot-hotPot-hotPot', name: 'hotPot-hotPot-hotPot' },
                { value: 'hotPot', name: 'hotPot' },
                { value: 'boboChicken-boboChicken-boboChicken-boboChicken', name: 'boboChicken-boboChicken-boboChicken-boboChicken' },
                { value: 'fish', name: 'fish' },
                { value: 'milk', label: 'milk' },
                { value: 'milk2', label: 'milk2' },
                { value: 'milk3', label: 'milk3' },
                { value: 'milk4', label: 'milk4' },
                { value: 'milk5', label: 'milk5' },
            ],
            selectedFoods: [],
            themePrimaryColor: '',
            idTypes: [ "HASH_MOBILE", "IDFA", "IMEI", "WECHAT_OPENID", "WECHAT_UNIONID" ]
        };

        this.setThemeColor = this.setThemeColor.bind(this);
    }

    triggerShow() {
        this.hoverInner = true;
        this.setState({ toggle: true });
    }

    triggerHide() {
        this.hoverInner = false;
        setTimeout(() => {
            if (!this.hoverInner) {
                this.setState({ toggle: false });
            }
        }, 50);
    }

    setThemeColor (color) {
        this.setState({ themePrimaryColor: color });
    }

    render1() {
        return (
            <div style={{ padding: '0 20px' }}>
                <div
                    style={{ lineHeight: '40px' }}
                    onClick={() => this.setState({ modalToggle: true })}
                >
                    Playground
                </div>
                <div className="card">
                    <DateRangePicker value={this.state.dateRange} onChange={console.log} />
                </div>

                <span
                    onClick={() => {
                        this.state.checkedFoods = ['hotPot', 'boboChicken', 'fish'];
                        console.log(this.state);
                        this.setState({
                            checkedFoods: this.state.checkedFoods,
                            dateRange: ['2021-07-01', '2021-08-20'],
                            hoverSelectedStartDate: '2021-07-01',
                            hoverSelectedEndDate: '2021-08-20'
                        });
                    }}
                >
                    Update Props
                </span>
            </div>
        );
    }

    render3 () {
        return (
            <div style={{ padding: '20px' }}>
                <Select
                    placeholder="请选择主题色"
                    value={this.state.themePrimaryColor}
                    onChange={this.setThemeColor}
                >
                    <Select.OptGroup label="HEX">
                    {
                        [
                            '#f08080',
                            '#1790E4'
                        ].map(color => (
                            <Select.Option value={color}><span style={{color: color}}>{color}</span></Select.Option>
                        ))
                    }
                    </Select.OptGroup>
                    <Select.OptGroup label="Color Name">
                    {
                        [
                            'darkviolet',
                            'slateblue',
                            'dodgerblue',
                            'turquoise',
                            'gold',
                            'darkorange'
                        ].map(color => (
                            <Select.Option value={color}><span style={{color: color}}>{color}</span></Select.Option>
                        ))
                    }
                    </Select.OptGroup>
                    <Select.OptGroup label="RGB">
                    {
                        [
                            'rgb(43, 149, 179)',
                            'rgb(0, 0, 0)'
                        ].map(color => (
                            <Select.Option value={color}><span style={{color: color}}>{color}</span></Select.Option>
                        ))
                    }
                    </Select.OptGroup>
                </Select>
            </div>
        );


        // return (
        //     <div style={{ padding: '0 20px' }}>
        //         <div>
        //             <Tw><Piece>DATA_TABLE_LABEL_PAGE</Piece>
        //             <Piece>DATA_TABLE_LABEL_ROWS_PER_PAGE</Piece>
        //             <Piece>RESET</Piece></Tw>
        //         </div>
        //
        //         <div
        //             style={{ lineHeight: '40px' }}
        //             onClick={() => this.setState({ modalToggle: true })}
        //         >
        //             Playground
        //         </div>
        //         <div className="card" style={{ width: "500px" }}>
        //             <TransferBox searchAble={true} value={this.state.selectedFoods} options={this.state.options} onChange={(value) => { this.setState({ selectedFoods: value }); }} />
        //         </div>
        //
        //         <span
        //         >
        //             { JSON.stringify(this.state.selectedFoods) }
        //         </span>
        //
        //         <div>
        //             <Timer mode={"HH:mm"} value={this.state.timerValue} onChange={(newValue) => this.setState({ timerValue: newValue })}/>
        //         </div>
        //
        //         <span
        //         >
        //             { this.state.timerValue }
        //         </span>
        //
        //         <div>
        //             <TimePicker mode={"HH"} value={this.state.timerValue} onChange={(newValue) => this.setState({ timerValue: newValue })}/>
        //         </div>
        //
        //         <span
        //         >
        //             { this.state.timerValue }
        //         </span>
        //     </div>
        // );
    }

    render2 () {
        return (
            <div style={{ padding: '0 20px' }}>
                <Typing content="I Love You..." />
                <div
                    style={{ lineHeight: '40px' }}
                    onClick={() => this.setState({ modalToggle: true })}
                >
                    Playground
                </div>
                <TransferBox />
                <div>
                    <div>
                        <div>
                            <Input value={this.state.txt} />
                            <CCButton onClick={() => this.setState({ txt: "" })}>Change</CCButton>
                        </div>
                        <div>
                            <Piece><Tw>北京</Tw></Piece>
                            <Piece>重庆</Piece>
                            <Piece>上海</Piece>
                        </div>

                        <div className="card">
                            <DateRangePicker value={this.state.dateRange} onChange={console.log} />
                        </div>
                        <div className="card">
                            <CalendarGroup count={2} />
                        </div>

                        <div style={{ position: 'relative' }}>
                            <span
                                onMouseEnter={() => this.triggerShow()}
                                onMouseLeave={() => this.triggerHide()}
                            >
                                悬浮触发下拉框
                            </span>
                            <DropDown toggle={this.state.toggle}>
                                <div
                                    onMouseEnter={() => this.triggerShow()}
                                    onMouseLeave={() => this.triggerHide()}
                                >
                                    <div style={{ width: '400px', padding: '0 20px' }}>
                                        <div
                                            style={{
                                                textAlign: 'center',
                                                fontSize: '13px',
                                                margin: '20px'
                                            }}
                                        >
                                            --- AnyThing That Inner Drop Panel ---
                                        </div>
                                        <div>
                                            <div
                                                style={{
                                                    textAlign: 'center',
                                                    fontSize: '13px',
                                                    margin: '20px'
                                                }}
                                            >
                                                面向对象面相君, 不负代码不负卿
                                            </div>
                                            <div
                                                style={{
                                                    textAlign: 'center',
                                                    fontSize: '13px',
                                                    margin: '20px'
                                                }}
                                            >
                                                <XHMImg />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </DropDown>
                        </div>
                        <div className="card">
                            <Calendar />
                        </div>
                        <div className="card">
                            <RangeCalendar
                                hoverSelectedStartDate={this.state.hoverSelectedStartDate}
                                hoverSelectedEndDate={this.state.hoverSelectedEndDate}
                            />
                        </div>
                        <div className="card">
                            <DatePicker disabled />
                        </div>
                        <div className="card">
                            <DateTimePicker />
                        </div>
                        <div className="card">
                            <TimePicker />
                        </div>
                        <div className="card">
                            <Input />
                        </div>
                        <div className="card">
                            <SearchInput
                                onChange={value => console.log(value)}
                                debounce={true}
                                style={{ width: '200px' }}
                            />
                        </div>
                        <div className="card">
                            <CheckboxGroup value={['hot', 'bobo']} onChange={console.log}>
                                <div>
                                    <Checkbox value={'hot'}>火锅</Checkbox>
                                </div>
                                <div>
                                    <Checkbox value={'bobo'}>钵钵鸡</Checkbox>
                                </div>
                                <div>
                                    <Checkbox value={'fish'}>烤鱼</Checkbox>
                                </div>
                            </CheckboxGroup>
                        </div>
                        <div className="card">
                            <RadioboxGroup value="bobo" onChange={console.log}>
                                <div>
                                    <Radiobox value={'hot'}>火锅</Radiobox>
                                </div>
                                <div>
                                    <Radiobox value={'bobo'}>钵钵鸡</Radiobox>
                                </div>
                                <div>
                                    <Radiobox value={'fish'}>烤鱼</Radiobox>
                                </div>
                            </RadioboxGroup>
                        </div>

                        <div className="card">
                            <Select>
                                <Select.Option value={'hot'}>火锅</Select.Option>
                                <Select.Option value={'bobo'}>钵钵鸡</Select.Option>
                                <Select.Option value={'fish'}>烤鱼</Select.Option>
                            </Select>
                        </div>

                        <div className="card">
                            <Select multi>
                                <Select.Option value={'hot'}>火锅</Select.Option>
                                <Select.Option value={'bobo'}>钵钵鸡</Select.Option>
                                <Select.Option value={'fish'}>烤鱼</Select.Option>
                            </Select>
                        </div>

                        <div className="card">
                            Form Card
                            <Form onChange={console.log}>
                                <div
                                    style={{
                                        border: '1px solid #e0e0e0',
                                        padding: '10px',
                                        boxShadow: '0px 0px 5px 0px #c5cfd8'
                                    }}
                                >
                                    <div className="xhm-form-row">
                                        <span className="xhm-form-label">标题(XHM-Input):</span>
                                        <div className="xhm-form-input-container">
                                            <Input require name="xhmName" value={'初始化标题'} />
                                        </div>
                                    </div>
                                    <div className="xhm-form-row">
                                        <span className="xhm-form-label">标题(原生input):</span>
                                        <div className="xhm-form-input-container">
                                            <div className="xhm-form-input-wrap">
                                                <input
                                                    type="text"
                                                    required
                                                    defaultValue={''}
                                                    name="name"
                                                    onChange={event =>
                                                        console.log(event.target.value)
                                                    }
                                                ></input>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="xhm-form-row">
                                        <span className="xhm-form-label">想吃什么:</span>
                                        <div className="xhm-form-input-container">
                                            <CheckboxGroup
                                                value={this.state.checkedFoods}
                                                onChange={console.log}
                                                name="xkeaLikes"
                                            >
                                                {true && <Checkbox value="hotPot">火锅</Checkbox>}
                                                <Checkbox value="fish">烤鱼</Checkbox>
                                                {true && (
                                                    <Checkbox selected value="boboChicken">
                                                        钵钵鸡
                                                    </Checkbox>
                                                )}
                                                {true && (
                                                    <Checkbox value={'adfasdf'}>钵钵鸡</Checkbox>
                                                )}
                                                <div></div>
                                            </CheckboxGroup>
                                        </div>
                                    </div>
                                    <div className="xhm-form-row">
                                        <span className="xhm-form-label">什么时候吃:</span>
                                        <div className="xhm-form-input-container">
                                            <RadioboxGroup
                                                value="evening"
                                                onChange={console.log}
                                                name="xkeaWantTime"
                                            >
                                                <Radiobox value="morning">早上</Radiobox>
                                                <Radiobox value="afternoon">中午</Radiobox>
                                                <Radiobox value="evening">晚上</Radiobox>
                                            </RadioboxGroup>
                                        </div>
                                    </div>

                                    <div className="xhm-form-row">
                                        <span className="xhm-form-label">填个备注吧:</span>
                                        <div className="xhm-form-input-container">
                                            <div className="xhm-form-input-wrap">
                                                <input
                                                    type="text"
                                                    defaultValue={''}
                                                    name="remark"
                                                ></input>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="xhm-form-row">
                                        <span className="xhm-form-label">想吃什么:</span>
                                        <div className="xhm-form-input-container">
                                            <Select onChange={console.log} value={''}>
                                                <Select.Option value={'钵钵鸡'}>
                                                    <div>
                                                        <span>
                                                            <span>钵钵鸡 </span>
                                                        </span>
                                                        <span> xka 最爱</span>
                                                    </div>
                                                </Select.Option>
                                                <Select.Option value={'火锅'}>火锅</Select.Option>
                                            </Select>
                                        </div>
                                    </div>

                                    <div className="xhm-form-row">
                                        <div style={{ width: '300px', textAlign: 'right' }}>
                                            <CCButton>Cancel</CCButton>
                                            <CCButton type="primary">Submit</CCButton>
                                        </div>
                                    </div>
                                </div>
                            </Form>
                            <div>
                                <span
                                    onClick={() => {
                                        this.state.checkedFoods = ['hotPot', 'boboChicken', 'fish'];
                                        console.log(this.state);
                                        this.setState({
                                            checkedFoods: this.state.checkedFoods,
                                            dateRange: ['2021-07-01', '2021-08-20'],
                                            hoverSelectedStartDate: '2021-07-01',
                                            hoverSelectedEndDate: '2021-08-20'
                                        });
                                    }}
                                >
                                    Update Props
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <Modal toggle={this.state.modalToggle} mode="visibility">
                    <div
                        onClick={() => this.setState({ modalToggle: false })}
                        style={{
                            width: '200px',
                            height: '200px',
                            borderRadius: '120px',
                            background: '#FFF',
                            border: '1px solid #ccc',
                            textAlign: 'center',
                            lineHeight: '200px'
                        }}
                    >
                        SOMETHING INNER
                    </div>
                </Modal>
            </div>
        );
    }

    render () {
        return (
            <div style={{ padding: '20px' }}>
                {/* <CCButton onClick={() => this.openConfirmDialog()}>Confirm</CCButton>
                <CCButton onClick={() => this.openAlertDialog()}>Alert</CCButton> */}

                {/* <LimitAsyncDemo /> */}

                <PieceList deleteAble addAble options={this.state.idTypes}></PieceList>

            </div>
        );
    }

    openConfirmDialog () {
        return Dialog.confirm({
            hideTitleBar: false,
            title: '确认当前操作',
            render: <div>执行 SG10001-65 分发任务</div>
        }).then(() => {
            Message.success('已操作成功')
        }).catch(() => {
            Message.error('已撤销操作')
        });
    }

    openAlertDialog () {
        return Dialog.alert({
            title: '详细信息',
            render: <div style={{ maxWidth: '80%' }}>{JSON.stringify({
  "env": "production",
  "mongodb": {},
  "mysql": {
    "host": "192.168.10.34",
    "poolSize": "20",
    "user": "root",
    "password": "3VKmxwHQ",
    "database": "segmentation",
    "port": "3306",
    "timezone": "+08:00"
  },
  "serverSideMysql": {
    "host": "192.168.10.34",
    "poolSize": "20",
    "user": "root",
    "password": "3VKmxwHQ",
    "database": "segmentation",
    "timezone": "+08:00"
  }
})}</div>
        })
    }
}

// export default function TestAsyncHook () {
//     const aRef = useRef({a: 1});
//     let [ data, setData ] = useState(aRef.current);
//
//     let asyncChange = function () {
//         setTimeout(function () {
//             console.log(JSON.stringify(data));
//
//             setData({ a: data.a + 1 });
//         }, 3000);
//
//         setData({ a: data.a + 2 });
//     }
//
//     return (
//         <div>
//             { data.a }
//             <div>
//                 <CCButton onClick={asyncChange}> ASYNC </CCButton>
//             </div>
//         </div>
//
//     );
// }
