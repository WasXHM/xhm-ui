#### Checkbox 组件功能 Api

---

##### PROPS

| 参数     | 说明       | 类型     | (可选)值(示例)                                                                        |
| -------- | ---------- | -------- | ------------------------------------------------------------------------------------- |
| value    | 选择标识值 | String   | 非必填                                                                                |
| selected | 是否选中   | Boolen   | 非必填                                                                                |
| onChange | 改变回调   | Function | 接受参数 selected: 是否选中，value: 选择标识值。 示例： function (selected, value) {} |
| disabled | 不可用状态 | Boolen   | 默认 false                                                                            |

##### 示例

```javascript
import { Checkbox } from 'xhm-ui';

class DemoComponent extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.selectedMap = {
            boboChicken: false,
            fish: false
        };
        this.checkChanged = this.checkChanged.bind(this);
    }

    checkChanged(value, selected) {
        this.state.selectedMap[value] = selected;
    }

    render() {
        return (
            <div>
                <Checkbox
                    selected={this.state.selectedMap['boboChicken']}
                    value="boboChicken"
                    onChange={this.checkChanged}
                >
                    钵钵鸡
                </Checkbox>
                <Checkbox
                    selected={this.state.selectedMap['fish']}
                    value="fish"
                    onChange={this.checkChanged}
                >
                    烤鱼
                </Checkbox>
            </div>
        );
    }
}
```
