import React, { useRef, useState } from 'react';
import {
    Accordion,
    Button,
    Empty,
    HilightTextWrapper,
    LoadingDimmer,
    Modal,
    Nav,
    PieceList,
    Steps,
    Timer,
    TranslateWrapper,
    Upload,
    Utils
} from 'xhm-ui';

import DemoPage from './../../components/DemoPage';

const controlStyle = {
    minWidth: '156px',
    height: '32px',
    padding: '0 10px',
    border: '1px solid #cbd1cc',
    borderRadius: '4px',
    background: '#fff',
    color: '#20262b',
    fontSize: '12px'
};

const api = (propsName, desc, instancetType, codeExamples, todo) => ({
    propsName,
    desc,
    instancetType,
    codeExamples,
    todo
});

const sample = (title, component, info, codeTxt) => ({ title, component, info, codeTxt });

function createReferencePage(config) {
    return class ReferencePage extends DemoPage {
        constructor(props) {
            super(props);

            this.DemoTitle = config.title;
            this.PropsInfoList = config.propsInfo;
            this.SampleList = config.samples;
        }

        renderPageComments() {
            return (
                <div className="docs-demo-stack">
                    <div>{config.description}</div>
                    {config.note ? <div className="docs-demo-note">{config.note}</div> : null}
                </div>
            );
        }
    };
}

function AccordionDemo() {
    return (
        <Accordion activeIndex={0}>
            <Accordion.Item title="什么时候使用折叠面板？">
                <div style={{ padding: '12px 16px' }}>
                    当页面信息密度较高，且用户只需同时关注一个区块时使用。
                </div>
            </Accordion.Item>
            <Accordion.Item title="如何切换内容？">
                <div style={{ padding: '12px 16px' }}>
                    点击标题即可切换当前展开项；启用 isMulti 后可以同时展开多项。
                </div>
            </Accordion.Item>
            <Accordion.Item title="初始展开项如何设置？">
                <div style={{ padding: '12px 16px' }}>
                    单选模式使用 activeIndex，多选模式使用 activeIndexes。
                </div>
            </Accordion.Item>
        </Accordion>
    );
}

function NavDemo() {
    const [activeId, setActiveId] = useState('overview');

    return (
        <div className="docs-demo-stack">
            <Nav activeId={activeId} onItemClick={item => setActiveId(item.id)}>
                <Nav.Item id="overview" name="项目概览"> </Nav.Item>
                <Nav.Item id="members" name="成员管理"> </Nav.Item>
                <Nav.Item id="settings" name="系统设置"> </Nav.Item>
            </Nav>
            <div className="docs-demo-output">当前项：{activeId}</div>
        </div>
    );
}

const stepDataList = [
    { id: 'base', name: '基础信息' },
    { id: 'rules', name: '配置规则' },
    { id: 'review', name: '确认提交' }
];

function StepsDemo() {
    const [currentStepId, setCurrentStepId] = useState(1);

    return (
        <div className="docs-demo-stack">
            <Steps currentStepId={currentStepId} stepDataList={stepDataList} />
            <div className="docs-demo-row">
                <Button
                    disabled={currentStepId === 1}
                    onClick={() => setCurrentStepId(step => Math.max(1, step - 1))}
                >
                    上一步
                </Button>
                <Button
                    type="primary"
                    disabled={currentStepId === stepDataList.length}
                    onClick={() =>
                        setCurrentStepId(step => Math.min(stepDataList.length, step + 1))
                    }
                >
                    下一步
                </Button>
                <span className="docs-demo-output">步骤 {currentStepId} / 3</span>
            </div>
        </div>
    );
}

function TimerDemo() {
    const [value, setValue] = useState('09:30');

    return (
        <div className="docs-demo-stack">
            <Timer
                value={value}
                mode="HH:mm"
                min="08:00"
                max="18:00"
                onChange={setValue}
            />
            <div className="docs-demo-output">已选择：{value}</div>
        </div>
    );
}

function UploadDemo() {
    const [statusInfo, setStatusInfo] = useState({
        status: 'IDLE',
        statusMessage: '尚未选择文件'
    });

    return (
        <div className="docs-demo-stack">
            <Upload extsLimit={['csv', 'json', 'txt']} onChange={setStatusInfo} />
            <div className="docs-demo-output">
                {statusInfo.status || 'IDLE'} · {statusInfo.statusMessage || '等待选择文件'}
            </div>
        </div>
    );
}

