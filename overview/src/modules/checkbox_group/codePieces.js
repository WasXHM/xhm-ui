const demo1 = `class Demo1 extends Component {
    constructor (props) {
        super(props);

        this.foodList = [{
            key: 'boboChicken', name: '钵钵鸡'
        }, {
            key: 'fish', name: '烤鱼'
        }];

        this.milkTeaList = [
            '七分甜', '奈雪', '桂源铺'
        ];

        this.state = {
            selectedFoods: ['fish'],
            selectedTeas: ['奈雪']
        };

        this.selectedChanged = this.selectedChanged.bind(this);
        this.selectedTeasChanged = this.selectedTeasChanged.bind(this);
    }

    selectedChanged (value) {
        this.setState({ selectedFoods: value });
    }
    selectedTeasChanged (value) {
        this.setState({ selectedTeas: value });
    }

    render () {
        return (
            <div>
                <div><span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                    <CheckboxGroup
                        options={this.foodList}
                        value={this.state.selectedFoods}
                        onChange={this.selectedChanged}
                    >
                    </CheckboxGroup>
                </div>
                <div><span style={{ fontWeight: 600 }}>吃： </span>
                    { this.foodList.filter(data => (this.state.selectedFoods.indexOf(data.key) > -1)).map(data => data.name).join(' 和 ') }
                    <span style={{ fontWeight: 600 }}> 吧</span>
                </div>

                <div style={{ marginTop: '10px' }}><span style={{ fontWeight: 600 }}>那下午喝什么： </span>
                    <CheckboxGroup
                        options={this.milkTeaList}
                        value={this.state.selectedTeas}
                        onChange={this.selectedTeasChanged}
                    >
                    </CheckboxGroup>
                </div>
                <div><span style={{ fontWeight: 600 }}>就喝： </span>
                    { this.milkTeaList.filter(data => (this.state.selectedTeas.indexOf(data) > -1)).join(' 和 ') }
                    <span style={{ fontWeight: 600 }}> 呐</span>
                </div>
            </div>
        );
    }
}`;

const demo2 = `class Demo2 extends Component {
    constructor (props) {
        super(props);

        this.foodList = [{
            key: 'boboChicken', name: '钵钵鸡'
        }, {
            key: 'fish', name: '烤鱼'
        }];

        this.milkTeaList = [
            '七分甜', '奈雪', '桂源铺'
        ];

        this.imgSrcMap = {
            '七分甜': './../../assets/images/7.jpeg',
             '奈雪': './../../assets/images/snow.jpeg',
             '桂源铺': './../../assets/images/桂源铺.png',
             'boboChicken': './../../assets/images/boboChicken.png',
             'fish': './../../assets/images/fish.png'
        };

        this.state = {
            selectedFoods: ['fish'],
            selectedTeas: ['奈雪']
        };

        this.selectedChanged = this.selectedChanged.bind(this);
        this.selectedTeasChanged = this.selectedTeasChanged.bind(this);
    }

    selectedChanged (value) {
        this.setState({ selectedFoods: value });
    }
    selectedTeasChanged (value) {
        this.setState({ selectedTeas: value });
    }

    render () {
        return (
            <div>
                <div><span style={{ fontWeight: 600 }}>中午吃什么呀： </span>
                    <CheckboxGroup
                        value={this.state.selectedFoods}
                        onChange={this.selectedChanged}
                    >
                    { this.foodList.map(food => <span key={food.key}><Checkbox value={food.key}>
                            <img className="" style={ { width: '130px', height: '80px', cursor: 'pointer', borderRadius: '4px' } } src={this.imgSrcMap[food.key]}></img>
                        </Checkbox></span>) }
                    </CheckboxGroup>
                </div>
                <div><span style={{ fontWeight: 600 }}>吃： </span>
                    { this.foodList.filter(data => (this.state.selectedFoods.indexOf(data.key) > -1)).map(data => data.name).join(' 和 ') }
                    <span style={{ fontWeight: 600 }}> 吧</span>
                </div>

                <div style={{ marginTop: '10px' }}><span style={{ fontWeight: 600 }}>那下午喝什么： </span>
                    <CheckboxGroup
                        value={this.state.selectedTeas}
                        onChange={this.selectedTeasChanged}
                    >
                    { this.milkTeaList.map(milkTea => <span key={milkTea}><Checkbox value={milkTea}>
                            <img className="" style={ { width: '80px', height: '80px', cursor: 'pointer', borderRadius: '60%' } } src={this.imgSrcMap[milkTea]}></img>
                        </Checkbox></span>) }
                    </CheckboxGroup>
                </div>
                <div><span style={{ fontWeight: 600 }}>就喝： </span>
                    { this.milkTeaList.filter(data => (this.state.selectedTeas.indexOf(data) > -1)).join(' 和 ') }
                    <span style={{ fontWeight: 600 }}> 呐</span>
                </div>
            </div>
        );
    }
}`;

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
