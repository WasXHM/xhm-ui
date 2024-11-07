#### Dialog 对话框 组件功能 Api 描述

---

样式参照墨客 https://app.mockplus.cn/app/xSIVqCAMqaD/specs/O04qWXiTGQ

##### Tabs 组件 PROPS

| 参数      | 说明     | 类型     | (可选)值(示例) |
| --------- | -------- | -------- | -------------- |
| toggle    | 开关状态 | Boolen   | 非必填         |
| onClosed  | 关闭回调 | Function | function () {} |
| onConfirm | 提交回调 | Function | function () {} |
| onCancel  | 取消回调 | Function | function () {} |

##### Examples

###### 基础用法

```javascript
import { Dialog } from 'xhm-ui';

class App extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.dialogToggle = false;

        // this.onTabChange = this.onTabChange.bind(this);
        this.openDialog = this.openDialog.bind(this);
        this.onDialogClosed = this.onDialogClosed.bind(this);

        this.dialogConfirm = this.dialogConfirm.bind(this);
        this.dialogCancel = this.dialogCancel.bind(this);
    }

    onDialogClosed() {
        this.state.dialogToggle = false;
        // this.setState({ dialogToggle: this.state.dialogToggle });
    }

    openDialog() {
        this.state.dialogToggle = true;
        this.setState({ dialogToggle: this.state.dialogToggle });
    }

    render() {
        return (
            <div>
                <span onClick={this.openDialog}>Click To Open Dialog</span>

                <Dialog
                    toggle={this.state.dialogToggle}
                    onClosed={this.onDialogClosed}
                    onConfirm={this.dialogConfirm}
                    onCancel={this.dialogCancel}
                >
                    <div> Dialog Content Body </div>
                </Dialog>
            </div>
        );
    }
}
```
