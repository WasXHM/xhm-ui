import React, { Component } from 'react';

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
  constructor(props) {
    super(props);

    this.state = {};
    this.state.dataSource = [];
    this.fetchDataList.bind(this);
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
        data: data => data.age,
        // percentWidth: '10'
        sort: {
          enable: true,
          // direction: 'asc',
          // onChange: sortDirection => {
          //     console.log("sortDirection", sortDirection);
          //
          //   // this.fetchDataList({ direction: sortDirection, field: 'age' });
          // }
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
          onChange: sortDirection => {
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

    this.state.rowSelection = {
      type: 'checkbox',
      key: 'key',
      data: function (data) {
        return data && data['nickName'] && 'WAS-' + data['nickName'];
      },
      onChange: console.log
    };
  }

  fetchDataList(sort) {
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
        this.state.dataSource.sort(function (l, r) {
          return l[sort.field] - r[sort.field];
        });
      } else if (sort && sort.direction == 'desc') {
        this.state.dataSource.sort(function (l, r) {
          return r[sort.field] - l[sort.field];
        });
      }
      this.setState({
        loading: this.state.loading,
        dataSource: this.state.dataSource
      });
    });
  }

  render() {
    return (
      <div>
        <Table
          loading={this.state.loading}
          dataSource={this.state.dataSource}
          columns={this.state.columns}
          rowSelection={this.state.rowSelection}
        ></Table>
      </div>
    );
  }

  componentDidMount() {
    this.fetchDataList();
  }
}
