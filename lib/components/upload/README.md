<!-- <div>
                    <input type="file" name="dataFile" value={this.state.file} onChange={this.uploadFile} /> UPLOAD FILE
                </div> -->

#### Upload 上传 组件功能 Api 描述

---

样式参照墨客： https://app.mockplus.cn/app/xSIVqCAMqaD/specs/design/O04qWXiTGQ

##### Upload 组件 PROPS

| 参数        | 说明     | 类型     | (可选)值(示例)     |
| ----------- | -------- | -------- | ------------------ |
| placeholder | 展示文本 | String   | 非必填             |
| onChange    | 上传回调 | Function | function (file) {} |

##### Examples

###### 基础用法

```javascript
import { Upload } from 'xhm-ui';

class App extends Component {
    constructor(props) {
        super(props);

        this.data = {};
        this.data.file = null;

        // this.onTabChange = this.onTabChange.bind(this);
        this.fileUploaded = this.fileUploaded.bind(this);
        this.onDrawerClosed = this.onDrawerClosed.bind(this);
    }

    fileUploaded(file) {
        this.data.file = file;
        // ...
    }

    render() {
        return (
            <div>
                <Upload placeholder="上传用户CSV文件" onChange={this.fileUploaded}></Upload>
            </div>
        );
    }
}
```
