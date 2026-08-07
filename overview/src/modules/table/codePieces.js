const commonTable = `import React, { Component } from 'react';

import { Table } from 'xhm-ui';

export default class TableDemo extends Component {
    constructor (props) {
        super(props);

        this.state = {};
        this.state.dataSource = [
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
            },
            {
                key: '3',
                name: '哆啦A梦',
                nickName: 'Doraemon',
                age: 1000,
                address: '日本富山县',
                favorite: ['铜锣烧']
            },
            {
                key: '4',
                name: '三花田园猫',
                nickName: 'Three Color Cat',
                age: 0.2,
                address: '宜山路900号',
                favorite: ['鱼', '旺仔小馒头']
            }
        ];
        this.state.columns = [
            {
              title: 'ID',
              dataIndex: 'key',
              key: 'key',
              data: data => data.key,
              percentWidth: '5'
            },
            {
              title: '姓名',
              dataIndex: 'name',
              key: 'name',
              data: data => data.name,
              // percentWidth: '20'
            },
            {
              title: '昵称',
              dataIndex: 'nickName',
              key: 'nickName',
              data: function (data) { return data && data['nickName'] && ( "WAS-" + data['nickName']) },
              // percentWidth: '20'
            },
            {
              title: '年龄',
              dataIndex: 'age',
              key: 'age',
              data: data => data.age,
              percentWidth: '10'
            },
            {
              title: '爱吃',
              dataIndex: 'favorite',
              key: 'favorite',
              // data: function (data) { return data && data['favorite'] && data['favorite'].join('·') },
              percentWidth: '30',
              render: function (data) {
                  return data && data['favorite'] && data['favorite'].map((fa, idx) => (<span key={idx} className="favorite-tag" style={{  }}>{fa}</span>))
              }
            }
        ];
    }

    render () {
        return (
            <Table dataSource={this.state.dataSource} columns={this.state.columns}></Table>
        );
    }
}
`;

const size = `
import React, { Component } from 'react';

import { Table } from 'xhm-ui';

export default function (props) {
    return (
        <Table 
            size="tiny"
            dataSource={props.dataSource} 
            columns={props.columns} 
        />
    );
}
`;

