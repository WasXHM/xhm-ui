const demo1 = `
import { Button } from 'xhm-ui';
...
<Button onClick={() => console.log('CLICKED')}> 点击 </Button>
...
`;

const demo2 = `
import { Button } from 'xhm-ui';
...
<Button type="primary"> PRIMARY </Button>
...
<Button> NORMAL </Button>
...
<Button type="text"> TEXT </Button>
...`;

const demo3 = `
import { Button } from 'xhm-ui';
...
<div style={{ marginBottom: "8px" }}>
    <Button type="primary"> 确定 </Button>
    ...
    <Button> 取消 </Button>
    ...
    <Button type="text"> 文本 </Button>
</div>
<div style={{ marginBottom: "8px" }}>
    <Button type="primary" disabled> 确定 </Button>
    ...
    <Button disabled> 取消 </Button>
    ...
    <Button type="text" disabled> 文本 </Button>
</div>
<div style={{ marginBottom: "8px" }}>
    <Button type="primary" isLoading> 确定 </Button>
    ...
    <Button isLoading> 取消 </Button>
    ...
    <Button type="text" isLoading> 文本 </Button>
</div>
...
`;

const demo4 = `
import { Button } from 'xhm-ui';
...
<Button size="tiny"> TINY </Button>
...
<Button> NORMAL </Button>
...
<Button size="large"> LARGE </Button>
...
`;

const demo5 = `
import { Button } from 'xhm-ui';
...
var clickFunc = function () {
    return new Promise(function (resolve, reject) {
        setTimeout(function () { resolve('Async Result') }, 2000);
    }).then(result => alert(result));
}
...
<Button onClick={() => {
    return clickFunc();
}}> ASYNC </Button>
...
`;

export default {
  demo1: demo1,
  demo2: demo2,
  demo3: demo3,
  demo4: demo4,
  demo5: demo5
};