function EmptyDemo() {
    const [showIcon, setShowIcon] = useState(true);
    const [message, setMessage] = useState('当前筛选条件下没有数据');

    return (
        <div className="docs-demo-stack">
            <div className="docs-demo-row">
                <input
                    aria-label="空状态文案"
                    style={controlStyle}
                    value={message}
                    onChange={event => setMessage(event.target.value)}
                />
                <Button onClick={() => setShowIcon(value => !value)}>
                    {showIcon ? '隐藏图标' : '显示图标'}
                </Button>
            </div>
            <div style={{ minHeight: '112px', border: '1px dashed #cbd1cc' }}>
                <Empty icon={showIcon} message={message || '暂无数据'} />
            </div>
        </div>
    );
}

function LoadingDimmerDemo() {
    const [loading, setLoading] = useState(true);

    return (
        <div className="docs-demo-stack">
            <div className="docs-demo-row">
                <Button type="primary" onClick={() => setLoading(value => !value)}>
                    {loading ? '结束加载' : '重新加载'}
                </Button>
                <span className="docs-demo-output">{loading ? '处理中' : '加载完成'}</span>
            </div>
            <div className="docs-loading-surface">
                <div className="docs-loading-content" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                {loading ? <LoadingDimmer /> : null}
            </div>
        </div>
    );
}

function PieceListDemo() {
    const [options, setOptions] = useState([
        { id: 'react', name: 'React' },
        { id: 'design', name: '设计系统' },
        { id: 'docs', name: '组件文档' }
    ]);

    return (
        <div className="docs-demo-stack">
            <PieceList
                deleteAble
                addAble
                options={options}
                onChange={setOptions}
            />
            <div className="docs-demo-output">
                当前值：{options.map(option => option.name || option).join('、') || '空集合'}
            </div>
        </div>
    );
}