const rowSelection = `import React, { Component } from 'react';

import { Table } from 'xhm-ui';

export default class TableDemo extends Component {
    constructor (props) {
        super(props);

        this.state = {};
        this.state.dataSource = [
            {
                id: 'xhm',
                key: '1',
                name: '小红帽',
                nickName: 'XHM',
                age: 25,
                address: '西湖区湖底公园1号',
                favorite: ['草莓', '西瓜', '火锅', '钵钵鸡']
            },
            {
                id: 'dhl',
                key: '2',
                name: '大灰狼',
                nickName: 'DHL',
                age: 32,
                address: '西湖区湖底公园1号',
                favorite: ['火龙果', '柚子', '猪手爪', '烤鱼']
            },
            {
                id: 'doraemon',
                key: '3',
                name: '哆啦A梦',
                nickName: 'Doraemon',
                age: 1000,
                address: '日本富山县',
                favorite: ['铜锣烧']
            },
            {
                id: 'threeColorCat',
                key: '4',
                name: '三花田园猫',
                nickName: 'Three Color Cat',
                age: 0.2,
                address: '宜山路900号',
                favorite: ['鱼', '旺仔小馒头']
            }
        ];
        this.state.columns = [
            // {
            //   title: 'ID',
            //   dataIndex: 'key',
            //   key: 'key',
            //   // percentWidth: '10'
            // },
            {
              title: '姓名',
              dataIndex: 'name',
              key: 'name',
              data: data => data.name,
              // percentWidth: '20'
            },
            {
              title: '昵称',
              dataIndex: 'nickName',
              key: 'nickName',
              data: function (data) { return data && data['nickName'] && ( "WAS-" + data['nickName']) },
              // percentWidth: '20'
            },
            {
              title: '年龄',
              dataIndex: 'age',
              key: 'age',
              data: data => data.age,
              // percentWidth: '10'
            },
            {
              title: '爱吃',
              dataIndex: 'favorite',
              key: 'favorite',
              // data: function (data) { return data && data['favorite'] && data['favorite'].join('·') },
              percentWidth: '30',
              render: function (data) {
                  return data && data['favorite'] && data['favorite'].map((fa, idx) => (<span key={idx} className="favorite-tag" style={{  }}>{fa}</span>))
              }
            }
        ];

        this.state.rowSelection = {
            type: 'checkbox',
            key: 'key',
            data: function (data) { return data && data['nickName'] && ( "WAS-" + data['nickName']) },
            onChange: console.log
        };
    }

    render () {
        return (
            <div>
                <Table
                    dataSource={this.state.dataSource}
                    columns={this.state.columns}
                    rowSelection={this.state.rowSelection}
                >
                </Table>
            </div>
        );
    }
}
`;
const dataSource = `import React, { Component } from 'react';

import { Table } from 'xhm-ui';

const dataList = [
    {
        id: 'xhm',
        key: '1',
        name: '小红帽',
        nickName: 'XHM',
        age: 25,
        weight: 44,
        address: '西湖区湖底公园1号',
        favorite: ['草莓', '西瓜', '火锅', '钵钵鸡']
    },
    {
        id: 'dhl',
        key: '2',
        name: '大灰狼',
        nickName: 'DHL',
        age: 32,
        weight: 58,
        address: '西湖区湖底公园1号',
        favorite: ['火龙果', '柚子', '猪手爪', '烤鱼']
    },
    {
        id: 'doraemon',
        key: '3',
        name: '哆啦A梦',
        nickName: 'Doraemon',
        age: 1000,
        weight: 20,
        address: '日本富山县',
        favorite: ['铜锣烧']
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头']
    }
];

const dataPageData = {
    total: 199,
    pageIndex: 1,
    pageSize: 10,
    list: dataList
};

export default class TableDemo extends Component {
    constructor (props) {
        super(props);

        this.state = {};
        this.state.dataSource = [];
        this.fetchDataList.bind(this);
        this.state.columns = [
            {
              title: 'ID',
              dataIndex: 'key',
              key: 'key',
              data: data => data.key,
              // percentWidth: '10'
            },
            {
              title: '姓名',
              dataIndex: 'name',
              key: 'name',
              data: data => data.name,
              // percentWidth: '20'
            },
            {
              title: '昵称',
              dataIndex: 'nickName',
              key: 'nickName',
              data: function (data) { return data && data['nickName'] && ( "WAS-" + data['nickName']) },
              // percentWidth: '20'
            },
            {
              title: '年龄',
              dataIndex: 'age',
              key: 'age',
              data: data => data.age,
              // percentWidth: '10'
            },
            {
              title: '体重',
              dataIndex: 'weight',
              key: 'weight',
              data: data => data.weight,
            },
            {
              title: '爱吃',
              dataIndex: 'favorite',
              key: 'favorite',
              // data: function (data) { return data && data['favorite'] && data['favorite'].join('·') },
              percentWidth: '30',
              render: function (data) {
                  return data && data['favorite'] && data['favorite'].map((fa, idx) => (<span key={idx} className="favorite-tag" style={{  }}>{fa}</span>))
              }
            }
        ];

        this.state.rowSelection = {
            type: 'checkbox',
            key: 'key',
            data: function (data) { return data && data['nickName'] && ( "WAS-" + data['nickName']) },
            onChange: console.log
        };
    }

    fetchDataList (pageOption) {
        this.state.loading = true;
        this.setState({ loading: this.state.loading });

        return new Promise(function (resolve) {
            return setTimeout(function () {
                if (pageOption) {
                    dataPageData.pageIndex = pageOption.pageIndex;
                    dataPageData.pageSize = pageOption.pageSize;
                    dataPageData.list = [].concat(dataList.map(item => Object.assign({}, item, { key: item.key + '_' + pageOption.pageIndex })))
                }
                return resolve({...dataPageData});
            }, 1500);
        }).then(dataSource => {
            this.state.loading = false;
            this.state.dataSource = dataSource.list;
            this.setState({
                loading: this.state.loading,
                dataSource: this.state.dataSource,
                pagination: {
                    total: dataSource.total, pageIndex: dataSource.pageIndex,
                    onChange: this.fetchDataList.bind(this)
                }
            });
        });
    }

    render () {
        return (
            <div>
                <Table
                    loading={this.state.loading}
                    dataSource={this.state.dataSource}
                    columns={this.state.columns}
                    rowSelection={this.state.rowSelection}
                    pagination={this.state.pagination}
                >
                </Table>
            </div>
        );
    }

    componentDidMount () {
        this.fetchDataList();
    }
}
`;
const sort = `import React, { Component } from 'react';

import { Table } from 'xhm-ui';

const dataList = [
    {
        id: 'xhm',
        key: '1',
        name: '小红帽',
        nickName: 'XHM',
        age: 25,
        weight: 44,
        address: '西湖区湖底公园1号',
        favorite: ['草莓', '西瓜', '火锅', '钵钵鸡']
    },
    {
        id: 'dhl',
        key: '2',
        name: '大灰狼',
        nickName: 'DHL',
        age: 32,
        weight: 58,
        address: '西湖区湖底公园1号',
        favorite: ['火龙果', '柚子', '猪手爪', '烤鱼']
    },
    {
        id: 'doraemon',
        key: '3',
        name: '哆啦A梦',
        nickName: 'Doraemon',
        age: 1000,
        weight: 20,
        address: '日本富山县',
        favorite: ['铜锣烧']
    },
    {
        id: 'threeColorCat',
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat',
        age: 0.2,
        weight: 8,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头']
    }
];

export default class TableDemo extends Component {
    constructor (props) {
        super(props);

        this.state = {};
        this.state.dataSource = []; this.fetchDataList.bind(this);
        this.state.columns = [
            // {
            //   title: 'ID',
            //   dataIndex: 'key',
            //   key: 'key',
            //   // percentWidth: '10'
            // },
            {
              title: '姓名',
              dataIndex: 'name',
              key: 'name',
              data: data => data.name,
              // percentWidth: '20'
            },
            {
              title: '昵称',
              dataIndex: 'nickName',
              key: 'nickName',
              data: function (data) { return data && data['nickName'] && ( "WAS-" + data['nickName']) },
              // percentWidth: '20'
            },
            {
              title: '年龄',
              dataIndex: 'age',
              key: 'age',
              data: data => data.age,
              // percentWidth: '10'
              sort: {
                  enable: true,
                  // direction: 'asc',
                  onChange: (sortDirection) => {
                      this.fetchDataList({ direction: sortDirection, field: 'age' });
                  }
              }
            },
            {
              title: '体重',
              dataIndex: 'weight',
              key: 'weight',
              data: data => data.weight,
              // percentWidth: '10'
              sort: {
                  enable: true,
                  // direction: 'asc',
                  onChange: (sortDirection) => {
                      this.fetchDataList({ direction: sortDirection, field: 'weight' });
                  }
              }
            },
            {
              title: '爱吃',
              dataIndex: 'favorite',
              key: 'favorite',
              // data: function (data) { return data && data['favorite'] && data['favorite'].join('·') },
              percentWidth: '30',
              render: function (data) {
                  return data && data['favorite'] && data['favorite'].map((fa, idx) => (<span key={idx} className="favorite-tag" style={{  }}>{fa}</span>))
              }
            }
        ];

        this.state.rowSelection = {
            type: 'checkbox',
            key: 'key',
            data: function (data) { return data && data['nickName'] && ( "WAS-" + data['nickName']) },
            onChange: console.log
        };
    }

    fetchDataList (sort) {
        this.state.loading = true;
        this.setState({ loading: this.state.loading });

        return new Promise(function (resolve) {
            return setTimeout(function () {
                return resolve([].concat(dataList));
            }, 1500);
        }).then(dataSource => {
            this.state.loading = false;
            this.state.dataSource = dataSource;
            // debugger
            if (sort && sort.direction == 'asc') {
                this.state.dataSource.sort(function (l, r) { return l[sort.field] - r[sort.field] });
            } else if (sort && sort.direction == 'desc') {
                this.state.dataSource.sort(function (l, r) { return r[sort.field] - l[sort.field] });
            }
            this.setState({
                loading: this.state.loading,
                dataSource: this.state.dataSource
            });
        });
    }

    render () {
        return (
            <div>
                <Table
                    loading={this.state.loading}
                    dataSource={this.state.dataSource}
                    columns={this.state.columns}
                    rowSelection={this.state.rowSelection}
                >
                </Table>
            </div>
        );
    }

    componentDidMount () {
        this.fetchDataList();
    }
}
`;
const filter = `import React, { Component } from 'react';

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
        nickName: 'Three Color Cat',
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
    constructor (props) {
        super(props);

        this.state = {};
        this.state.dataSource = []; this.fetchDataList.bind(this);
        this.state.columns = [
            {
              title: '姓名',
              dataIndex: 'name',
              key: 'name',
              data: data => data.name,
              // percentWidth: '20'
            },
            {
              title: '昵称',
              dataIndex: 'nickName',
              key: 'nickName',
              data: data => data.nickName,
              filter: {
                  dataSource: [{ name: '晚安说', value: '晚安说' }, { name: 'Cat', value: 'Cat' }],
                  value: null,
                  onChange: (filterValue) => {
                      this.updateFilterOption('nickName', filterValue)
                      this.fetchDataList();
                  },
              }
            },
            {
              title: '地址',
              dataIndex: 'address',
              data: data => data.address,
              // key: 'address'
              filter: {
                  value: null,
                  dataSource: [{ name: '上海', value: '上海' }, { name: '日本', value: '日本' }],
                  onChange: (filterValue) => {
                      this.updateFilterOption('address', filterValue)
                      this.fetchDataList();
                  },
              }
            },
            {
                title: '生日',
                dataIndex: 'birthday',
                data: data => data.birthday,
                filter: {
                    type: 'date-range',
                    onChange: () => {}
                }
            },
            {
              title: '爱吃',
              dataIndex: 'favorite',
              key: 'favorite',
              // data: function (data) { return data && data['favorite'] && data['favorite'].join('·') },
              percentWidth: '30',
              render: function (data) {
                  return data && data['favorite'] && data['favorite'].map((fa, idx) => (<span key={idx} className="favorite-tag" style={{  }}>{fa}</span>))
              }
            }
        ];

        this.state.rowSelection = {
            type: 'checkbox',
            key: 'key',
            data: function (data) { return data && data['nickName'] && ( "WAS-" + data['nickName']) },
            onChange: console.log
        };
    }

    updateFilterOption (key, value) {
        this.filterOption = this.filterOption || {};
        this.filterOption[key] = value;
    }

    filterDataSources (dataSource) {
        var filterOption = this.filterOption || {};
        if (filterOption['nickName'] && filterOption['nickName'].length > 0) {
            dataSource = (dataSource || []).filter(data => (filterOption['nickName'].indexOf(data.nickNameFilterKey) > -1));
        }
        if (filterOption['address'] && filterOption['address'].length > 0) {
            dataSource = (dataSource || []).filter(data => (filterOption['address'].indexOf(data.addressFilterKey) > -1));
        }
        return dataSource;
    }

    fetchDataList (filterValue) {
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

    render () {
        return (
            <div>
                <Table
                    loading={this.state.loading}
                    dataSource={this.state.dataSource}
                    columns={this.state.columns}
                    rowSelection={this.state.rowSelection}
                >
                </Table>
            </div>
        );
    }

    componentDidMount () {
        this.fetchDataList();
    }
}
`;

