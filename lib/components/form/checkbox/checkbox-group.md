#### CheckboxGroup 组件功能 Api

---

##### PROPS

| 参数     | 说明                                  | 类型     | (可选)值(示例)                                                  |
| -------- | ------------------------------------- | -------- | --------------------------------------------------------------- |
| value    | 选中 checkbox 标识值数组              | Array    | 非必填                                                          |
| options  | 可选 Options 配置列表, 见 Option 详解 | Array    | 非必填                                                          |
| onChange | 改变回调                              | Function | value: 选中的 checkbox 标识值数组。 示例： function (value) { } |
| disabled | 不可用状态                            | Boolen   | 默认 false                                                      |

##### 属性 options 详解

支持如下数据格式

1. String/Number 值类型 举例如下：

```javascript
options = [
    ...
    'boboChicken',
    'fish'
    ...
];
```

2. Object 类型 Option 支持字段如下 ：
   | 字段 | 说明 | 类型 | 示例 |
   | ---- | ---- | ---- | ---- |
   | value | checkbox 标识值 | String | 'boboChicken' |
   | label | Checkbox Label 文本 | String | '钵钵鸡' |
   | Label | 定制 Checkbox Label 组件类或函数, 优先级高于 label | Function/Class | (props) => (<SomeComponent {...props}></SomeComponent>) |
   | Wrapper | 定制 Checkbox 容器 组件类或函数, 实例化时, checkbox 组件实例会以'component'属性字段传入 | Function/Class | (props) => (<SomeWrapper {...props}>{ props.component }</SomeWrapper>) |
   | disabled | 不可用状态 | Boolen | 默认 false |

```javascript
options = [
    ...
    {
        value: 'boboChicken',
        label: '钵钵鸡'
    },
    ...
    {
        value: 'fish',
        Label: function (props) { return <div> <SomeCP>烤鱼</SomeCP> </div>; }
        Wrapper: function (props) { return (<div className="checkbox-wrapper">
            Checkbox 容器 <br />
            <span>{ props.component }</span>
        </div>); },
        disabled: false
    },
    ...
];
```

##### 完整示例

```javascript
import { Checkbox } from 'xhm-ui';

class DemoComponent extends Component {
    constructor(props) {
        super(props);

        this.state.plainOptions = ['烤鱼', '火锅', '钵钵鸡'];

        this.state.complexOptions = [
            {
                name: '烤鱼',
                value: 'fish',
                Label: function (props) {
                    return <div>THIS IS SOME CUSTOM COMPONENT</div>;
                }
            },
            {
                name: '火锅',
                value: 'hot',
                Wrapper: function (props) {
                    return (
                        <div>
                            THIS IS Wrapper
                            <div style={{ padding: '20px' }}>{props && props.component}</div>
                        </div>
                    );
                }
            },
            {
                name: '钵钵鸡',
                value: 'boboChicken'
            }
        ];
        this.state.selectedValues = ['hot', 'boboChicken'];

        this.triggerChange = this.triggerChange.bind(this);
    }

    triggerChange(value) {
        this.state.selectedValues = value;
    }

    render() {
        return (
            <div>
                <CheckboxGroup
                    options={this.state.plainOptions}
                    value={this.state.selectedValues}
                ></CheckboxGroup>
                <CheckboxGroup
                    options={this.state.complexOptions}
                    value={this.state.selectedValues}
                    onChange={this.triggerChange}
                ></CheckboxGroup>
            </div>
        );
    }
}
```