function ModalDemo() {
    const [toggle, setToggle] = useState(false);

    return (
        <div className="docs-demo-row">
            <Button type="primary" onClick={() => setToggle(true)}>
                打开模态层
            </Button>
            <span className="docs-demo-output">状态：{toggle ? '已打开' : '已关闭'}</span>
            <Modal toggle={toggle} mode="display">
                <div className="docs-modal-card" role="dialog" aria-modal="true">
                    <h3>确认发布此配置？</h3>
                    <p>发布后，新配置会对后续创建的内容生效。</p>
                    <div className="docs-demo-row">
                        <Button onClick={() => setToggle(false)}>取消</Button>
                        <Button type="primary" onClick={() => setToggle(false)}>
                            确认发布
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}

function WaterMarkPreviewDemo() {
    const [content, setContent] = useState('仅供内部使用');
    const [rotate, setRotate] = useState(-18);
    const [opacity, setOpacity] = useState(0.2);
    const marks = Array.from({ length: 12 });

    return (
        <div className="docs-demo-stack">
            <div className="docs-demo-row">
                <input
                    aria-label="水印内容"
                    style={controlStyle}
                    value={content}
                    onChange={event => setContent(event.target.value)}
                />
                <label style={{ fontSize: '11px', color: '#687078' }}>
                    角度 {rotate}°{' '}
                    <input
                        type="range"
                        min="-45"
                        max="45"
                        value={rotate}
                        onChange={event => setRotate(Number(event.target.value))}
                    />
                </label>
                <label style={{ fontSize: '11px', color: '#687078' }}>
                    透明度 {opacity.toFixed(2)}{' '}
                    <input
                        type="range"
                        min="0.05"
                        max="0.6"
                        step="0.05"
                        value={opacity}
                        onChange={event => setOpacity(Number(event.target.value))}
                    />
                </label>
            </div>
            <div className="docs-watermark-preview" aria-label="局部水印安全预览">
                {marks.map((_, index) => (
                    <span key={index} style={{ opacity, transform: `rotate(${rotate}deg)` }}>
                        {content || '水印'}
                    </span>
                ))}
            </div>
        </div>
    );
}

function HighlightTextDemo() {
    const [keyword, setKeyword] = useState('组件');
    const content = '使用组件总览快速查找组件，再进入详情页核对组件 API。';

    return (
        <div className="docs-demo-stack">
            <div className="docs-demo-row">
                <input
                    aria-label="高亮关键词"
                    style={controlStyle}
                    value={keyword}
                    onChange={event => setKeyword(event.target.value)}
                    placeholder="输入关键词"
                />
                <span className="docs-demo-output">精确匹配，区分大小写</span>
            </div>
            <div style={{ fontSize: '15px', lineHeight: 1.8 }}>
                <HilightTextWrapper
                    keyword={keyword}
                    hilightStyle={{ color: '#b35f3f', fontWeight: 700 }}
                >
                    {content}
                </HilightTextWrapper>
            </div>
        </div>
    );
}

function TranslateDemo() {
    const initialLanguage = useRef(Utils.getTranslateLang());
    const [language, setLanguage] = useState(initialLanguage.current);

    const switchLanguage = nextLanguage => {
        Utils.setTranslateLang(nextLanguage);
        setLanguage(nextLanguage);
    };

    return (
        <div className="docs-demo-stack">
            <div className="docs-demo-row">
                <Button
                    type={language === 'zh-CN' ? 'primary' : undefined}
                    onClick={() => switchLanguage('zh-CN')}
                >
                    简体中文
                </Button>
                <Button
                    type={language === 'en-US' ? 'primary' : undefined}
                    onClick={() => switchLanguage('en-US')}
                >
                    English
                </Button>
                <Button
                    type={language === 'zh-HK' ? 'primary' : undefined}
                    onClick={() => switchLanguage('zh-HK')}
                >
                    繁體中文
                </Button>
            </div>
            <div className="docs-demo-output">当前语言：{language}</div>
            <div style={{ padding: '18px', border: '1px dashed #cbd1cc' }}>
                <TranslateWrapper>
                    <div>
                        <strong>CONFIRM</strong>
                        <span style={{ margin: '0 10px' }}>·</span>
                        <span>CANCEL</span>
                        <span style={{ margin: '0 10px' }}>·</span>
                        <span>NO_DATA</span>
                    </div>
                </TranslateWrapper>
            </div>
        </div>
    );
}

const themeColors = ['#1890ff', '#147d73', '#b35f3f', '#6f6b62'];

function ThemeDemo() {
    const deployedColor = Utils.getThemeColors('primary-color');
    const [primaryColor, setPrimaryColor] = useState(
        /^#[0-9a-f]{6}$/i.test(deployedColor || '') ? deployedColor : themeColors[0]
    );

    const applyTheme = color => {
        setPrimaryColor(color);
        Utils.deployTheme({ 'primary-color': color });
        document.documentElement.style.setProperty('--docs-accent', color);
    };

    return (
        <div className="docs-demo-stack">
            <div className="docs-demo-row">
                {themeColors.map(color => (
                    <button
                        key={color}
                        type="button"
                        aria-label={`应用主题色 ${color}`}
                        aria-pressed={primaryColor === color}
                        onClick={() => applyTheme(color)}
                        style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '50%',
                            border:
                                primaryColor === color
                                    ? '3px solid #20262b'
                                    : '1px solid #cbd1cc',
                            background: color,
                            cursor: 'pointer'
                        }}
                    ></button>
                ))}
                <input
                    aria-label="自定义主题色"
                    type="color"
                    value={primaryColor}
                    onChange={event => applyTheme(event.target.value)}
                />
            </div>
            <div className="docs-demo-row">
                <Button type="primary">主操作</Button>
                <Button>次操作</Button>
                <span className="docs-demo-output">primary-color: {primaryColor}</span>
            </div>
        </div>
    );
}