const mixedWidth = `import React, { useState } from 'react';

import { Button, Table } from 'xhm-ui';

const dataSource = [
    {
        id: 'TASK-1042',
        title: '补齐 Table 混合列宽算法',
        progress: '进行中',
        owner: '小红帽',
        updatedAt: '08-07 15:40'
    },
    {
        id: 'TASK-1038',
        title: '验证长标题、窄容器与横向滚动时的表头对齐',
        progress: '待验证',
        owner: '三花猫',
        updatedAt: '08-07 11:20'
    },
    {
        id: 'TASK-1029',
        title: '整理列宽 API 与迁移说明',
        progress: '已完成',
        owner: '哆啦A梦',
        updatedAt: '08-06 18:05'
    }
];

const columns = [
    {
        title: '任务编号 · 136px',
        dataIndex: 'id',
        width: 136,
        fixed: 'left'
    },
    {
        title: '任务标题 · auto',
        dataIndex: 'title',
        minWidth: 220,
        cellStyle: { textAlign: 'left' }
    },
    {
        title: '进度 · 18%',
        dataIndex: 'progress',
        width: '18%'
    },
    {
        title: '负责人 · 16%',
        dataIndex: 'owner',
        percentWidth: 16
    },
    {
        title: '更新时间 · 168px',
        dataIndex: 'updatedAt',
        cellStyle: { width: '168px' },
        fixed: 'right'
    }
];

export default function MixedWidthTableDemo() {
    const [compact, setCompact] = useState(false);

    return (
        <div>
            <Button onClick={() => setCompact(value => !value)}>
                切换为 {compact ? '920px' : '620px'} 容器
            </Button>
            <div
                style={{
                    width: compact ? 620 : 920,
                    maxWidth: '100%',
                    marginTop: 12,
                    transition: 'width 180ms ease'
                }}
            >
                <Table dataSource={dataSource} columns={columns} />
            </div>
        </div>
    );
}
`;

