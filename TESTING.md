# XHM UI 测试方案

## 1. 目标与边界

本项目是 React UI 组件库。测试的首要目标是保护公共契约：组件能否渲染、用户能否完成操作、回调是否返回约定的数据、状态是否正确同步，以及组件卸载后是否清理副作用。

测试以 `src/index.js` 的公开导出为准。Overview 的组件目录用于核对文档和演示覆盖，但 Overview Demo 不代替源码测试。构建后的 `es`、`lib`、`dist` 不重复统计源码覆盖率，只在发布前做导入和消费端烟测。

基本原则：

-   断言用户可观察的输出，不读取组件内部 `state`，也不直接调用私有方法。
-   优先通过 role、label、可见文本查询元素；只有缺少语义入口时才使用 `data-testid`。
-   不为整个 DOM 创建大快照。classname、结构或文本确实属于公共契约时，才做小范围快照或精确断言。
-   每个线上缺陷都补一条最小回归测试。
-   测试必须可重复，不依赖真实时间、随机数、网络速度或本机布局。

## 2. 当前测试栈

当前仓库已经配置：

-   Jest 29：测试运行器和覆盖率收集。
-   jsdom：组件 DOM 环境。
-   React Testing Library 12：React 17 兼容的渲染和查询工具。
-   `@testing-library/user-event`：模拟用户输入和点击。
-   `@testing-library/jest-dom`：可读的 DOM 断言。
-   Babel Jest：处理现有 JavaScript、JSX 和 TSX。
-   `package-lock.json`、`.nvmrc`：锁定依赖树及本地/CI Node 版本。
-   GitHub Actions：在 PR 和主分支推送时执行安装、Lint、测试、完整构建及发布包烟测。
-   发布包烟测：检查 npm 文件清单，并验证 ESM 语法、CommonJS 与 UMD 入口。

核心配置位于：

```text
jest.config.cjs
tests/setupTests.js
tests/test-utils.js
tests/mocks/styleMock.js
tests/mocks/fileMock.js
```

`jest-axe` 和 Playwright **尚未安装**。它们属于下一阶段，分别用于自动化 a11y 检查以及真实浏览器交互/视觉回归，不应在当前 CI 中调用。

## 3. 测试分层

| 层级             | 目的                                      | 当前工具             | 运行时机         |
| ---------------- | ----------------------------------------- | -------------------- | ---------------- |
| 单元测试         | 纯函数、Service、状态转换、日期与并发逻辑 | Jest                 | 每次 PR          |
| 组件契约测试     | Props、交互、回调、受控状态和生命周期     | Jest + RTL + jsdom   | 每次 PR          |
| 跨组件契约测试   | 公共导出、命名规范、组件目录覆盖          | Jest                 | 每次 PR          |
| 构建/包烟测      | 验证 `es`、`lib`、`dist` 可被消费者加载   | 构建命令 + Jest/Node | 主干与发布       |
| a11y 自动扫描    | 常见 ARIA 和语义问题                      | 下一阶段：jest-axe   | 后续 PR          |
| 浏览器与视觉回归 | 真实布局、焦点、滚动、Portal 定位和截图   | 下一阶段：Playwright | 后续 PR/夜间任务 |

jsdom 没有真实布局引擎。能够由 DOM 状态证明的行为放在组件契约层；依赖实际像素、滚动容器、浏览器焦点链或浮层定位的行为，保留到 Playwright 阶段，不用不断扩大的 jsdom mock 模拟浏览器。

## 4. 目录规范

模块自身的测试与源码就近存放，跨模块契约放在顶层 `tests`：

```text
src/
  components/
    button/
      __tests__/
        button.contract.test.js
  core/
    __tests__/
  utils/
    __tests__/

tests/
  contracts/
    public-exports.contract.test.js
    component-catalog.contract.test.js
    class-prefix.contract.test.js
  mocks/
    styleMock.js
    fileMock.js
  setupTests.js
  test-utils.js
```

命名约定：

-   `*.unit.test.js`：纯逻辑单元测试。
-   `*.contract.test.js`：组件或公共 API 契约。
-   `*.regression.test.js`：由具体缺陷产生的回归测试。
-   一个测试文件只负责一个组件或一个清晰的跨组件契约。

不要测试 `lib`、`es`、`build` 中与源码相同的行为，也不要把测试放进这些生成目录。