export const AccordionPage = createReferencePage({
    title: 'Accordion · 折叠面板',
    description:
        '用于收纳分组内容。标题负责切换展开状态，单选模式一次展示一项，多选模式可同时展示多项。',
    note: 'activeIndex 与 activeIndexes 仅用于初始化内部状态；当前实现没有受控 onChange 回调。',
    samples: [
        sample(
            '单项展开',
            <AccordionDemo />,
            '点击不同标题观察内容切换。索引从 0 开始。',
            `import { Accordion } from 'xhm-ui';

<Accordion activeIndex={0}>
    <Accordion.Item title="基础信息">基础信息内容</Accordion.Item>
    <Accordion.Item title="高级设置">高级设置内容</Accordion.Item>
</Accordion>`
        )
    ],
    propsInfo: [
        api('isMulti', '是否允许同时展开多项。', 'Boolean', '默认 false'),
        api('activeIndex', '单选模式的初始展开索引。', 'Number', '例如 0'),
        api('activeIndexes', '多选模式的初始展开索引集合。', 'Number[]', '例如 [0, 2]'),
        api('children', '只会渲染 Accordion.Item 子节点。', 'ReactNode', '必填'),
        api('Accordion.Item.title', '折叠项标题，同时也是点击区域。', 'ReactNode', '可选'),
        api('Accordion.Item.children', '折叠项内容。', 'ReactNode', '必填')
    ]
});

export const NavPage = createReferencePage({
    title: 'Nav · 导航',
    description:
        '提供数据驱动与组件结构驱动两种导航表达方式。组件结构模式适合需要逐项定制的侧栏导航。',
    note: 'dataSource 模式目前只消费 name、isActive 与嵌套数据，复杂交互建议优先使用 Nav.Item。',
    samples: [
        sample(
            '受控激活项',
            <NavDemo />,
            '点击条目后用 activeId 回写当前激活状态；示例不传 path，避免触发路由跳转。',
            `const [activeId, setActiveId] = useState('overview');

<Nav activeId={activeId} onItemClick={item => setActiveId(item.id)}>
    <Nav.Item id="overview" name="项目概览"> </Nav.Item>
    <Nav.Item id="members" name="成员管理"> </Nav.Item>
    <Nav.Item id="settings" name="系统设置"> </Nav.Item>
</Nav>`
        )
    ],
    propsInfo: [
        api('activeId', '当前激活 Nav.Item 的 id。', 'String | Number', '可选'),
        api('onItemClick', '点击可用条目时触发，参数为条目 props。', 'Function', 'item => {}'),
        api('dataSource', '启用数据驱动模式的导航数据。', 'Object[]', '可选'),
        api('children', '组件结构模式下的 Nav.Item。', 'ReactNode', 'dataSource 未传时必填'),
        api('Nav.Item.id', '条目标识，用于匹配 activeId。', 'String | Number', '可选'),
        api('Nav.Item.name', '条目展示文本。', 'String', '可选'),
        api('Nav.Item.path / href', '点击后交给路由或 history 的目标路径。', 'String', '可选'),
        api('Nav.Item.disabled', '禁用点击与跳转。', 'Boolean', '默认 false'),
        api('Nav.Item.isActive', '直接指定条目激活状态。', 'Boolean', '默认 false'),
        api('Nav.SubNav.children', '嵌套导航条目。', 'ReactNode', 'Nav.Item[]')
    ]
});

export const StepsPage = createReferencePage({
    title: 'Steps · 步骤条',
    description: '展示线性流程的当前位置、已完成步骤和待处理步骤。',
    note: 'currentStepId 是从 1 开始的数字位置，并不是 stepDataList 中对象的 id；组件自身不处理点击或 onChange。',
    samples: [
        sample(
            '流程进度',
            <StepsDemo />,
            '通过外部按钮更新 currentStepId，演示当前、完成和未开始三种状态。',
            `const steps = [
    { id: 'base', name: '基础信息' },
    { id: 'rules', name: '配置规则' },
    { id: 'review', name: '确认提交' }
];

<Steps currentStepId={currentStepId} stepDataList={steps} />`
        )
    ],
    propsInfo: [
        api('currentStepId', '当前步骤的位置，按 1、2、3… 计数。', 'Number', '例如 1'),
        api('stepDataList', '必填的步骤数据；当前渲染会读取每项的 name，缺省会导致运行时错误。', 'Object[]', "必填，例如 [{ id: 'base', name: '基础信息' }]")
    ]
});