const activeTable = `
import React, { Component, useEffect, useState } from 'react';

import { Table, SuperSelect as Select, Input, Button } from 'xhm-ui';


export default function (props) {
    let [ loading, setLoading ] = useState(true);
    let [ dataSource, setDataSource ] = useState([]);
    let [ dataAllCompleted, setDataAllCompleted ] = useState(false);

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
        },
    ];

    function addMember () {
        setDataSource([].concat(dataSource).concat({}));
    }

    function updateName (value, index) {
        dataSource && dataSource[index] && (dataSource[index].name = value);
        setDataSource([].concat(dataSource));
    }

    function updateNickName (value, index) {
        dataSource && dataSource[index] && (dataSource[index].nickName = value);
        setDataSource([].concat(dataSource));
    }

    function updateProvince (value, index) {
        dataSource && dataSource[index] && (dataSource[index].province = value);
        dataSource && dataSource[index] && (dataSource[index].city = null);
        setDataSource([].concat(dataSource));
    }

    function updateCity (value, index) {
        dataSource && dataSource[index] && (dataSource[index].city = value);
        setDataSource([].concat(dataSource));
    }

    function submit () {
        alert(JSON.stringify(dataSource, null, 4))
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

    // dataSource 发生变化， 就去更新 completed 状态 ( 这就叫“副作用”, dataSource 变更的副作用 就是 completed 状态的变更 )
    useEffect(function () {
        if (!loading && dataSource) {
            let completed = dataSource.length > 0;

            for (let i = 0; i < dataSource.length; i++) {
                let row = dataSource[i];
                completed = completed && (
                    row.name && row.nickName && row.province && row.city
                );
            }

            setDataAllCompleted(completed);
        }
    }, [ dataSource ]);

    let columns = [
        {
          title: '姓名',
          dataIndex: 'name',
          key: 'name',
          render: function (data, index) {
              return <Input require value={data.name} onChange={function (value) { updateName(value, index) }}></Input>
          }
        },
        {
            title: '昵称',
            dataIndex: 'nickName',
            key: 'nickName',
            render: function (data, index) {
                return <Input require value={data.nickName} onChange={function (value) { updateNickName(value, index) }}></Input>
            }
        },
        {
            title: '省份',
            key: 'province',
            render: function (data, index) {
                let provinceList = addressList.map(function (p) {
                    return ({
                        id: p.province,
                        name: p.name
                    });
                });

                return <span style={{ textAlign: 'left' }}><Select require value={data.province} options={provinceList} onChange={ function (value) { updateProvince(value, index); } }></Select></span>
            }
        },
        {
            title: '城市',
            key: 'city',
            render: function (data, index) {
                let province = addressList.find(p => ( p.province === data.province ));

                let cityList = province && province.cities;

                return <span style={{ textAlign: 'left' }}><Select require value={data.city} options={cityList} onChange={ function (value) { updateCity(value, index); } }></Select></span>
            }
        }
    ];

    return (
        <div>
            <Table dataSource={dataSource} columns={columns} loading={loading}></Table>
            <div style={{ borderTop: '1px solid #e0e0e0', padding: '4px 0' }}>
                <Button onClick={addMember}>添加成员</Button>
                <Button onClick={submit} disabled={!dataAllCompleted}>提交</Button>
            </div>
            <pre style={{ color: "#1890ff", fontSize: "11px", fontFamily: "Monaco, Menlo, Consolas, DejaVu Sans Mono, monospace" }}>{JSON.stringify(dataSource, null, 4)}</pre>
        </div>
    );
}

`;

export default {
    commonTable: commonTable,
    size: size,
    rowSelection: rowSelection,
    dataSource: dataSource,
    sort: sort,
    filter: filter,
    mixedWidth: mixedWidth,
    activeTable: activeTable
};