源码旁置的 `__tests__` 由根目录 `.babelignore` 排除，Babel 构建脚本同时使用 `--no-copy-ignored`，因此测试不会进入 `es`、`lib` 或 `build` 发布产物。新增测试命名必须继续使用 `__tests__`、`*.test.js` 或 `*.spec.js` 约定，不要移除这层发布隔离。

## 5. 当前命令

```bash
# 全部 Jest 测试
npm test

# 交互式监听
npm run test:watch

# src 内就近存放的测试
npm run test:unit

# tests/contracts 下的跨组件契约
npm run test:contract

# 生成 text、HTML、LCOV 和 JSON summary 覆盖率
npm run test:coverage

# CI 模式，限制 worker 并生成覆盖率
npm run test:ci

# 检查现有 TSX 源码类型
npm run typecheck

# 完整构建后检查 npm 发布文件及 ESM/CommonJS/UMD 入口
npm run test:package
```

调试单个文件时直接传路径：

```bash
npm test -- src/components/button/__tests__/button.contract.test.js
```

`npm run test:ci` 当前只负责 Jest。Overview 构建和发布包烟测应作为 CI 中独立步骤运行，避免一个脚本同时承担过多职责。

## 6. 每个组件的最小契约清单

每个从 `src/index.js` 导出的组件至少回答以下问题；不适用的项目可以省略，但应在代码评审中说明原因。

### 渲染与透传

-   最小 Props 是否能无异常渲染。
-   `children`、主要文本和默认状态是否可见。
-   `className`、`style` 及允许的原生属性是否正确透传。
-   公共 classname 是否使用 `xhm-` 前缀。
-   空数据、空 children 或可选 Props 缺失时是否有稳定输出。

### 状态

-   默认、禁用、只读、加载、错误、空状态是否正确。
-   受控值通过 `rerender` 改变后，视图是否同步。
-   若组件支持非受控模式，内部变化是否通过公开回调反馈。
-   重复设置相同值时，是否避免意外的重复事件。

### 交互与事件

-   使用 `userEvent` 完成点击、输入、选择和键盘操作。
-   回调触发次数、参数结构和调用顺序是否符合约定。
-   禁用或加载状态下是否阻止不允许的操作。
-   表单组件的 focus、blur、Enter、change、校验与提交路径是否完整。

### 异步和生命周期

-   Promise pending、resolve 以及组件卸载时的行为是否确定。
-   debounce、延时关闭、计时器更新是否可由 fake timer 控制。
-   卸载后是否清除 timer、全局事件和手动创建的 DOM 节点。
-   Portal 是否挂载到预期容器，并在关闭或卸载后移除。

### 语义与键盘

-   可交互元素是否能用合适的 role/name 查询。
-   Tab、Enter、Space、Escape 和方向键行为是否符合组件类型。
-   selected、expanded、disabled、错误等状态是否能被 DOM 语义表达。

当前阶段先用 RTL 和 jest-dom 编写这些断言。自动化 axe 扫描将在安装 `jest-axe` 后补充，不能用“尚未接入 axe”作为不测试键盘和语义的理由。

## 7. 组件风险矩阵

风险等级决定测试深度，不代表组件重要性高低。

| 等级 | 组件/模块                                                | 主要风险                                     | 最低要求                                              |
| ---- | -------------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------- |
| P0   | Form、Input 系列、Select、日期/时间组件、Calendar        | 受控状态、校验、日期边界、焦点、组合交互     | 主流程、边界、禁用、受控更新、回调参数                |
| P0   | Table、Tree、TransferBox                                 | 大量状态、选择/排序/过滤、递归数据、DOM 几何 | service 单测 + 组件主流程 + 空数据 + 卸载             |
| P0   | Popup、Tooltip、DropDown、Dialog、Drawer、Modal、Message | Portal、全局监听、层级、延时、焦点           | 打开/关闭、外部点击或 Escape、Portal 清理、timer 清理 |
| P0   | Upload、Timer、LimitAsyncGenerator                       | 异步、并发、重复调用、计时器                 | 确定性时钟、并发上限、完成事件、重复操作              |
| P0   | WaterMark、ThemeRoller、TranslateWrapper                 | `window`/`document` 全局副作用               | 重复挂载、配置更新、卸载恢复、模块隔离                |
| P1   | Button、Accordion、Checkbox、Radiobox、Tabs、ActiveTabs  | 点击/选择状态、异步 loading、子项协调        | 默认/禁用/关键变体、事件次数、键盘                    |
| P1   | Nav、Steps、Pagination、Piece                            | 导航、索引边界、列表更新                     | 首尾边界、受控更新、回调值、空集合                    |
| P2   | Empty、LoadingDimmer、HilightTextWrapper 等展示组件      | 文本、样式和轻量变换                         | 渲染烟测、关键 Props、classname                       |

