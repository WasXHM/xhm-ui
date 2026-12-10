export const componentCategories = [
    {
        id: 'base',
        title: '基础',
        description: '构成界面的最小交互与内容单元'
    },
    {
        id: 'form',
        title: '表单与输入',
        description: '采集、校验与组织用户输入'
    },
    {
        id: 'data',
        title: '数据展示',
        description: '表达列表、层级、时间与空状态'
    },
    {
        id: 'navigation',
        title: '导航',
        description: '在页面、步骤与内容分区之间移动'
    },
    {
        id: 'feedback',
        title: '反馈与浮层',
        description: '承载提示、确认、临时内容与异步状态'
    },
    {
        id: 'utility',
        title: '工具',
        description: '页面级增强与跨组件能力'
    }
];

export const componentCatalog = [
    {
        id: 'button',
        path: '/button',
        name: 'Button',
        title: '按钮',
        categoryId: 'base',
        source: 'src/components/button',
        summary: '触发即时操作，支持主次层级、尺寸、禁用、图标与 Promise 加载约定。',
        exports: ['Button'],
        tags: ['操作', '异步反馈']
    },
    {
        id: 'accordion',
        path: '/accordion',
        name: 'Accordion',
        title: '折叠面板',
        categoryId: 'base',
        source: 'src/components/accordion',
        summary: '在有限空间内分组展示内容，支持单项或多项同时展开。',
        exports: ['Accordion', 'Accordion.Item'],
        tags: ['内容分组', '展开收起']
    },
    {
        id: 'input',
        path: '/input',
        name: 'Input',
        title: '输入框',
        categoryId: 'form',
        source: 'src/components/form/input',
        summary: '文本输入组件族，包含普通、搜索、数字与多行输入，并提供校验能力。',
        exports: ['Input', 'SearchInput', 'NumberInput', 'Textarea'],
        tags: ['校验', '受控输入']
    },
    {
        id: 'checkbox',
        path: '/checkbox',
        name: 'Checkbox',
        title: '复选框',
        categoryId: 'form',
        source: 'src/components/form/checkbox',
        summary: '表达独立的布尔选择，可用于多选集合或开关式条件。',
        exports: ['Checkbox'],
        tags: ['多选', '状态']
    },
    {
        id: 'checkbox-group',
        path: '/checkbox-group',
        name: 'CheckboxGroup',
        title: '复选框组',
        categoryId: 'form',
        source: 'src/components/form/checkbox/checkbox-group.js',
        summary: '统一管理一组复选框的值、禁用状态与批量变化。',
        exports: ['CheckboxGroup', 'CheckboxGenerator'],
        tags: ['多选集合', '数据驱动']
    },
    {
        id: 'radiobox',
        path: '/radiobox',
        name: 'Radiobox',
        title: '单选框',
        categoryId: 'form',
        source: 'src/components/form/radiobox',
        summary: '从一组互斥选项中选择一个值，可单独使用或交由分组容器管理。',
        exports: ['Radiobox', 'RadioboxGroup'],
        tags: ['单选', '互斥']
    },
    {
        id: 'select',
        path: '/select',
        name: 'Select',
        title: '选择器',
        categoryId: 'form',
        source: 'src/components/select',
        summary: '覆盖单选、多选、搜索、树形数据、分组、批量选择与自定义渲染。',
        exports: ['Select', 'SuperSelect', 'Select.Option', 'Select.OptGroup'],
        tags: ['搜索', '多选', '树形数据']
    },
    {
        id: 'form',
        path: '/form',
        name: 'Form',
        title: '表单',
        categoryId: 'form',
        source: 'src/components/form',
        summary: '聚合字段值与校验状态，统一向提交动作提供表单数据。',
        exports: ['Form'],
        tags: ['字段聚合', '校验']
    },
    {
        id: 'upload',
        path: '/upload',
        name: 'Upload',
        title: '文件上传',
        categoryId: 'form',
        source: 'src/components/upload',
        summary: '选择文件并反馈校验与上传状态，支持扩展名和大小限制。',
        exports: ['Upload'],
        tags: ['文件', '状态反馈']
    },
    {
        id: 'date-picker',
        path: '/date-picker',
        name: 'DatePicker',
        title: '日期选择器',
        categoryId: 'form',
        source: 'src/components/date-picker',
        summary: '以输入框和弹出日历组合选择单个日期。',
        exports: ['DatePicker'],
        tags: ['日期', '弹出层']
    },
    {
        id: 'date-range-picker',
        path: '/date-range-picker',
        name: 'DateRangePicker',
        title: '日期范围选择器',
        categoryId: 'form',
        source: 'src/components/date-range-picker',
        summary: '选择起止日期并处理范围覆盖与格式化。',
        exports: ['DateRangePicker'],
        tags: ['日期范围', '格式化']
    },
    {
        id: 'datetime-picker',
        path: '/datetime-picker',
        name: 'DateTimePicker',
        title: '日期时间选择器',
        categoryId: 'form',
        source: 'src/components/datetime-picker',
        summary: '在一个浮层中组合日历与时间列，输出完整日期时间。',
        exports: ['DateTimePicker'],
        tags: ['日期', '时间']
    },
    {
        id: 'time-picker',
        path: '/time-picker',
        name: 'TimePicker',
        title: '时间选择器',
        categoryId: 'form',
        source: 'src/components/time-picker',
        summary: '以输入框和弹出时间面板选择时、分、秒。',
        exports: ['TimePicker'],
        tags: ['时间', '格式化']
    },
    {
        id: 'transfer-box',
        path: '/transfer-box',
        name: 'TransferBox',
        title: '穿梭框',
        categoryId: 'form',
        source: 'src/components/transferBox',
        summary: '在左右列表间移动条目，用于管理可选集合与已选集合。',
        exports: ['TransferBox'],
        tags: ['集合', '批量选择']
    },
    {
        id: 'calendar',
        path: '/calendar',
        name: 'Calendar',
        title: '日历',
        categoryId: 'data',
        source: 'src/components/calendar',
        summary: '展示并选择日、月、年，支持范围覆盖、限制和视图切换。',
        exports: ['Calendar', 'RangeCalendar'],
        tags: ['日期', '范围']
    },
    {
        id: 'calendar-group',
        path: '/calendar-group',
        name: 'CalendarGroup',
        title: '日历组合',
        categoryId: 'data',
        source: 'src/components/calendar/index.group.js',
        summary: '并排组织多个日历，适合跨月范围选择和连续日期浏览。',
        exports: ['CalendarGroup'],
        tags: ['多日历', '范围']
    },
    {
        id: 'timer',
        path: '/timer',
        name: 'Timer',
        title: '时间面板',
        categoryId: 'data',
        source: 'src/components/timer',
        summary: '直接呈现时、分、秒滚动列，并支持最小值、最大值与显示模式。',
        exports: ['Timer'],
        tags: ['时间', '面板']
    },
    {
        id: 'table',
        path: '/table',
        name: 'Table',
        title: '表格',
        categoryId: 'data',
        source: 'src/components/table',
        summary: '展示二维数据，覆盖排序、过滤、选择、固定列、列宽和分页组合。',
        exports: ['Table'],
        tags: ['数据矩阵', '排序', '过滤']
    },
    {
        id: 'tree',
        path: '/tree',
        name: 'Tree',
        title: '树',
        categoryId: 'data',
        source: 'src/components/tree',
        summary: '表达层级数据，支持搜索、异步加载、选择、拖拽和节点操作。',
        exports: ['Tree', 'CheckableTree', 'DraggableTree'],
        tags: ['层级数据', '拖拽', '异步']
    },
    {
        id: 'empty',
        path: '/empty',
        name: 'Empty',
        title: '空状态',
        categoryId: 'data',
        source: 'src/components/empty',
        summary: '当列表或详情没有可展示内容时，提供一致的占位反馈。',
        exports: ['Empty'],
        tags: ['空数据', '反馈']
    },
    {
        id: 'piece',
        path: '/piece',
        name: 'Piece',
        title: '标签条目',
        categoryId: 'data',
        source: 'src/components/piece',
        summary: '展示轻量标签，并通过 PieceList 提供增删与集合变更。',
        exports: ['Piece', 'PieceList'],
        tags: ['标签', '集合编辑']
    },
    {
        id: 'nav',
        path: '/nav',
        name: 'Nav',
        title: '导航',
        categoryId: 'navigation',
        source: 'src/components/nav',
        summary: '以组件结构或数据源描述多级导航，并管理激活项。',
        exports: ['Nav', 'Nav.Item', 'Nav.SubNav'],
        tags: ['多级', '路由']
    },
    {
        id: 'tabs',
        path: '/tabs',
        name: 'Tabs',
        title: '选项卡',
        categoryId: 'navigation',
        source: 'src/components/tabs',
        summary: '在同一上下文中切换不同内容分区。',
        exports: ['Tabs', 'Tabs.TabContent'],
        tags: ['内容切换']
    },
    {
        id: 'active-tabs',
        path: '/active-tabs',
        name: 'ActiveTabs',
        title: '动态选项卡',
        categoryId: 'navigation',
        source: 'src/components/active-tabs',
        summary: '面向工作区场景的可新增、关闭、滚动与激活标签页。',
        exports: ['ActiveTabs', 'ActiveTabs.Content'],
        tags: ['动态标签', '工作区'],
        status: 'bug'
    },
    {
        id: 'steps',
        path: '/steps',
        name: 'Steps',
        title: '步骤条',
        categoryId: 'navigation',
        source: 'src/components/steps',
        summary: '展示任务所处阶段，明确已完成、当前与待处理步骤。',
        exports: ['Steps'],
        tags: ['流程', '进度']
    },
    {
        id: 'pagination',
        path: '/pagination',
        name: 'Pagination',
        title: '分页',
        categoryId: 'navigation',
        source: 'src/components/pagination',
        summary: '在大数据集合中切换页码和每页条目数。',
        exports: ['Pagination'],
        tags: ['页码', '数据导航']
    },
    {
        id: 'dropdown',
        path: '/dropdown',
        name: 'DropDown',
        title: '下拉容器',
        categoryId: 'feedback',
        source: 'src/components/dropdown',
        summary: '将触发器与浮层内容组合，管理显隐、定位和外部点击。',
        exports: ['DropDown', 'DropDownV2'],
        tags: ['浮层', '触发器']
    },
    {
        id: 'popup',
        path: '/popup',
        name: 'Popup',
        title: '气泡层',
        categoryId: 'feedback',
        source: 'src/components/popup',
        summary: '通过 Portal 呈现临时浮层，并支持遮罩和外部样式扩展。',
        exports: ['Popup'],
        tags: ['Portal', '浮层']
    },
    {
        id: 'tooltip',
        path: '/tooltip',
        name: 'Tooltip',
        title: '文字提示',
        categoryId: 'feedback',
        source: 'src/components/tooltip',
        summary: '在悬停或指定事件下补充简短说明。',
        exports: ['Tooltip'],
        tags: ['提示', '悬停']
    },
    {
        id: 'dialog',
        path: '/dialog',
        name: 'Dialog',
        title: '对话框',
        categoryId: 'feedback',
        source: 'src/components/dialog',
        summary: '承载确认、表单和阻断式任务，提供组件与 Hooks 调用方式。',
        exports: ['Dialog', 'useDialog', 'useConfirmDialog'],
        tags: ['确认', 'Hooks']
    },
    {
        id: 'drawer',
        path: '/drawer',
        name: 'Drawer',
        title: '抽屉',
        categoryId: 'feedback',
        source: 'src/components/drawer',
        summary: '从页面边缘展开补充工作区，适合编辑和查看详情。',
        exports: ['Drawer'],
        tags: ['侧滑面板', '详情']
    },
    {
        id: 'message',
        path: '/message',
        name: 'Message',
        title: '消息提示',
        categoryId: 'feedback',
        source: 'src/components/message',
        summary: '提供成功、警告、错误和普通消息的全局反馈。',
        exports: ['Message'],
        tags: ['全局反馈', '状态']
    },
    {
        id: 'modal',
        path: '/modal',
        name: 'Modal',
        title: '模态容器',
        categoryId: 'feedback',
        source: 'src/components/modal',
        summary: '使用 Portal 与层级管理承载自定义模态内容。',
        exports: ['Modal'],
        tags: ['Portal', '遮罩']
    },
    {
        id: 'loading-dimmer',
        path: '/loading-dimmer',
        name: 'LoadingDimmer',
        title: '加载遮罩',
        categoryId: 'feedback',
        source: 'src/components/loadingDimmer',
        summary: '覆盖局部容器并表达处理中状态。',
        exports: ['LoadingDimmer'],
        tags: ['加载', '局部遮罩']
    },
    {
        id: 'water-mark',
        path: '/water-mark',
        name: 'WaterMark',
        title: '页面水印',
        categoryId: 'utility',
        source: 'src/components/water-mark',
        summary: '在页面上生成不可交互的重复文字水印。',
        exports: ['WaterMark'],
        tags: ['页面级', '安全标识']
    },
    {
        id: 'highlight-text',
        path: '/highlight-text',
        name: 'HilightTextWrapper',
        title: '文本高亮',
        categoryId: 'utility',
        source: 'src/components/hilightTextWrapper',
        summary: '在纯文本中标记与关键词完全匹配的片段，并允许自定义高亮样式。',
        exports: ['HilightTextWrapper'],
        tags: ['关键词', '文本处理']
    },
    {
        id: 'translate-wrapper',
        path: '/translate-wrapper',
        name: 'TranslateWrapper',
        title: '翻译包装器',
        categoryId: 'utility',
        source: 'src/components/translate',
        summary: '订阅语言变化并将字符串子节点交给已部署的翻译字典处理。',
        exports: ['TranslateWrapper'],
        tags: ['国际化', '响应更新']
    },
    {
        id: 'limit-async',
        path: '/limit-async',
        name: 'LimitAsyncGenerator',
        title: '异步并发高阶函数',
        categoryId: 'utility',
        source: 'src/utils/limitAsyncHoc.js',
        summary: '接收一个异步方法并返回由共享 Manager 统一限制并发、记录状态的新异步方法。',
        exports: [
            'Utils.LimitAsyncGenerator',
            'Utils.setLimitAsyncCount',
            'Utils.getLimitAsyncManagerState',
            'Utils.bindLimitAsyncFinishedAll'
        ],
        tags: ['异步', '高阶函数', '并发控制', '任务队列', 'Promise', '状态监控']
    },
    {
        id: 'theme',
        path: '/theme',
        name: 'ThemeRoller',
        title: '运行时主题',
        categoryId: 'utility',
        source: 'src/utils/themeRoller.js',
        summary: '通过 Utils 与主题包装器在运行时部署主色，并通知依赖主题的组件刷新。',
        exports: ['Utils.deployTheme', 'ThemeRollerContainer', 'ThemeRollerWrapper'],
        tags: ['主题色', '运行时配置']
    }
];

export const getCategory = categoryId =>
    componentCategories.find(category => category.id === categoryId);

export const getComponentMeta = componentId =>
    componentCatalog.find(component => component.id === componentId);
