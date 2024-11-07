#### Buttom 按钮 组件功能 Api 描述

---

样式规范： https://app.mockplus.cn/app/xSIVqCAMqaD/specs/mUSGhsTFfq
(初版只做 “常规主按钮” 和 “常规次按钮”)

##### PROPS

| 参数     | 说明         | 类型     | (可选)值(示例)                                                               |
| -------- | ------------ | -------- | ---------------------------------------------------------------------------- |
| type     | 按钮类型     | String   | 'primary': '常规主按钮', 不设置: '常规次按钮'。 详细设计样式遵照墨客设计规范 |
| disabled | 不可用状态   | Boolean  | 默认 `false`                                                                 |
| loading  | Loading 状态 | Boolean  | 默认 `false`                                                                 |
| onClick  | 点击事件     | Function | `function () {}`                                                             |

##### Examples

###### 用法 设置 type 属性

```javascript
import { useCallback } from 'react';
import { Button } from 'xhm-ui';

const App = () => {
    const handleClick = useCallback(() => {
        alert('Btn Clicked');
    }, []);

    return (
        <div>
            <Button type="primary" onClick={handleClick}>
                常规主按钮
            </Button>
            <Button onClick={handleClick}>常规次按钮</Button>
        </div>
    );
};
```

###### 用法 设置 disabled 属性

```javascript
import { useCallback, useState } from 'react';
import { Button } from 'xhm-ui';

const App = () => {
    const [btnDisabled, setButtonDisabled] = useState(true);

    const onClickBtn = useCallBack(() => {
        alert('Btn Clicked');
    }, []);

    const toggleButtonDisable = useCallBack(() => {
        setButtonDisabled(!btnDisabled);
    }, [btnDisabled]);

    return (
        <div>
            <div>
                <Button type="primary" disabled={btnDisabled} onClick={onClickBtn}>
                    不可用常规主按钮
                </Button>
            </div>

            <div style={{ marginTop: 20 }}>
                点击
                <span onClick={toggleButtonDisable} style={{ fontWeight: 900 }}>
                    {' '}
                    这里{' '}
                </span> 切换按钮禁用状态: {btnDisabled}
            </div>
        </div>
    );
};
```

###### 用法 设置 loading 属性

```javascript
import { useCallback, useState } from 'react';
import { Button } from 'xhm-ui';

const App = () => {
    const [buttonLoading, setButtonLoading] = useState(false);

    const onClickBtn = useCallbak(() => {
        setButtonLoading(true);
        setTimeout(() => {
            setButtonLoading({ btnLoading: false });
        }, 5000); // 5秒后 Loading 结束
    }, []);

    return (
        <Button type="primary" loading={this.state.btnLoading} onClick={this.onClickBtn}>
            确认
        </Button>
    );
};
```
