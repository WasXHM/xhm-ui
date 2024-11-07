# ActiveTabs 动态标签页

> 样式参照： https://app.mockplus.cn/app/xSIVqCAMqaD/specs/UVUDizFtGn
>
> Create Time：2021-10-28
>
> Last Modify : 2021-10-28
>
> Author: wise

<br />

## 特性

1. 选项卡上可以显示状态，目前支持“加载中”、“成功”、“异常”；
2. 超出父容器宽度的选项卡会被收起，可以通过下拉菜单访问；
3. 提供了“新增”按钮及 `onAdd` 回调；
4. 未选中的选项卡提供了 hover 状态下的“关闭”按钮，除了基本的 `onClose` 回调之外，还可以通过 `closeActions` 配置下拉菜单，以扩展更多“关闭”功能。

<br/>

## 基本用法

```react
import { ActiveTabs } from 'xhm-ui';

const Demo = function (props) {
  const onTabClick = (v) => {
    console.log('activeTabId', v);
  };
  return (
    <ActiveTabs active="boboChicken" onTabClick={onTabClick}>
      <ActiveTabs.Content tabId="boboChicken" title="boboChicken" status="loading">
        <div>钵钵鸡制作步骤... </div>
      </ActiveTabs.Content>
      <ActiveTabs.Content tabId="fish" title="烤鱼" status="success">
        <div>烤鱼制作步骤... </div>
      </ActiveTabs.Content>
      <ActiveTabs.Content tabId="riceNoodle" title="螺狮粉" status="error">
        <div>螺狮粉制作步骤... </div>
      </ActiveTabs.Content>
    </ActiveTabs>
  );
};

export default Demo;

```

<br />

## 动态选项卡

```react
import React, { Component, useState } from 'react';
import { ActiveTabs } from 'xhm-ui';

const defaultList = [
    {
        id: 'boboChicken',
        title: '钵钵鸡',
        status: 'loading',
        content: <div>钵钵鸡制作步骤... </div>
    },
    {
        id: 'fish',
        title: '烤鱼',
        status: 'success',
        content: <div>烤鱼制作步骤... </div>
    },
    {
        id: 'riceNoodle1',
        title: '很长很长很长很长很长很长的螺蛳粉',
        status: 'error',
        content: <div>螺狮粉制作步骤... </div>
    }
];

const Demo = function (props) {
    const [list, setList] = useState(defaultList);

    const onAdd = () => {
        const id = `${Date.now()}`;
        const temp = {
            id,
            title: `新标签页${id}`,
            content: <div>新增了一个选项卡 {id} </div>
        };
        setList(list.concat([temp]));
        // 返回值会作为 activeTabId 来更新 tabs
        return temp.id;
    };

    const onClose = v => {
        const temp = [];
        list.forEach(x => {
            if (x.id === v) return;
            temp.push(x);
        });
        setList(temp);
    };

    return (
        <ActiveTabs onClose={onClose} onAdd={onAdd}>
            {list.map(x => (
                <ActiveTabs.Content key={x.id} tabId={x.id} title={x.title} status={x.status}>
                    {x.content}
                </ActiveTabs.Content>
            ))}
        </ActiveTabs>
    );
};

```

<br/>

## 自定义关闭

```react
import React, { useState } from 'react';
import { ActiveTabs } from 'xhm-ui';

const defaultList = [
    {
        id: 'boboChicken',
        title: '钵钵鸡',
        status: 'loading',
        content: <div>钵钵鸡制作步骤... </div>
    },
    {
        id: 'fish',
        title: '烤鱼',
        status: 'success',
        content: <div>烤鱼制作步骤... </div>
    },
    {
        id: 'riceNoodle1',
        title: '很长很长很长很长很长很长的螺蛳粉',
        status: 'error',
        content: <div>螺狮粉制作步骤... </div>
    }
];

const Demo = function (props) {
    const [list, setList] = useState(defaultList);

    const onClose = v => {
        const temp = [];
        list.forEach(x => {
            if (x.id === v) return;
            temp.push(x);
        });
        setList(temp);
    };

    const closeActions = [
        {
            // 由于没有 handler，该条目不会显示
            label: '关闭其他'
        },
        {
            label: '关闭当前',
            handler: id => {
                onClose(id);
            }
        },
        {
            label: '更新状态',
            handler: id => {
                console.log('更新状态', id);
                const temp = [];
                list.forEach(x => {
                    x.status = 'default';
                    temp.push(x);
                });
                setList(temp);
            }
        }
    ];

    return (
        <ActiveTabs closeActions={closeActions}>
            {list.map(x => (
                <ActiveTabs.Content key={x.id} tabId={x.id} title={x.title} status={x.status}>
                    {x.content}
                </ActiveTabs.Content>
            ))}
        </ActiveTabs>
    );
};

```

<br/>

## API

### ActiveTabs

| 参数         | 说明                                                                                                                                                                                   | 类型     | 默认值 | 参数           |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------ | -------------- |
| active       | 当前激活的 tab 的 tabId，如果不传则取第一个选项卡                                                                                                                                      | string   | -      | -              |
| onClick      | 点击选项卡的回调                                                                                                                                                                       | function | -      | `(tabId, tab)` |
| onAdd        | 点击“添加”按钮时的回调，**该函数的返回值会被作为 `active_tab_id`**                                                                                                                     | function | -      | -              |
| onClose      | 点击选项卡“关闭”按钮的回调<br />关闭按钮在 hover 选项卡时候出现<br />当前激活的选项卡不会显示关闭按钮                                                                                  | function | -      | `(tabId)`      |
| closeActions | 选项卡的关闭按钮对应的下拉选项，如果传入该配置，则 `onClose `无效<br />该配置为数组，每一项为含有`label`和`handler` 的对象 <br />示例：`[{ label: '关闭其他', handler: (id) => {}, }]` | array    | -      | `(tabId)`      |
| keepAlive    |  若为`true`，未激活的`Tab.Content`会设置`display: none;`                                                                                                                               | boolean  | true   | -              |

<br />

### ActiveTabs.Content

| 参数   | 说明                                                                  | 类型      | 默认值    |
| ------ | --------------------------------------------------------------------- | --------- | --------- |
| tabId  | 唯一标识，**必填**                                                    | string    | -         |
| title  | 选项卡显示的文字                                                      | ReactNode | -         |
| status | 选项卡状态<br />可选值为 `['default', 'loading', 'success', 'error']` | string    | 'default' |
