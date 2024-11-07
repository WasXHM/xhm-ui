## CC ThemeRoller 使用手册

xhm-ui 配置化主题色实现方案，以及使用方法

### 效果

xhm-ui Overview 项目  
https://TODO/!/xhm-ui-overview/  
右上角组件可动态切换主题色

### 一些约定

主题色配置中， 当前使用以下字段名称标识不同类型的主题色值。

1.  primary-color: 主色色值
2.  accent-color: 高亮色色值
3.  warn-color: 警告色色值

扩展色

    primary-color-600 : primary-color.opacity * 60%  
    primary-color-60 : primary-color.opacity * 6%  
    accent-color-600 : accent-color.opacity * 60%  
    accent-color-60 : accent-color.opacity * 6%   

色值配置支持大多数类型的CSS色值设置方法， 包括：

    "primary-color": "#ff0"; // 三位16进制  
    "primary-color": "#ffff0"; // 六位16进制  
    "primary-color": "rgb(10, 10, 10)"; // RGB  
    "primary-color": "rgba(10, 10, 10, 0.9)"; // RGBA  
    "primary-color": "red"; // 颜色名称  

扩展色值不需要特殊设置， 基础逻辑会按照主色值自动计算提供


### 核心方法：   

#### Utils.deployTheme   
作用： 动态设置项目中 xhm-ui 组件主题色。 更新下文获取主题色配置方法的返回结果。  

| 参数 | 类型 | 是否必填 | 示例 |
| ---- | ---- | ---- | ---- |
| 主题色配置对象 | 对象 | `Yes` | { 'primary-color': 'rgb(43, 149, 179)' } |
| 初始主题覆盖class规则 | 对象 | `No` | { '.my-theme-classname1': 'color: $primary-color;' } |

示例代码
```javascript
import { Utils } from 'xhm-ui';

Utils.deployTheme({
    'primary-color': 'rgb(43, 149, 179)',
    'accent-color': 'green',
    'warn-color': '#ffff00',
    'background-special-color': ''
}, {
    '.favorite-tag': 'color: $primary-color; background: $primary-color-60;'
});
```

#### Utils.getThemeColors  
作用： 获取主题色配置, 用于组件以 inline-style 的方式设置主题色

示例代码
```javascript
import { Utils } from 'xhm-ui';

export default function App (props) {
    return <div style={{ backgroundColor: Utils.getThemeColors()['primary-color'] }}></div>
}
```
后续可改进为
```javascript
export default function App (props) {
    return <div style={{ backgroundColor: Utils.getThemeColors('primary-color') }}></div>
}
```


#### Utils.addCssRule  
作用： 动态添加 CSS Block 用以配置或覆盖特定 class

| 参数 | 类型 | 是否必填 | 示例 |
| ---- | ---- | ---- | ---- |
| class名称 | String | `Yes` | ".group-tree .title" |
| 合法的CSS规则 | String/Object | `Yes` | "color: $primary-color; background-color: $primary-color-60;" 或者 { "color": "$primary-color", "background-color": "$primary-color-60" } |

注： 实际在页面中动态创建的 Style Block 会用 Theme 中配置好的主题色 替换 参数中 以 $ 为开头的占位符。

示例代码
```javascript
Utils.addCssRule(".group-tree .title", "color: $primary-color;");
Utils.addCssRule(".group-tree .title", "background-color: $background-special-color;");
```


### 正式项目案例


#### xhm-ui Overview 项目  动态切换主题主色

代码地址： ./overview/src/modules/common/header.js   

```javascript
// 构建下拉组件， 用于选择主题主色
<Select
    placeholder="请选择主题色"
    value={this.state.themePrimaryColor}
    options={[
        'darkviolet',
        'slateblue',
        '#f08080',
        'dodgerblue',
        'rgb(43, 149, 179)',
        'turquoise',
        '#1790E4',
        'gold',
        'darkorange'
    ]}
    onChange={this.setThemeColor}
/>

// onChange事件中， 调用 deployTheme 方法， 设置 主色值
setThemeColor (color) {
    Utils.deployTheme({ 'primary-color': color });
}
```

#### BC BootStrap 容器 封装 默认主题配置信息

代码地址： 
```javascript
import { deployTheme } from './../utils';
import ThemeRollerStylesMap from './../assets/theme/default/rollerMap';

load (appId) {
    this.appId = appId;

    this.allLoadFinished = false;
    return this.loadPromise = Promise.all([
        this.appConfigService.getPromiseData().then(() => this.appConfigService.extendData({ baseUrl: this.baseUrl, appBaseHref: this.appBaseHref }))
    ])
    ...
    .then(() => this.setTheme()) // 在Load方法中执行默认主题色设置
    ...
}
setTheme () {
    var appConfig = this.appConfigService.getData();
    var themeConfig = appConfig.themeConfig || {}; // 取 config.json 中 themeConfig 字段作为默认主题色配置信息

    deployTheme && typeof deployTheme === 'function' && deployTheme(themeConfig, ThemeRollerStylesMap);
}
```

远程 config.json 中配置示例如下:
```json
{
    ...
    "themeConfig": {
        "primary-color": "#f08080",
        "accent-color": "#1790E4"
    }
    ...
}
```

#### Audience Webapp 使用主题色配置

##### 获取主题色对象， 配置组件 inline-style
代码地址： 
```javascript
...
import { Button, Table, SearchInput, Utils, useDialog, Dialog } from 'xhm-ui';
...
const {
    ArrToMap, classes, getThemeColors
} = Utils;
...

...
let columns = [{
        title: 'ID',
        key: 'id',
        percentWidth: '10'
    }, {
        title: '人群名称',
        key: 'name',
        cellStyle: { textAlign: 'left', color: getThemeColors()['accent-color'] } // 获取 主题色配置 中的 高亮色色值
    }, {
        title: '类型',
        key: 'type',
        data: function (data) {
            var typeData = data.type && segmentTypeValueMap[data.type];
            var value = typeData ? (typeData['alias'] || typeData['name']) : null;
            return  value || '--';
        }
    }, {
...
```

##### 针对特定的class规则， 动态创建css规则， 配置 class 内的 style 值
该方法适用于 在 已存在的应用中 关联 Theme 机制动态配置主题色   
代码地址 
```javascript
import React, {useState, useEffect} from 'react';
import {withRoutesManager, NavLink, routesManager, Utils} from 'bc';

Utils.addCssRule('.active-header-nav .selected .nav-link-item', 'border-bottom: 2px solid $accent-color; color: $accent-color;');

export default withRoutesManager(function (props) {
    let routesManager = props.routesManager;
    let routes = (routesManager.routes || []).filter(route => route.headerNav);

    return (
        <div style={{textAlign: 'center'}} className="active-header-nav">
            {
                routes && routes.map(route => (
                    <NavLink
                        key={route.state}
                        state={route.state}
                        to={route.absoluteUrl || route.to}
                        activeClassName="selected"
                    ><span className={`nav-link-item`}>{route.title}</span></NavLink>
                ))
            }
        </div>
    );
});

```
