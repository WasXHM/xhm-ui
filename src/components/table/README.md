#### Table 组件功能 Api 描述

---

样式参照墨客 https://app.mockplus.cn/app/xSIVqCAMqaD/specs/gy8wypcwMF

##### PROPS

| 参数         | 说明           | 类型           | (可选)值(示例)                                                           |
| ------------ | -------------- | -------------- | ------------------------------------------------------------------------ |
| loading      | 加载数据中     | Boolen         | true/false ( 个人习惯，如非必要，loading 状态可在 table 组件外层管理。 ) |
| dataSource   | 数据源         | Array/Function | 详见下文                                                                 |
| columns      | 列定义         | Array          | 详见下文                                                                 |
| rowSelection | 选中模式配置项 | Boolen/Object  | true 等价于{ type: 'checkbox' }; Object 各配置详见下文                   |

##### dataSource

数据源 Array 类型 ， 数组元素为任意结构 JSON 对象， 结构需要统一。

```javascript
const dataSource = [
    ...
    {
        key: '1',
        name: '小红帽',
        nickName: 'XHM',
        age: 25,
        address: '西湖区湖底公园1号',
        favorite: ['草莓', '西瓜', '火锅', '钵钵鸡']
    },
    ...
    {
        key: '4',
        name: '三花田园猫',
        nickName: 'Three Color Cat',
        age: 0.2,
        address: '宜山路900号',
        favorite: ['鱼', '旺仔小馒头']
    }
    ...
];
```

<应该不需要>数据源 Function 类型 ， 方法执行 返回 Array 或 Resolve 结果为 Array 的 Promise</应该不需要>

```javascript
const dataSource = function () {};
```

##### columns

Table 列配置

| 字段          | 说明                                       | 类型                                     | (可选)值(示例)                                                                                           |
| ------------- | ------------------------------------------ | ---------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| title         | 列名称                                     | String                                   |                                                                                                          |
| percentWidth  | 列尺寸百分比                               | 0 < Number < 100                         | 如果不设置，默认会平分剩余尺寸                                                                           |
| dataIndex/key | 当前列在 dataSource 当前行对象中的取值索引 | String/Number                            | 优先级从前到后降序排列                                                                                   |
| data          | 当前列数据获取方式                         | Function ( data: dataSource 当前行对象 ) | function (data) { return data && data['nickName'] && ( "WAS-" + data['nickName']) } 优先级大于 dataIndex |
| render        | 当前列组件渲染方式(定制化 Cell 组件)       | Function/Component                       | function (data) { return React Component Instance } 优先级大于 data                                      |
| sort          | 当前列排序配置                             | Object                                   | 详见下文 "columns[i].sort"                                                                               |

```javascript
const columns = [
    {
        title: 'ID',
        dataIndex: 'key',
        key: 'key'
        // percentWidth: '10'
    },
    ...{
        title: '昵称',
        dataIndex: 'nickName',
        key: 'nickName',
        data: function (data) {
            return data && data['nickName'] && 'WAS-' + data['nickName'];
        }
        // percentWidth: '20'
    },
    ...{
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
```

##### columns[i].sort

当前列 排序配置

| 字段     | 说明                 | 类型                    | (可选)值(示例)                                                                 |
| -------- | -------------------- | ----------------------- | ------------------------------------------------------------------------------ |
| enable   | 是否开启             | Boolean                 | true/false                                                                     |
| onChange | 改变排序方式后的回调 | Function (direction) {} | 参数 direction 出自以下枚举： ('none'/''/null)-不排序; 'asc'-升序; 'desc'-降序 |

```javascript
const columns = [
    ...
    {
      title: '年龄',
      dataIndex: 'age',
      sort: {
          enable: 'true',
          onChange: function (direction) {
              fetchDataList(direction) // 根据排序方式重新获取数据列表
          }
      }
      // percentWidth: '10'
    },
    ...
];
```

##### columns[i].filter

当前列 筛选配置

| 字段       | 说明                          | 类型                      | (可选)值(示例)                                          |
| ---------- | ----------------------------- | ------------------------- | ------------------------------------------------------- |
| enable     | 是否开启                      | Boolean                   | true/false                                              |
| type       | 默认筛选方式                  | String                    | 'dataSource'-数据源方式(默认), 'dateRange'-日期范围 ... |
| dataSource | type 为默认值时作为筛选数据源 | Array                     | [ ... { name: '', value: '' } ... ]                     |
| onChange   | 改变筛选方式后的回调          | Function (filterValue) {} | 参数 filterValue 视不同情况而定                         |
| render     | 定制筛选弹框内容组件          | class/function            | 组件 props 中会提供以下方法： 1. close-用于关闭弹框...  |

```javascript
const columns = [
    ...
    {
      title: '年龄',
      dataIndex: 'age',
      sort: {
          enable: 'true',
          onChange: function (direction) {
              fetchDataList(direction) // 根据排序方式重新获取数据列表
          }
      }
      // percentWidth: '10'
    },
    ...
];
```

##### rowSelection

选中模式配置项

| 字段          | 说明                                           | 类型                                         | (可选)值(示例)                                                                                           |
| ------------- | ---------------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| type          | 选中类型                                       | String                                       | 'checkbox'(默认)/'radiobox'                                                                              |
| dataIndex/key | 选择标识值在 dataSource 当前行对象中的取值索引 | String                                       | 优先级从前到后降序排列                                                                                   |
| data          | 选择标识值数据获取方式                         | Function ( data: dataSource 当前行对象 )     | function (data) { return data && data['nickName'] && ( "WAS-" + data['nickName']) } 优先级大于 dataIndex |
| onChange      | 选中状态改变回掉                               | Function ( selectedData: 选中标识值数组 ) {} |                                                                                                          |

```javascript
const rowSelection = {
    type: 'checkbox',
    // getValue: function (data) { return data.value; }
    dataIndex: 'key',
    key: 'key',
    data: function (data) {
        return data;
    },
    onChange: function (selectedData) {}
};
```
