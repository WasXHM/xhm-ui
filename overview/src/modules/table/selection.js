import React, { Component } from 'react';

import { Table } from 'xhm-ui';

export default class TableDemo extends Component {
    constructor(props) {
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
                data: data => data.name
                // percentWidth: '20'
            },
            {
                title: '昵称',
                dataIndex: 'nickName',
                key: 'nickName',
                data: function (data) {
                    return data && data['nickName'] && 'WAS-' + data['nickName'];
                }
                // percentWidth: '20'
            },
            {
                title: '年龄',
                dataIndex: 'age',
                key: 'age',
                data: data => data.age
                // percentWidth: '10'
            },
            {
                title: '爱吃',
                dataIndex: 'favorite',
                key: 'favorite',
                // data: function (data) { return data && data['favorite'] && data['favorite'].join('·') },
                percentWidth: '30',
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
                }
            }
        ];

        // this.state.rowSelection = ;

        this.state.selectedRows = [];
    }

    render() {
        return (
            <div>
                <Table
                    dataSource={this.state.dataSource}
                    columns={this.state.columns}
                    rowSelection={{
                        type: 'checkbox',
                        key: 'key',
                        value: this.state.selectedRows,
                        onChange: (selectedRows) => {
                            // debugger
                            this.setState({ selectedRows: selectedRows });
                        }
                    }}
                ></Table>
                <p style={{ marginTop: '10px', color: '#5f6b73' }}>
                    已选行：{this.state.selectedRows.join(', ') || '暂无'}
                </p>
            </div>
        );
    }
}
