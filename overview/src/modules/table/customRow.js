import React, { Component } from 'react';

import { Table } from 'xhm-ui';

const dataList = [
    {
        id: 'xhm',
        key: '1',
        name: '小红帽',
        nickName: '晚安说-XHM',
        age: 25,
        weight: 44,
        address: '闵行-七宝',
        favorite: ['草莓', '西瓜', '火锅', '钵钵鸡'],
        birthday: '1994-11-13',
        nickNameFilterKey: '晚安说',
        addressFilterKey: '上海'
    },
    {
        id: 'dhl',
        key: '2',
        name: '大灰狼',
        nickName: '晚安说-DHL',
        age: 32,
        weight: 58,
        address: '闵行-九亭',
        favorite: ['火龙果', '柚子', '猪手爪', '烤鱼'],
        birthday: '1990-10-08',
        nickNameFilterKey: '晚安说',
        addressFilterKey: '上海'
    },
    {
        id: 'doraemon',
        key: '3',
        name: '哆啦A梦',
        nickName: 'Doraemon',
        age: 1000,
        weight: 20,
        address: '日本富山县',
        favorite: ['铜锣烧'],
        birthday: '1000-08-08',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat Three Color Cat Three Color Cat Three Color Cat',
        // nickName: 'Three Color Cat Three Color Cat Three Color Cat Three Color Cat Three Color Cat Three Color Cat Three Color Cat Three Color Cat Three Color Cat Three Color Cat Three Color Cat Three Color Cat Three Color Cat Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头'],
        birthday: '2020-03-01',
        nickNameFilterKey: 'Cat',
        addressFilterKey: '日本'
    }
];

export default class TableDemo extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.dataSource = [];
        this.fetchDataList.bind(this);
        this.state.columns = [
            {
                title: '姓名',
                dataIndex: 'name',
                key: 'name',
                data: data => data.name,
                cellStyle: {
                    // minWidth: '200px'
                    minWidth: '50px'
                },
                percentWidth: '20',
                fix: true
            },
            {
                title: '昵称',
                dataIndex: 'nickName',
                key: 'nickName',
                data: data => data.nickName,
                filter: {
                    search: true,
                    bulk: true,
                    dataSource: [
                        { name: '晚安说', value: '晚安说' },
                        { name: 'Cat', value: 'Cat' }
                    ],
                    value: this.filterOption && this.filterOption['nickName'],
                    onChange: filterValue => {
                        // debugger;
                        this.updateFilterOption('nickName', filterValue);
                        this.fetchDataList();
                    }
                },
                percentWidth: 40,
                cellStyle: {
                    textAlign: 'left',
                    // minWidth: '200px'
                },
                fix: false
            },
            {
                title: '地址',
                dataIndex: 'address',
                data: data => data.address,
                // key: 'address'
                filter: {
                    value: this.filterOption && this.filterOption['address'],
                    dataSource: [
                        { name: '上海', value: '上海' },
                        { name: '日本', value: '日本' }
                    ],
                    onChange: filterValue => {
                        this.updateFilterOption('address', filterValue);
                        this.fetchDataList();
                    }
                },
                percentWidth: 20,
                cellStyle: {
                    textAlign: 'left',
                    // minWidth: '200px'
                }
            },
            {
                title: '生日',
                dataIndex: 'birthday',
                data: data => data.birthday,
                filter: {
                    value: this.filterOption && this.filterOption['birthday'],
                    type: 'date-range',
                    onChange: (filterValue) => {
                        this.updateFilterOption('birthday', filterValue);
                        this.fetchDataList();
                    }
                },
                percentWidth: 30,
                cellStyle: {
                    textAlign: 'left',
                    // minWidth: '200px'
                }
            },
            {
                title: '爱吃',
                dataIndex: 'favorite',
                key: 'favorite',
                // data: function (data) { return data && data['favorite'] && data['favorite'].join('·') },
                // percentWidth: '30',
                // percentWidth: 30,
                cellStyle: {
                    // minWidth: '400px'
                },
                render: function (data) {
                    return (
                        data &&
                        data['favorite'] &&
                        data['favorite'].map((fa, idx) => (
                            <span key={idx} className="favorite-tag" style={{}}>
                                {fa}
                            </span>
                        ))
                    );
                },
                fix: true
            }
        ];

        this.state.rowSelection = {
            type: 'checkbox',
            key: 'key',
            data: function (data) {
                return data && data['nickName'] && 'WAS-' + data['nickName'];
            },
            onChange: console.log
        };
    }

    updateFilterOption(key, value) {
        this.filterOption = this.filterOption || {};
        this.filterOption[key] = value;
    }

    filterDataSources(dataSource) {
        var filterOption = this.filterOption || {};
        if (filterOption['nickName'] && filterOption['nickName'].length > 0) {
            dataSource = (dataSource || []).filter(
                data => filterOption['nickName'].indexOf(data.nickNameFilterKey) > -1
            );
        }
        if (filterOption['address'] && filterOption['address'].length > 0) {
            dataSource = (dataSource || []).filter(
                data => filterOption['address'].indexOf(data.addressFilterKey) > -1
            );
        }
        if (filterOption['birthday'] && filterOption['birthday'].length > 1) {
            let startDate = filterOption['birthday'][0];
            let endDate = filterOption['birthday'][1];

            dataSource = (dataSource || []).filter(
                data => moment(data.birthday).unix() >= moment(startDate).unix() && moment(data.birthday).unix() <= moment(endDate).unix()
            );
        }
        return dataSource;
    }

    fetchDataList(filterValue) {
        this.state.loading = true;
        this.setState({ loading: this.state.loading });

        return new Promise(function (resolve) {
            return setTimeout(function () {
                return resolve([].concat(dataList));
            }, 1500);
        }).then(dataSource => {
            this.state.loading = false;
            this.state.dataSource = this.filterDataSources(dataSource);
            // debugger

            this.setState({
                loading: this.state.loading,
                dataSource: this.state.dataSource
            });
        });
    }

    componentDidMount() {
        this.fetchDataList();
    }

    render() {
        return <Table loading={this.state.loading} dataSource={this.state.dataSource} columns={this.state.columns} rowSelection={this.state.rowSelection}></Table>;
    }
}