export const TimerPage = createReferencePage({
    title: 'Timer · 滚动时间选择',
    description: '用独立的时、分、秒滚动列选择时间，可按格式隐藏不需要的列并限制可选区间。',
    samples: [
        sample(
            '小时与分钟',
            <TimerDemo />,
            '滚动并点击数值选择时间，范围限制为 08:00 至 18:00。',
            `const [value, setValue] = useState('09:30');

<Timer
    value={value}
    mode="HH:mm"
    min="08:00"
    max="18:00"
    onChange={setValue}
/>`
        )
    ],
    propsInfo: [
        api('value', '选中时间，格式应与 mode 一致。', 'String', "例如 '09:30'"),
        api('mode', '决定展示哪些滚动列。', 'String', "'HH:mm:ss' | 'HH:mm' | 'mm:ss'；默认 'HH:mm:ss'"),
        api('min', '最小可选时间，格式应与 mode 一致。', 'String', "例如 '08:00'"),
        api('max', '最大可选时间，格式应与 mode 一致。', 'String', "例如 '18:00'"),
        api('onChange', '选中完整有效时间后触发。', 'Function', 'value => {}')
    ]
});

export const UploadPage = createReferencePage({
    title: 'Upload · 文件上传',
    description: '打开系统文件选择器，校验扩展名，并通过状态回调反馈上传阶段。',
    note: '当前版本使用固定 2 秒的本地模拟流程，不会向 url 发请求；onSuccess、onFail 与 placeholder 尚未接入。sizeLimit 的实现按数值 × 1000 字节比较，与提示中的 M 单位不一致。',
    samples: [
        sample(
            '选择并模拟上传',
            <UploadDemo />,
            '选择 csv、json 或 txt 文件后，状态依次变为 START、INPROGRESS、SUCCESS。',
            `const [status, setStatus] = useState(null);

<Upload
    extsLimit={['csv', 'json', 'txt']}
    onChange={setStatus}
/>`
        )
    ],
    propsInfo: [
        api('extsLimit', '允许的文件扩展名，不含点号且区分大小写。', 'String[]', "['csv', 'json']"),
        api('sizeLimit', '文件大小限制；当前实现按传入值 × 1000 字节校验。', 'Number', '建议在修正单位前谨慎使用'),
        api('onChange', '每次状态变化时触发。', 'Function', "({ status, statusMessage }) => {}"),
        api('placeholder', '预期作为按钮文案；当前渲染未消费。', 'String', '尚未接入', true),
        api('url', '预期作为上传地址；当前模拟流程未消费。', 'String', '尚未接入', true),
        api('onSuccess', '预期的成功回调；当前实现未调用。', 'Function', '尚未接入', true),
        api('onFail', '预期的失败回调；当前实现未调用。', 'Function', '尚未接入', true)
    ]
});

export const EmptyPage = createReferencePage({
    title: 'Empty · 空状态',
    description: '当列表、搜索结果或详情区域没有可展示内容时，提供一致的占位反馈。',
    samples: [
        sample(
            '文案与图标',
            <EmptyDemo />,
            '编辑提示文案或切换默认图标。当前实现把字符串仅视为另一种开启图标的方式，不会使用字符串内容作为类名。',
            `const [showIcon, setShowIcon] = useState(true);

<Empty
    icon={showIcon}
    message="当前筛选条件下没有数据"
/>`
        )
    ],
    propsInfo: [
        api('icon', 'true 使用默认空状态图标；字符串只会开启通用 icon 类，不会把字符串内容作为类名；false 隐藏。', 'Boolean | String', '默认不显示'),
        api('message', '空状态提示文本。', 'String', '未传时使用 NO_DATA 的翻译结果'),
        api('style', '最外层容器的行内样式。', 'Object', '可选')
    ]
});

export const LoadingDimmerPage = createReferencePage({
    title: 'LoadingDimmer · 加载遮罩',
    description: '在具有定位上下文的局部容器内覆盖加载图标，适合短时数据请求或提交过程。',
    note: '组件本身不提供背景色、状态或文案；父容器需设置 position: relative，并由业务条件决定是否挂载。',
    samples: [
        sample(
            '局部加载状态',
            <LoadingDimmerDemo />,
            '点击按钮控制 LoadingDimmer 的挂载与卸载。',
            `<div style={{ position: 'relative', minHeight: 150 }}>
    <Content />
    {loading ? <LoadingDimmer /> : null}
</div>`
        )
    ],
    propsInfo: [api('—', '当前组件没有公开 props。', '—', '通过条件渲染控制显示状态')]
});