P0 组件的逻辑分支和副作用清理必须在合并前覆盖。P2 组件不需要为纯样式排列制造大量低价值断言。

## 8. jsdom 隔离规则

### 基础环境

`tests/setupTests.js` 已提供 `matchMedia`、`ResizeObserver`、`requestAnimationFrame`、`scrollIntoView` 等基础实现，并在每个测试后恢复真实 timer。共享 polyfill 只表达“API 存在”，不能返回与所有组件都匹配的虚假布局结果。

### Portal 和全局 DOM

-   使用 RTL 的 `screen` 或 `document.body` 查询 Portal，不要假设它位于 `render` 返回的 container 内。
-   测试结束前关闭组件并调用 `unmount`，断言组件手动创建的节点已经移除。
-   若组件要求固定 Portal root，在测试内创建并在 `finally`/`afterEach` 中删除。
-   监听 `window`、`document` 的组件至少包含一次“挂载—卸载—再次触发事件”的测试，防止监听泄漏。
-   WaterMark 等修改全局对象的模块需要配合 `jest.resetModules()` 和显式恢复全局值，避免污染其他文件。

### Timer 和 Promise

-   不全局启用 fake timer；仅在需要的测试中调用 `jest.useFakeTimers()`。
-   通过 `jest.advanceTimersByTime()` 或 `jest.runOnlyPendingTimers()` 推进时间，禁止使用真实 `setTimeout` 等待。
-   异步 Promise 使用 `tests/test-utils.js` 中的 `createDeferred()` 控制 resolve/reject 时机。
-   timer 测试结束前确认队列被消费或组件已清理 timer，随后恢复真实 timer。
-   Promise 更新使用 `await`、`findBy*` 或 `waitFor`，不使用任意毫秒数的 sleep。

### DOM 几何

-   jsdom 中 `getBoundingClientRect()` 默认没有真实尺寸。
-   需要定位数据时，只对目标元素做局部 mock，并在测试后恢复。
-   Table 列宽、Popup 定位、滚动吸附等像素级结论不在 jsdom 中断言截图结果；这里只验证输入数据、触发条件和生成的状态。
-   resize/scroll 测试应主动派发事件，不能依赖 jsdom 自动布局。

## 9. 覆盖率策略

当前 `jest.config.cjs` 使用 Babel coverage，统计 `src/components`、`src/core` 和 `src/utils`，并排除明确的 backup、重构草稿和声明文件。不要按 `index_v2`、`index_v3` 等文件名笼统排除，因为部分版本正由公共入口导出。

当前 19 个套件建立的全库基线为 statements 25.80%、branches 16.91%、functions 22.29%、lines 26.10%；配置中的阻断门槛分别向下取整为 25%、16%、22%、26%。这里统计全部历史源码，而不只统计已有测试的文件，因此数值会真实暴露尚未覆盖的组件。Table 列宽管理器及公共 Table 入口新增的实现级测试同时提高了生产分支覆盖率。

覆盖率采用棘轮策略：

1. **建立基线**：先让核心测试稳定运行，记录 `npm run test:coverage` 的实际结果；当前阶段不为了设置漂亮数字补无意义断言。
2. **首次设门槛**：当前 Jest `coverageThreshold` 已按首批真实基线向下取整，立即阻断覆盖率下降；每次扩充测试后同步提高。
3. **增量要求**：新增或实质修改的文件目标为 statements/lines/functions 80%，branches 70%；P0 纯逻辑目标为 90%/80%。
4. **持续提高**：新增测试后同步上调全局门槛。除删除生产代码或调整统计范围外，不降低阈值；确需降低时必须在 PR 中说明原因和恢复计划。
5. **长期目标**：全局 statements/lines/functions 80%，branches 70%；P0 核心逻辑 90%/80%。

覆盖率不是完成标准。一个只有 render smoke 的高覆盖文件，不能替代回调参数、状态转换、卸载清理和键盘路径的契约测试。

