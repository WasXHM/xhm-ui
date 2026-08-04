import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Utils } from 'xhm-ui';

import DemoPage from './../../components/DemoPage';

const {
    LimitAsyncGenerator,
    bindLimitAsyncFinishedAll,
    getLimitAsyncManagerState,
    setLimitAsyncCount
} = Utils;

const TASK_TEMPLATES = [
    { label: '客户分群切片 07', duration: 860 },
    { label: '行为索引回填 12', duration: 1320 },
    { label: '标签快照校验 03', duration: 640 },
    { label: '订单特征聚合 19', duration: 1510 },
    { label: '触点明细归档 08', duration: 980 },
    { label: '渠道映射更新 14', duration: 1170 },
    { label: '偏好向量计算 05', duration: 720 },
    { label: '人群规模预估 21', duration: 1430 },
    { label: '去重规则执行 09', duration: 1050 },
    { label: '结果摘要生成 16', duration: 790 },
    { label: '质量指标抽样 11', duration: 1260 },
    { label: '缓存版本发布 04', duration: 570 }
];

const PHASE_LABELS = {
    idle: '等待运行',
    running: '调度中',
    finished: '本批次完成'
};

const finishedSubscribers = new Set();
let finishedBridgeBound = false;

function subscribeFinished(callback) {
    if (!finishedBridgeBound) {
        bindLimitAsyncFinishedAll(() => {
            Array.from(finishedSubscribers).forEach(listener => listener());
        });
        finishedBridgeBound = true;
    }

    finishedSubscribers.add(callback);
    return () => finishedSubscribers.delete(callback);
}

const executeLimitedTask = LimitAsyncGenerator(task =>
    new Promise(resolve => {
        window.setTimeout(() => {
            resolve({ taskId: task.id, plannedDuration: task.duration });
        }, task.duration);
    })
);

function createTasks(runId, startIndex, count) {
    return Array.from({ length: count }, (_, offset) => {
        const sequence = startIndex + offset;
        const template = TASK_TEMPLATES[sequence % TASK_TEMPLATES.length];
        const round = Math.floor(sequence / TASK_TEMPLATES.length);

        return {
            id: `${runId}-${sequence}`,
            runId,
            sequence,
            label: round ? `${template.label} · ${round + 1}` : template.label,
            duration: template.duration + round * 90,
            status: 'queued',
            laneId: null,
            startedAt: null,
            endedAt: null
        };
    });
}

function readRunLogs(runId) {
    const logsByTaskId = new Map();
    const stateMatrix = getLimitAsyncManagerState() || [];

    stateMatrix.forEach((laneLogs, laneId) => {
        (laneLogs || []).forEach(log => {
            const args = log && log.data && log.data.args;
            const task = args && args[0];

            if (!task || task.runId !== runId) {
                return;
            }

            logsByTaskId.set(task.id, {
                laneId,
                startedAt: log.startDatetime && log.startDatetime.getTime(),
                endedAt: log.endDatetime && log.endDatetime.getTime()
            });
        });
    });

    return logsByTaskId;
}

function mergeTaskLogs(tasks, runId, logMap) {
    const taskLogMap = logMap || readRunLogs(runId);

    return tasks.map(task => {
        const log = taskLogMap.get(task.id);
        if (!log) {
            return task;
        }

        return {
            ...task,
            laneId: log.laneId,
            startedAt: log.startedAt,
            endedAt: log.endedAt,
            status: log.endedAt ? 'done' : 'running'
        };
    });
}

function formatDuration(milliseconds) {
    if (!milliseconds && milliseconds !== 0) {
        return '—';
    }
    if (milliseconds < 1000) {
        return `${Math.round(milliseconds)} ms`;
    }
    return `${(milliseconds / 1000).toFixed(1)} s`;
}