export const PiecePage = createReferencePage({
    title: 'Piece / PieceList · 轻量标签集合',
    description: 'Piece 展示单个轻量标签，PieceList 在此基础上管理可增删的标签集合。',
    note: '新增模式通过输入框的 Enter 事件提交；对象选项建议始终提供稳定且唯一的 id 或 value。',
    samples: [
        sample(
            '可增删标签',
            <PieceListDemo />,
            '悬停标签右侧可删除；点击加号、输入文本并按 Enter 可新增。',
            `const [options, setOptions] = useState([
    { id: 'react', name: 'React' },
    { id: 'docs', name: '组件文档' }
]);

<PieceList
    deleteAble
    addAble
    options={options}
    onChange={setOptions}
/>`
        )
    ],
    propsInfo: [
        api('Piece.children', '标签展示内容。', 'ReactNode', '必填'),
        api('Piece.className', '附加到标签的类名。', 'String', '可选'),
        api('Piece.onDelete', '提供后渲染删除入口，点击时触发。', 'Function', 'event => {}'),
        api('PieceList.options', '字符串、数字或带 id/value、name/label 的对象集合。', 'Array', '建议传入 [] 而非 undefined'),
        api('PieceList.deleteAble', '是否允许删除已有标签。', 'Boolean', '默认 false'),
        api('PieceList.addAble', '是否显示新增入口。', 'Boolean', '默认 false'),
        api('PieceList.onChange', '集合增删后触发，参数为新的原始选项数组。', 'Function', 'options => {}')
    ]
});

export const ModalPage = createReferencePage({
    title: 'Modal · 模态层容器',
    description: '将子内容通过 Portal 渲染到 document.body，并提供全屏遮罩与居中容器。',
    note: 'Modal 只负责挂载、遮罩与层级，不内置标题、按钮、关闭行为或焦点管理；这些由业务内容实现。',
    samples: [
        sample(
            '确认模态层',
            <ModalDemo />,
            '打开后，示例内容通过 Portal 出现在页面顶层；两个操作按钮都会关闭。',
            `const [open, setOpen] = useState(false);

<Modal toggle={open} mode="display">
    <div className="modal-card">
        <h3>确认发布此配置？</h3>
        <Button onClick={() => setOpen(false)}>关闭</Button>
    </div>
</Modal>`
        )
    ],
    propsInfo: [
        api('toggle', '控制模态层是否可见。', 'Boolean', '默认 false'),
        api('mode', 'display 关闭时销毁；visibility 关闭时保留并隐藏。', 'String', "'display' | 'visibility'；默认 'display'"),
        api('children', '渲染在居中容器中的自定义内容。', 'ReactNode', '可选')
    ]
});

export const WaterMarkPage = createReferencePage({
    title: 'WaterMark · 页面水印',
    description: '生成重复文字水印，用于标识截图、内部资料或环境信息。',
    note: '安全说明：当前 WaterMark 在 render 阶段直接改写 document.body，且卸载时不清理。为避免文档站残留全局节点，本页使用等效的局部受控预览，不自动挂载组件。',
    samples: [
        sample(
            '局部安全预览',
            <WaterMarkPreviewDemo />,
            '调整文本、角度和透明度。生产使用前建议先为组件补齐 effect 挂载与卸载清理。',
            `import { WaterMark } from 'xhm-ui';

// 当前实现会写入 document.body；请在页面级使用，并自行确保卸载清理。
<WaterMark
    id="page-watermark"
    content="仅供内部使用"
    rotate="-18"
    styles={{ fontSize: '14px', opacity: 0.2, color: '#687078' }}
/>`
        )
    ],
    propsInfo: [
        api('content', '重复展示的水印文本。', 'String', '默认空字符串'),
        api('id', '全局水印容器 DOM id。', 'String', '未传时使用内部默认 id'),
        api('rotate', '文字旋转角度，可传数字字符串。', 'String | Number', "例如 '-18'"),
        api('styles', '样式集合；读取 fontSize、opacity、color。', 'Object', "{ fontSize: '14px', opacity: 0.2, color: '#687078' }"),
        api('fontSize', '未在 styles 中设置时使用的字号。', 'String', "例如 '14px'"),
        api('opacity', '未在 styles 中设置时使用的透明度。', 'Number', '0 至 1'),
        api('color', '未在 styles 中设置时使用的文字颜色。', 'String', 'CSS 颜色值')
    ]
});

