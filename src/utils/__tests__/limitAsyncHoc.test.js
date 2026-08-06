function loadLimitAsyncApi() {
    let api;
    jest.isolateModules(() => {
        api = require('../limitAsyncHoc');
    });
    return api;
}

async function flushMicrotasks() {
    await Promise.resolve();
    await Promise.resolve();
}

describe('LimitAsyncGenerator', () => {
    it('limits concurrent calls while preserving every result', async () => {
        const { default: LimitAsyncGenerator, setLimitAsyncCount } = loadLimitAsyncApi();
        const completions = new Map();
        const started = [];
        let activeCount = 0;
        let peakCount = 0;

        setLimitAsyncCount(2);
        const managedTask = LimitAsyncGenerator(
            jest.fn(
                taskId =>
                    new Promise(resolve => {
                        started.push(taskId);
                        activeCount += 1;
                        peakCount = Math.max(peakCount, activeCount);
                        completions.set(taskId, value => {
                            activeCount -= 1;
                            resolve(value);
                        });
                    })
            )
        );

        const taskPromises = ['A', 'B', 'C', 'D'].map(taskId => managedTask(taskId));

        expect(started).toEqual(['A', 'B']);
        expect(peakCount).toBe(2);

        completions.get('A')('result-A');
        await taskPromises[0];
        await flushMicrotasks();
        expect(started).toEqual(['A', 'B', 'C']);

        completions.get('B')('result-B');
        await taskPromises[1];
        await flushMicrotasks();
        expect(started).toEqual(['A', 'B', 'C', 'D']);

        completions.get('C')('result-C');
        completions.get('D')('result-D');

        await expect(Promise.all(taskPromises)).resolves.toEqual([
            'result-A',
            'result-B',
            'result-C',
            'result-D'
        ]);
        expect(peakCount).toBe(2);
    });

    it('preserves this, arguments, and execution logs for the wrapped function', async () => {
        const { default: LimitAsyncGenerator, getLimitAsyncManagerState } = loadLimitAsyncApi();
        const owner = {
            base: 10,
            calculate: LimitAsyncGenerator(function (left, right) {
                return Promise.resolve(this.base + left + right);
            })
        };

        await expect(owner.calculate(2, 3)).resolves.toBe(15);

        const logs = getLimitAsyncManagerState().flat().filter(Boolean);
        expect(logs).toHaveLength(1);
        expect(Array.from(logs[0].data.args)).toEqual([2, 3]);
        expect(logs[0].data.response).toBe(15);
        expect(logs[0].startDatetime).toBeInstanceOf(Date);
        expect(logs[0].endDatetime).toBeInstanceOf(Date);
    });

    it('notifies observers once after the whole queue finishes', async () => {
        const { default: LimitAsyncGenerator, bindLimitAsyncFinishedAll } = loadLimitAsyncApi();
        const finished = jest.fn();
        const managedTask = LimitAsyncGenerator(value => Promise.resolve(value * 2));

        bindLimitAsyncFinishedAll(finished);
        await expect(Promise.all([managedTask(2), managedTask(3)])).resolves.toEqual([4, 6]);
        await flushMicrotasks();

        expect(finished).toHaveBeenCalledTimes(1);
    });

    it.todo('rejects the returned Promise and releases its pipe when a task rejects');
    it.todo('allows observers to unsubscribe from manager lifecycle events');
});
