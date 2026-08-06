import ObserverService from './../core/observerService';

// let fetch = function (url, body) {
//     console.log('START - ', url, body);
//     return new Promise(function (resolve, reject) {
//         setTimeout(function () {
//             console.log('END - ', url, body);
//             return resolve({ url, body }); 
//         }, (2000 + Math.random() * 1000));
//     });
// };

class LimitAsyncManager extends ObserverService {
    constructor (countLimit) {
        super();
        this.AsyncFetchFuncArr = [];
        
        this.AsyncFetchCountLimit = countLimit || 10;
        this.SyncFetchPipeArr = [];

        this.stateLogList = [];

        this.started = false;
    }

    registerMakeFetch (fetchFunc) {
        this.AsyncFetchFuncArr.push(fetchFunc);

        this.triggerFetch();
    }

    triggerFetch () {
        this.SyncFetchPipeArr.length = this.AsyncFetchCountLimit;
        for (let i = 0; i < this.AsyncFetchCountLimit; i++) {
            this.SyncFetchPipeArr[i] = this.SyncFetchPipeArr[i] || null;
        }

        let mkAsyncPromiseFunc = (function (pipeId) {
            if (this.AsyncFetchFuncArr.length > 0 && pipeId < this.AsyncFetchCountLimit) {
                if (!this.started) {
                    this.triggerEvent('START_FIRST');
                }
                this.started = true;

                let mkPromiseFunc = this.AsyncFetchFuncArr.shift();
    
                // console.log('INSERT INTO PIPEID: ', pipeId);
    
                let syncPromiseInstance = Promise.resolve(mkPromiseFunc(pipeId)).then(response => {
                    return mkAsyncPromiseFunc(pipeId);
                });
    
                return syncPromiseInstance;
            } else {
                // console.log('STOP PIPE ID: ', pipeId);
                this.SyncFetchPipeArr[pipeId] = null;

                if (this.SyncFetchPipeArr.every(pipe => pipe === null)) {
                    // console.log('  ');
                    // console.log('--- END ALL ---');
                    // console.log('  ');
                    this.started = false;
                    this.triggerEvent('FINSIHED_ALL');
                }

                return null;
            }
        }).bind(this);

        while(this.AsyncFetchFuncArr.length > 0 && this.SyncFetchPipeArr.some(item => item === null)) {
            let nullIdx = this.SyncFetchPipeArr.indexOf(null);

            if (nullIdx < this.AsyncFetchCountLimit) { // 防止运行时， 减少 并发数量
                this.SyncFetchPipeArr[nullIdx] = mkAsyncPromiseFunc(nullIdx);
            }
        }
    }

    getState () {
        return this.stateLogList;
    }

    setStartLog (pipeId, logData) {
        let fetchLog = {
            startDatetime: new Date(),
            data: logData
        };
        this.stateLogList[pipeId] = this.stateLogList[pipeId] || [];
        this.stateLogList[pipeId].push(fetchLog);
        // return this.stateLogList[pipeId].indexOf(fetchLog);
        return fetchLog;
    }

    setEndLog (pipeId, logData, startLog) {
        this.stateLogList[pipeId] = this.stateLogList[pipeId] || [];
        let idx = this.stateLogList[pipeId].indexOf(startLog);

        startLog.endDatetime = new Date();
        startLog.data = Object.assign({}, startLog.data, logData);

        this.stateLogList[pipeId][idx] = startLog;
    }

    setAsyncCountLimit (countLimit) {
        this.AsyncFetchCountLimit = countLimit;
        this.triggerFetch();
    }

    bindStartedFirst (callback) {
        this.bindEvent('START_FIRST', callback);
    }

    bindFinishedAll (callback) {
        this.bindEvent('FINSIHED_ALL', callback);
    }
}

let limitAsyncManagerInstance = new LimitAsyncManager();

const LimitAsyncGenerator = function (fetchFunc) {
    return function () {
        let args = arguments;
        let self = this;

        let promiseResolveFunc = null;
        let returnPromise = new Promise(function (resolve, reject) {
            promiseResolveFunc = resolve;
        });

        let warpperedFetchFunc = function (pipeId) {
            let startLog = limitAsyncManagerInstance.setStartLog(pipeId, { args: args });

            return fetchFunc.apply(self, args).then(response => {
                limitAsyncManagerInstance.setEndLog(pipeId, { response }, startLog);
                promiseResolveFunc && promiseResolveFunc(response);
                return response;
            });
        };

        limitAsyncManagerInstance.registerMakeFetch(warpperedFetchFunc);

        return returnPromise;
    };
};

export function getLimitAsyncManagerState () {
    return limitAsyncManagerInstance.getState();
}

export function setLimitAsyncCount (count) {
    return limitAsyncManagerInstance.setAsyncCountLimit(count);
}

export function bindLimitAsyncFinishedAll (callback) {
    return limitAsyncManagerInstance.bindFinishedAll(callback); 
}

export default LimitAsyncGenerator;