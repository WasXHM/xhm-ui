import React, { Component, useEffect, useState } from 'react';

import { Table, SuperSelect as Select, Input, Button } from 'xhm-ui';

export default function (props) {
    let [loading, setLoading] = useState(true);
    let [dataSource, setDataSource] = useState([]);
    let [dataAllCompleted, setDataAllCompleted] = useState(false);

    const addressList = [
        {
            province: 'jiangsu',
            name: '江苏',
            cities: [
                { id: 'nanjing', name: '南京' },
                { id: 'suzhou', name: '苏州' },
                { id: 'nantong', name: '南通' },
                { id: 'yancheng', name: '盐城' }
            ]
        },
        {
            province: 'shanxi',
            name: '陕西',
            cities: [
                { id: 'xian', name: '西安' },
                { id: 'yulin', name: '榆林' },
                { id: 'weinan', name: '渭南' }
            ]
        }
    ];

    function addMember() {
        setDataSource([].concat(dataSource).concat({}));
    }

    function updateName(value, index) {
        dataSource && dataSource[index] && (dataSource[index].name = value);
        setDataSource([].concat(dataSource));
    }

    function updateNickName(value, index) {
        dataSource && dataSource[index] && (dataSource[index].nickName = value);
        setDataSource([].concat(dataSource));
    }

    function updateProvince(value, index) {
        dataSource && dataSource[index] && (dataSource[index].province = value);
        dataSource && dataSource[index] && (dataSource[index].city = null);
        setDataSource([].concat(dataSource));
    }

    function updateCity(value, index) {
        dataSource && dataSource[index] && (dataSource[index].city = value);
        setDataSource([].concat(dataSource));
    }

    function submit() {
        alert(JSON.stringify(dataSource, null, 4));
    }

    useEffect(function () {
        setTimeout(function () {
            setDataSource([
                {
                    key: '1',
                    name: '小红帽',
                    nickName: 'XHM',
                    age: 25,
                    address: '西湖区湖底公园1号',
                    favorite: ['草莓', '西瓜', '火锅', '钵钵鸡']
                },
                {
                    key: '2',
                    name: '大灰狼',
                    nickName: 'DHL',
                    age: 32,
                    address: '西湖区湖底公园1号',
                    favorite: ['火龙果', '柚子', '猪手爪', '烤鱼']
                }
            ]);
            setLoading(false);
        }, 1000);
    }, []);

    useEffect(
        function () {
            if (!loading && dataSource) {
                let completed = dataSource.length > 0;

                for (let i = 0; i < dataSource.length; i++) {
                    let row = dataSource[i];
                    completed = completed && row.name && row.nickName && row.province && row.city;
                }

                setDataAllCompleted(completed);
            }
        },
        [dataSource]
    );

    let columns = [
        {
            title: '姓名',
            dataIndex: 'name',
            key: 'name',
            render: function (data, index) {
                return (
                    <Input
                        require
                        value={data.name}
                        onChange={function (value) {
                            updateName(value, index);
                        }}
                    ></Input>
                );
            }
        },
        {
            title: '昵称',
            dataIndex: 'nickName',
            key: 'nickName',
            render: function (data, index) {
                return (
                    <Input
                        require
                        value={data.nickName}
                        onChange={function (value) {
                            updateNickName(value, index);
                        }}
                    ></Input>
                );
            }
        },
        {
            title: '省份',
            key: 'province',
            render: function (data, index) {
                let provinceList = addressList.map(function (p) {
                    return {
                        id: p.province,
                        name: p.name
                    };
                });

                return (
                    <span style={{ textAlign: 'left' }}>
                        <Select
                            require
                            value={data.province}
                            options={provinceList}
                            onChange={function (value) {
                                updateProvince(value, index);
                            }}
                        ></Select>
                    </span>
                );
            }
        },
        {
            title: '城市',
            key: 'city',
            render: function (data, index) {
                let province = addressList.find(p => p.province === data.province);

                let cityList = province && province.cities;

                return (
                    <span style={{ textAlign: 'left' }}>
                        <Select
                            require
                            multi
                            value={data.city}
                            options={cityList}
                            onChange={function (value) {
                                updateCity(value, index);
                            }}
                        ></Select>
                    </span>
                );
            }
        }
    ];

    return (
        <div>
            <Table dataSource={dataSource} columns={columns} loading={loading}></Table>
            <div style={{ borderTop: '1px solid #e0e0e0', padding: '4px 0' }}>
                <Button onClick={addMember}>添加成员</Button>
                <Button onClick={submit} disabled={!dataAllCompleted}>
                    提交
                </Button>
            </div>
            <pre
                style={{
                    color: '#1890ff',
                    fontSize: '11px',
                    fontFamily: 'Monaco, Menlo, Consolas, DejaVu Sans Mono, monospace'
                }}
            >
                {JSON.stringify(dataSource, null, 4)}
            </pre>
        </div>
    );
}
