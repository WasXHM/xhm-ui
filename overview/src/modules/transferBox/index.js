import React, { useState } from 'react';

import DemoPage from './../../components/DemoPage';

import { Button, Piece, TransferBox } from 'xhm-ui';

const PropsInfoList = [
    {
        propsName: 'value',
        desc: '右侧已选项的标识数组。标识取自选项的 value、id 或 key。',
        instancetType: 'Array<String | Number>',
        codeExamples: "['hotPot', 'fish']"
    },
    {
        propsName: 'options',
        desc: '候选项数组。支持基础值，也支持对象格式；当前版本适合使用稳定的数据源，动态替换 options 存在同步限制。',
        instancetType: 'Array<String | Object>',
        codeExamples: "[{ value: 'fish', label: '烤鱼' }]"
    },
    {
        propsName: 'searchAble',
        desc: '是否显示左侧候选项搜索框。属性名沿用当前实现的 searchAble 拼写。',
        instancetType: 'Boolean',
        codeExamples: '默认 true；设为 false 时隐藏'
    },
    {
        propsName: 'onChange',
        desc: '添加或移除项目后触发，返回完整的已选标识数组。',
        instancetType: 'Function(nextValue)',
        codeExamples: 'nextValue => setValue(nextValue)'
    },
    {
        propsName: 'style',
        desc: '附加到穿梭框根节点的行内样式。',
        instancetType: 'Object',
        codeExamples: "{ minHeight: 260 }"
    }
];

const foodOptions = [
    { value: 'hotPot', label: '火锅' },
    { value: 'boboChicken', label: '钵钵鸡' },
    { value: 'fish', label: '烤鱼' },
    { value: 'riceNoodle', label: '螺蛳粉' },
    { value: 'friedRice', label: '扬州炒饭' },
    { value: 'milkTea', label: '奶茶' }
];

function ControlledTransferDemo() {
    const [selectedFoods, setSelectedFoods] = useState(['fish', 'riceNoodle']);

    const removeFood = foodId => {
        setSelectedFoods(current => current.filter(id => id !== foodId));
    };

    return (
        <div>
            <TransferBox
                value={selectedFoods}
                options={foodOptions}
                onChange={setSelectedFoods}
            />

            <div style={{ marginTop: 16 }}>
                <div style={{ marginBottom: 8, color: '#5f6b73' }}>
                    已选 {selectedFoods.length} 项
                </div>
                {selectedFoods.map(foodId => {
                    const food = foodOptions.find(option => option.value === foodId);
                    return (
                        <Piece key={foodId} onDelete={() => removeFood(foodId)}>
                            {food ? food.label : foodId}
                        </Piece>
                    );
                })}
                {!selectedFoods.length && <span style={{ color: '#879198' }}>暂未选择</span>}
            </div>

            <div style={{ marginTop: 12 }}>
                <Button size="tiny" onClick={() => setSelectedFoods([])}>清空选择</Button>
                <Button size="tiny" onClick={() => setSelectedFoods(['fish', 'riceNoodle'])}>恢复示例</Button>
            </div>
        </div>
    );
}

const controlledTransferCode = `import React, { useState } from 'react';
import { Button, Piece, TransferBox } from 'xhm-ui';

const options = [
    { value: 'hotPot', label: '火锅' },
    { value: 'boboChicken', label: '钵钵鸡' },
    { value: 'fish', label: '烤鱼' },
    { value: 'riceNoodle', label: '螺蛳粉' }
];

export default function ControlledTransfer() {
    const [value, setValue] = useState(['fish', 'riceNoodle']);

    return (
        <>
            <TransferBox value={value} options={options} onChange={setValue} />
            <div>
                {value.map(id => (
                    <Piece key={id} onDelete={() => setValue(value.filter(item => item !== id))}>
                        {options.find(option => option.value === id).label}
                    </Piece>
                ))}
            </div>
            <Button size="tiny" onClick={() => setValue([])}>清空选择</Button>
        </>
    );
}`;

const SampleList = [
    {
        title: '受控选择与回显',
        component: <ControlledTransferDemo />,
        info: '左右面板、下方标签和操作按钮共享同一份 value 状态。可以添加、移除、搜索或从外部清空选择。',
        codeTxt: controlledTransferCode
    }
];

export default class TransferBoxDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'TransferBox 穿梭框';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>TransferBox 在候选列表与已选列表之间移动项目，适合权限、成员或标签等批量配置场景。</p>
                <p>value 只保存选项标识，业务状态由外部持有；搜索仅过滤左侧候选项。</p>
            </div>
        );
    }
}