function TaskBlock({ task, now }) {
    const elapsed = task.startedAt ? (task.endedAt || now) - task.startedAt : 0;
    const progress = task.status === 'done'
        ? 1
        : task.status === 'running'
            ? Math.min(elapsed / task.duration, 0.94)
            : 0;

    return (
        <article className={`docs-limit-task is-${task.status}`}>
            <div className="docs-limit-task-heading">
                <span>{String(task.sequence + 1).padStart(2, '0')}</span>
                <small>{task.status === 'done' ? 'DONE' : 'RUNNING'}</small>
            </div>
            <strong>{task.label}</strong>
            <div className="docs-limit-task-progress" aria-hidden="true">
                <i style={{ transform: `scaleX(${progress})` }} />
            </div>
            <div className="docs-limit-task-meta">
                <span>{formatDuration(task.duration)}</span>
                <span>{task.status === 'done' ? formatDuration(elapsed) : `${Math.round(progress * 100)}%`}</span>
            </div>
        </article>
    );
}

function Metric({ label, value, detail }) {
    return (
        <div className="docs-limit-metric">
            <span>{label}</span>
            <strong>{value}</strong>
            <small>{detail}</small>
        </div>
    );
}

function LimitAsyncVisualizer() {
    const [concurrency, setConcurrency] = useState(3);
    const [taskCount, setTaskCount] = useState(10);
    const [tasks, setTasks] = useState([]);
    const [events, setEvents] = useState([]);
    const [phase, setPhase] = useState('idle');
    const [runId, setRunId] = useState(null);
    const [startedAt, setStartedAt] = useState(null);
    const [finishedAt, setFinishedAt] = useState(null);
    const [now, setNow] = useState(Date.now());

    const activeRunRef = useRef(null);
    const nextTaskSequenceRef = useRef(0);
    const eventSequenceRef = useRef(0);
    const observedStartRunRef = useRef(null);

    const appendEvent = useCallback((type, title, detail, timestamp = Date.now()) => {
        eventSequenceRef.current += 1;
        setEvents(current => current.concat({
            id: eventSequenceRef.current,
            type,
            title,
            detail,
            timestamp
        }));
    }, []);

    useEffect(() => subscribeFinished(() => {
        const activeRunId = activeRunRef.current;
        if (!activeRunId) {
            return;
        }

        const completedAt = Date.now();
        const logMap = readRunLogs(activeRunId);
        setTasks(current => mergeTaskLogs(current, activeRunId, logMap));
        setNow(completedAt);
        setFinishedAt(completedAt);
        setPhase('finished');
        appendEvent(
            'finished',
            'FINISHED_ALL',
            '公开完成钩子确认所有并发管道已经释放。',
            completedAt
        );
        activeRunRef.current = null;
    }), [appendEvent]);

    useEffect(() => {
        if (phase !== 'running' || !runId) {
            return undefined;
        }

        const synchronize = () => {
            const currentTime = Date.now();
            const logMap = readRunLogs(runId);

            setTasks(current => mergeTaskLogs(current, runId, logMap));
            setNow(currentTime);

            if (logMap.size && observedStartRunRef.current !== runId) {
                observedStartRunRef.current = runId;
                appendEvent(
                    'started',
                    'START_FIRST',
                    '首个任务日志已出现；该事件存在于内部 Manager，但当前没有公开绑定函数。',
                    currentTime
                );
            }
        };

        synchronize();
        const timer = window.setInterval(synchronize, 100);
        return () => window.clearInterval(timer);
    }, [appendEvent, phase, runId]);

    const startRun = () => {
        const runStartedAt = Date.now();
        const nextRunId = `limit-async-${runStartedAt}-${Math.ceil(Math.random() * 1000)}`;
        const firstTasks = createTasks(nextRunId, 0, taskCount);

        setLimitAsyncCount(concurrency);
        activeRunRef.current = nextRunId;
        nextTaskSequenceRef.current = firstTasks.length;
        observedStartRunRef.current = null;
        eventSequenceRef.current = 1;

        setRunId(nextRunId);
        setTasks(firstTasks);
        setStartedAt(runStartedAt);
        setFinishedAt(null);
        setNow(runStartedAt);
        setPhase('running');
        setEvents([{
            id: 1,
            type: 'queued',
            title: 'QUEUE_CREATED',
            detail: `${firstTasks.length} 个 Promise 任务进入全局队列，并发上限为 ${concurrency}。`,
            timestamp: runStartedAt
        }]);

        firstTasks.forEach(task => executeLimitedTask(task));
    };

    const appendTasks = () => {
        const activeRunId = activeRunRef.current;
        if (!activeRunId) {
            return;
        }

        const extraTasks = createTasks(activeRunId, nextTaskSequenceRef.current, 4);
        nextTaskSequenceRef.current += extraTasks.length;
        setTasks(current => current.concat(extraTasks));
        appendEvent('queued', 'QUEUE_APPENDED', '运行中追加 4 个任务，空闲管道会继续领取。');
        extraTasks.forEach(task => executeLimitedTask(task));
    };

    const runningTasks = tasks.filter(task => task.status === 'running');
    const queuedTasks = tasks.filter(task => task.status === 'queued');
    const completedTasks = tasks.filter(task => task.status === 'done');
    const elapsed = startedAt ? (finishedAt || now) - startedAt : 0;
    const completionRate = tasks.length ? completedTasks.length / tasks.length : 0;

    const laneIds = useMemo(() => {
        const laneSet = new Set(Array.from({ length: concurrency }, (_, index) => index));
        tasks.forEach(task => {
            if (task.laneId !== null) {
                laneSet.add(task.laneId);
            }
        });
        return Array.from(laneSet).sort((left, right) => left - right);
    }, [concurrency, tasks]);

    return (
        <div className={`docs-limit-lab is-${phase}`}>
            <header className="docs-limit-lab-header">
                <div>
                    <span className="docs-limit-kicker">HIGHER-ORDER ASYNC WRAPPER</span>
                    <strong>异步方法并发观察台</strong>
                </div>
                <div className="docs-limit-phase" role="status">
                    <i aria-hidden="true" />
                    {PHASE_LABELS[phase]}
                </div>
            </header>

            <div className="docs-limit-metrics" aria-label="任务执行指标">
                <Metric label="并发上限" value={concurrency} detail="条可用管道" />
                <Metric label="执行中" value={runningTasks.length} detail={`不超过 ${concurrency}`} />
                <Metric label="等待中" value={queuedTasks.length} detail="先进先出" />
                <Metric label="已完成" value={`${completedTasks.length}/${tasks.length || 0}`} detail={`${Math.round(completionRate * 100)}%`} />
                <Metric label="批次耗时" value={formatDuration(elapsed)} detail={phase === 'finished' ? '已停止计时' : '实时更新'} />
            </div>

            <div className="docs-limit-workspace">
                <aside className="docs-limit-controls" aria-label="模拟参数">
                    <div className="docs-limit-control-heading">
                        <span>运行参数</span>
                        <small>下一批次生效</small>
                    </div>

                    <label className="docs-limit-field">
                        <span>
                            并发数
                            <output>{concurrency}</output>
                        </span>
                        <input
                            type="range"
                            min="1"
                            max="6"
                            step="1"
                            value={concurrency}
                            disabled={phase === 'running'}
                            onChange={event => setConcurrency(Number(event.target.value))}
                        />
                        <small>限制同时处于 running 状态的 Promise 数量。</small>
                    </label>

                    <label className="docs-limit-field">
                        <span>
                            初始任务数
                            <output>{taskCount}</output>
                        </span>
                        <input
                            type="range"
                            min="6"
                            max="14"
                            step="2"
                            value={taskCount}
                            disabled={phase === 'running'}
                            onChange={event => setTaskCount(Number(event.target.value))}
                        />
                        <small>每个任务使用固定但不同的模拟耗时。</small>
                    </label>

                    <div className="docs-limit-actions">
                        <button type="button" disabled={phase === 'running'} onClick={startRun}>
                            {phase === 'finished' ? '重新运行' : '开始模拟'}
                        </button>
                        <button
                            className="is-secondary"
                            type="button"
                            disabled={phase !== 'running'}
                            onClick={appendTasks}
                        >
                            追加 4 个任务
                        </button>
                    </div>

                    <div className="docs-limit-warning" role="note">
                        当前实现没有 Promise reject 的续管与外层拒绝传递。这个 Demo 只创建会 resolve 的任务。
                    </div>
                </aside>

                <section className="docs-limit-stage" aria-label="并发执行管道">
                    <div className="docs-limit-stage-heading">
                        <div>
                            <span>EXECUTION LANES</span>
                            <strong>管道与任务</strong>
                        </div>
                        <small>{laneIds.length} lanes observed</small>
                    </div>

                    <div className="docs-limit-lanes-scroll">
                        <div
                            className="docs-limit-lanes"
                            style={{
                                gridTemplateColumns: `repeat(${laneIds.length}, minmax(146px, 1fr))`,
                                minWidth: `${laneIds.length * 154}px`
                            }}
                        >
                            {laneIds.map(laneId => {
                                const laneTasks = tasks
                                    .filter(task => task.laneId === laneId)
                                    .sort((left, right) => left.sequence - right.sequence);
                                const laneRunning = laneTasks.some(task => task.status === 'running');

                                return (
                                    <div className={`docs-limit-lane ${laneRunning ? 'is-running' : ''}`} key={laneId}>
                                        <header>
                                            <span>PIPE {String(laneId + 1).padStart(2, '0')}</span>
                                            <small>{laneRunning ? 'BUSY' : 'IDLE'}</small>
                                        </header>
                                        <div className="docs-limit-lane-tasks">
                                            {laneTasks.length ? laneTasks.map(task => (
                                                <TaskBlock key={task.id} task={task} now={now} />
                                            )) : (
                                                <div className="docs-limit-lane-empty">
                                                    <i aria-hidden="true" />
                                                    等待任务
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </div>

            <div className="docs-limit-bottom-grid">
                <section className="docs-limit-queue" aria-labelledby="limit-queue-title">
                    <header>
                        <div>
                            <span>FIFO QUEUE</span>
                            <strong id="limit-queue-title">等待队列</strong>
                        </div>
                        <small>{queuedTasks.length} pending</small>
                    </header>
                    {queuedTasks.length ? (
                        <div className="docs-limit-queue-items">
                            {queuedTasks.map(task => (
                                <span key={task.id}>
                                    <b>{String(task.sequence + 1).padStart(2, '0')}</b>
                                    {task.label}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <div className="docs-limit-empty">
                            {phase === 'idle' ? '运行后将在这里看到尚未获得管道的任务。' : '当前没有等待任务。'}
                        </div>
                    )}
                </section>

                <section className="docs-limit-events" aria-labelledby="limit-events-title">
                    <header>
                        <div>
                            <span>EVENT FEED</span>
                            <strong id="limit-events-title">调度事件</strong>
                        </div>
                        <small>{events.length} records</small>
                    </header>
                    {events.length ? (
                        <ol>
                            {events.map(event => (
                                <li className={`is-${event.type}`} key={event.id}>
                                    <time>{startedAt ? `+${formatDuration(event.timestamp - startedAt)}` : '—'}</time>
                                    <div>
                                        <strong>{event.title}</strong>
                                        <span>{event.detail}</span>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    ) : (
                        <div className="docs-limit-empty">批次开始、首次执行和全部完成事件会显示在这里。</div>
                    )}
                </section>
            </div>
        </div>
    );
}

const usageCode = `import { Utils } from '@was_xhm/xhm-ui';

// 高阶函数：接收原始异步方法，返回调用方式一致的受控异步方法。
const limitedRequest = Utils.LimitAsyncGenerator(function requestUser(userId) {
    return fetch('/api/users/' + userId).then(response => response.json());
});

// 所有 LimitAsyncGenerator 包装函数共享这个全局并发上限。
Utils.setLimitAsyncCount(3);

const jobs = userIds.map(userId => limitedRequest(userId));

Utils.bindLimitAsyncFinishedAll(function () {
    console.log('全局队列和全部管道均已清空');
});

Promise.all(jobs).then(resultList => {
    console.log(resultList);
});`;

const monitorCode = `const laneMatrix = Utils.getLimitAsyncManagerState();

// laneMatrix[pipeId][taskIndex]
laneMatrix.forEach(function (taskLogs, pipeId) {
    taskLogs.forEach(function (log) {
        console.log({
            pipeId,
            args: log.data.args,
            response: log.data.response,
            startDatetime: log.startDatetime,
            endDatetime: log.endDatetime
        });
    });
});

// getLimitAsyncManagerState 返回可变引用，不会主动触发 React 更新。
// 可在监控界面中定时读取快照，并按业务批次标识过滤历史日志。`;

const PropsInfoList = [
    {
        propsName: 'Utils.LimitAsyncGenerator(fetchFunc)',
        desc: '主要公开能力。接收一个返回 Promise 的异步方法，返回调用方式一致、受统一并发管道调度的新异步方法。',
        instancetType: 'Function => Function',
        codeExamples: 'const limitedFetch = Utils.LimitAsyncGenerator(fetch)'
    },
    {
        propsName: 'limitedFetch(...args)',
        desc: '将一次调用注册到 FIFO 队列，并返回一个在原任务 resolve 后同步 resolve 的 Promise。',
        instancetType: '(...args) => Promise',
        codeExamples: 'limitedFetch(url, options)'
    },
    {
        propsName: 'Utils.setLimitAsyncCount(count)',
        desc: '设置全局 Manager 的最大并发管道数并立即触发调度。应传入正整数；Demo 将范围限制为 1–6。',
        instancetType: 'Number => void',
        codeExamples: 'Utils.setLimitAsyncCount(3)'
    },
    {
        propsName: 'Utils.getLimitAsyncManagerState()',
        desc: '返回按 pipeId 分组的任务日志矩阵，包含参数、响应和起止时间。返回值是内部可变引用，不是响应式状态。',
        instancetType: 'Array<Array<TaskLog>>',
        codeExamples: 'const lanes = Utils.getLimitAsyncManagerState()'
    },
    {
        propsName: 'Utils.bindLimitAsyncFinishedAll(callback)',
        desc: '绑定全局队列清空且全部管道释放后的回调。当前 API 没有对应解绑函数，建议在应用生命周期内只注册一次。',
        instancetType: 'Function => void',
        codeExamples: 'Utils.bindLimitAsyncFinishedAll(onFinished)'
    },
    {
        propsName: 'LimitAsyncManager.bindStartedFirst(callback)',
        desc: '源码内部的首任务启动事件。LimitAsyncManager 类与该绑定能力目前都没有从包入口导出。',
        instancetType: 'Internal API',
        codeExamples: '当前不可通过公开 Utils 调用'
    },
    {
        propsName: 'Promise reject / 同步 throw',
        desc: '当前实现只处理成功分支；拒绝或同步抛错会中断对应管道的递归调度，包装 Promise 也不会 reject。',
        instancetType: '当前限制',
        codeExamples: '接入前应在任务函数内部捕获并转为可控结果'
    }
];

export default class LimitAsyncDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.DemoTitle = 'LimitAsyncGenerator 异步并发高阶函数';
        this.PropsInfoList = PropsInfoList;
        this.SampleList = [{
            title: '高阶包装与并发管道实时模拟',
            component: <LimitAsyncVisualizer />,
            info: 'LimitAsyncGenerator 先把普通异步方法包装为受控异步方法；调用包装结果后，观察任务如何从 FIFO 队列进入固定数量的 pipe。',
            codeTxt: [
                { title: 'usage.js', code: usageCode },
                { title: 'monitor.js', code: monitorCode }
            ]
        }];
    }

    renderPageComments() {
        return (
            <div className="docs-demo-stack">
                <p>
                    <code>limitAsyncHoc.js</code> 中 Hoc 的命名表达的是高阶函数包装思想：
                    主要对外能力 <code>LimitAsyncGenerator</code> 接收一个异步方法，并返回一个
                    调用方式一致、可由统一 Manager 管控并发状态的新异步方法。
                </p>
                <p>
                    调用包装后的方法时，任务先进入共享 FIFO 队列；空闲 pipe 领取任务，同一 pipe
                    在当前任务完成后继续领取下一项。对外 API 位于 <code>Utils</code>，而 Manager
                    是背后的模块级单例，因此不同包装函数共享并发上限、执行管道和状态日志。
                </p>
                <div className="docs-demo-note">
                    使用边界：当前源码没有 reject 续管、日志清理、完成事件解绑，也没有导出
                    LimitAsyncManager 与 START_FIRST 绑定。下面的 Demo 忠实使用现有公开 API，
                    并只模拟会成功 resolve 的任务。
                </div>
            </div>
        );
    }
}