export const HighlightTextPage = createReferencePage({
    title: 'HilightTextWrapper · 文本高亮',
    description: '在纯字符串子节点中查找关键词，并将每个完全匹配片段包装为高亮 span。',
    note: '组件当前只处理直接传入的字符串，匹配区分大小写；不会递归处理嵌套元素，也不接受正则表达式。',
    samples: [
        sample(
            '动态关键词',
            <HighlightTextDemo />,
            '输入关键词观察精确匹配结果；清空输入时返回原始文本。',
            `<HilightTextWrapper
    keyword="组件"
    hilightStyle={{ color: '#b35f3f', fontWeight: 700 }}
>
    使用组件总览快速查找组件，再进入详情页核对组件 API。
</HilightTextWrapper>`
        )
    ],
    propsInfo: [
        api('keyword', '需要高亮的完整字符串片段。', 'String', '区分大小写'),
        api('hilightStyle', '应用到命中片段 span 的行内样式。', 'Object', '默认使用主题主色与 500 字重'),
        api('children', '待处理文本；非字符串节点会原样返回。', 'String | ReactNode', '建议传入纯字符串')
    ]
});

export const TranslatePage = createReferencePage({
    title: 'TranslateWrapper · 翻译包装器',
    description: '订阅全局语言变化，将字符串子节点作为 key 从已注册语言包中取值，并触发内容更新。',
    note: '语言状态由 Utils 统一管理；页面卸载时包装器会解除订阅，避免在多次路由切换后累积监听。',
    samples: [
        sample(
            '运行时切换语言',
            <TranslateDemo />,
            '切换语言后，CONFIRM、CANCEL 与 NO_DATA 会从组件库内置语言包中重新取值。',
            `Utils.setTranslateLang('en-US');

<TranslateWrapper>
    <div>
        <strong>CONFIRM</strong>
        <span>CANCEL</span>
        <span>NO_DATA</span>
    </div>
</TranslateWrapper>`
        )
    ],
    propsInfo: [
        api('children', '字符串会作为翻译 key；带 children 的 React 元素会被递归克隆。', 'ReactNode', '可选'),
        api('Utils.appendTranslatePool', '合并指定语言的自定义翻译字典。', 'Function', "Utils.appendTranslatePool('en-US', { KEY: 'Value' })"),
        api('Utils.setTranslateLang', '设置当前语言并通知订阅者。', 'Function', "Utils.setTranslateLang('en-US')"),
        api('Utils.getTranslateLang', '读取当前语言标识。', 'Function', '返回 String')
    ]
});

export const ThemePage = createReferencePage({
    title: 'ThemeRoller · 运行时主题',
    description: '运行时部署主题变量，并通过 ThemeRollerWrapper 或 ThemeRollerContainer 通知依赖主题的组件刷新。',
    note: 'deployTheme 会创建或更新页面中的动态样式规则，适合应用级设置；请集中管理配置，避免多个页面相互覆盖。',
    samples: [
        sample(
            '切换主色',
            <ThemeDemo />,
            '选择预设或自定义颜色，观察主按钮与文档强调色同步变化。',
            `import { ThemeRollerWrapper, Utils } from 'xhm-ui';

Utils.deployTheme({ 'primary-color': '#147d73' });

<ThemeRollerWrapper>
    <App />
</ThemeRollerWrapper>`
        )
    ],
    propsInfo: [
        api('Utils.deployTheme(config, customMap)', '部署组件库主题配置及可选的应用自定义规则映射。', 'Function', "Utils.deployTheme({ 'primary-color': '#147d73' })"),
        api('Utils.getThemeColors(key)', '读取全部主题配置，或按 key 读取单个值。', 'Function', "Utils.getThemeColors('primary-color')"),
        api('Utils.addCssRule(name, styles)', '向应用级动态主题映射追加规则。', 'Function', '返回动态样式配置结果'),
        api('ThemeRollerWrapper.children', '主题变化时克隆直接子节点，促使其重新渲染。', 'ReactNode', '通常包裹应用根组件'),
        api('ThemeRollerContainer(Component)', '高阶组件形式的主题订阅器。', 'Function', '返回包装后的组件类')
    ]
});