## 10. CI 路线

### 第一阶段：已接入

`.github/workflows/verify.yml` 已在 pull request 及 `main`/`master` 推送时依次执行：

```bash
npm ci --legacy-peer-deps --ignore-scripts
npm run lint:js
npm run typecheck
npm run test:ci
npm run build
npm run build:overview
npm run test:package
```

原有 263 项 ESLint 存量错误已经清理，`npm run lint:js` 当前以零错误、零警告作为基线。后续 PR 应保持该命令通过，不要通过全局关闭规则来制造“通过”。

项目已提交 npm 锁文件，并由 `.nvmrc`、`packageManager` 和 `engines` 约束工具链。完整构建已从不兼容当前 Node/Apple Silicon 的 Node Sass 迁移到 Dart Sass；`@babel/runtime` 也已成为正式运行依赖，不再依靠测试包或路由包的传递安装。

`npm run test:package` 使用 `npm pack --dry-run` 校验发布清单，禁止 `src`、Overview、测试、构建脚本和未完成 TSX 草稿进入 tarball；同时解析 ESM 入口并实际加载 CommonJS、UMD 入口。CI 会先执行完整构建再运行该烟测。

### 第二阶段：a11y

安装并配置 `jest-axe` 后：

-   为 P0/P1 组件的默认、打开和错误状态增加 axe 测试。
-   已知问题使用有负责人和到期时间的豁免清单管理。
-   CI 禁止新增未登记 violation，不能全局关闭规则。

### 第三阶段：真实浏览器与视觉回归

安装 Playwright 后复用 Overview Demo：

-   检查所有组件详情路由和 `#overview`、`#examples`、`#api` 锚点。
-   覆盖 Dialog、Tooltip、Popup、Tree、Table 等依赖真实布局的交互。
-   固定浏览器版本、视口、字体、日期、时区、动画和测试数据后再生成截图。
-   PR 使用 Chromium；Firefox/WebKit 可放在 nightly，减少跨浏览器截图噪声。
-   视觉基线只能通过显式命令人工更新并参与代码审查，CI 不自动接受新截图。

## 11. 完成定义

新增或修改组件在合并前应满足：

-   测试覆盖对应的公共行为和历史缺陷。
-   P0/P1 组件包含交互，而不只是 render smoke。
-   异步、Portal、全局事件和 timer 均有隔离或清理证明。
-   无新增未解释的 React warning、未处理 Promise 或测试泄漏。
-   `npm run test:ci` 通过，覆盖率不低于当前棘轮。
-   Overview 中相关 Demo/API 与组件实际行为一致。
-   如果行为必须依赖真实布局，已登记到 Playwright 阶段，而不是用脆弱的全局几何 mock 掩盖。

## 12. 当前实施审计（2026-08-07）

当前基线为 19 个套件、148 个通过、19 个 `todo`、0 个快照。63 个公共导出全部有入口契约；39 个 Overview 目录项全部有唯一详情路由、可解析模块/公开导出，以及 `overview`、`examples`、`api` 三个标准锚点。身份契约同时阻止生产 classname 回退到 `cc-`，并扫描仓库文本以防原公司名称重新出现。

行为级覆盖集中在 Accordion、Button、Checkbox、Dialog、Empty、Input、Message、Pagination、Popup、Radiobox/RadioboxGroup、Steps、Table、Tabs 和 TransferBox。Table 已覆盖 px/%/auto 混合列宽、min/max、超宽、固定列偏移、columns 更新和表头/正文共享轨道；`Utils` 的 LimitAsync 实现也已有较完整的实现级测试。其余大量公共导出当前仍只有入口或目录烟测。

因此，测试基础设施、可复现安装、CI、跨组件契约和首批回归测试已经实施，但“所有公开组件均达到最小行为契约”尚未完成。下一批优先补：

1. Form、CheckboxGroup/Generator、Input 衍生组件及 Select/SuperSelect。
2. Calendar、日期/时间组件和 Tree/service；Table 后续补 selection/sort/filter 的交互契约。
3. Tooltip、DropDown、Drawer、Modal、Dialog hooks/异步确认及 Message 静态 API。
4. Upload、Timer、WaterMark、ThemeRoller、Translate/Observer 等异步或全局副作用模块。

`jest-axe`、Playwright 和视觉回归仍属于后续阶段，不计入当前已完成范围。
