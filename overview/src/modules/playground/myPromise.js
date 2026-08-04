// new Promise(function (resolve, reject) {
//     // DO ... ///
//     setTimeout(function () {
//         resolve();
//     }, 2000);
// }).then((response) => { 

import { ObserverService } from "xhm-ui";

//  }).then(response => {
//  
// });


class MyPromiseBak {
    constructor (excutor) {
        this.thenHandler = null;

        this.resolver = this.resolver.bind(this);
        excutor(this.resolver)
    }

    // 接受执行函数返回值， 触发回调方法。
    resolver (value) {
        this.value = value;
        if (value instanceof MyPromise) {
            value.then(response => {
                this.thenHandler && this.thenHandler(this.value);
            });
        } else {
            this.thenHandler && this.thenHandler(this.value);
        }
    }

    // 注册回调方法
    // 返回新的 Promise 对象
    then (resolveFunc) {
        let self = this;
        const nextPromise = new MyPromise(function (nextResolve) {
            // nextResolveFunc = nextResolve;
            // Then 方法里面的 resolver 需要我们自己触发， 
            self.thenHandler = (function () {
                const nextResponse = resolveFunc(self.value);
                if (nextResponse instanceof MyPromise) {
                    nextResponse.then(resp => nextResolve(resp))
                } else {
                    nextResolve(nextResponse);
                }
            }).bind(self);
        })

        return nextPromise;
    }
}

class ObserverService {
    constructor() {
        this.eventsPool = this.eventsPool || {};
    }

    bindEvent(event, callback) {
        this.eventsPool = this.eventsPool || {};
        this.eventsPool[event] = this.eventsPool[event] || [];
        this.eventsPool[event].push(callback);
    }

    unbindEvent(event, callback) {
        this.eventsPool = this.eventsPool || {};
        this.eventsPool[event] = this.eventsPool[event] || [];
        let targetIdx = this.eventsPool[event].indexOf(callback);

        targetIdx > -1 && this.eventsPool[event].splice(targetIdx, 1);
    }

    triggerEvent(event, body) {
        for (
            let i = 0;
            this.eventsPool && this.eventsPool[event] && i < this.eventsPool[event].length;
            i++
        ) {
            typeof this.eventsPool[event][i] === 'function' && this.eventsPool[event][i](body);
        }
    }
}

const globalPromiseObserver = new ObserverService();

class MyOBPromise {
    constructor (excutor, parentPromise) {
        this.resolver = this.resolver.bind(this);
        this.excutor = excutor;

        excutor(this.resolver);

        globalPromiseObserver.bindEvent('THEN_RESOLVED', ({promise, value}) => {
            if (promise === parentPromise) {
                this.resolver(value);
            }
        });
    }

    resolver (value) {
        this.value = value;
        const thenValue = this.thenHandler && this.thenHandler(value);
        if (thenValue instanceof MyOBPromise) {
                thenValue.then(res => globalPromiseObserver.triggerEvent('THEN_RESOLVED', { promise: this, value: res }))
            } else {
                globalPromiseObserver.triggerEvent('THEN_RESOLVED', { promise: this, value: thenValue });
            }

        // globalPromiseObserver.triggerEvent('THEN_RESOLVED', { promise: this, value: thenValue });
    }

    then (resolveFunc) {
        this.thenHandler = function (currentValue) {
            const thenFuncValue = resolveFunc(currentValue);
            return thenFuncValue;
            // if (thenFuncValue instanceof MyOBPromise) {
            //     thenFuncValue.then(res => globalPromiseObserver.triggerEvent('THEN_RESOLVED', { promise: this, value: res }))
            // } else {
            //     globalPromiseObserver.triggerEvent('THEN_RESOLVED', { promise: this, value: thenFuncValue });
            // }
        };

        return new MyOBPromise(function (nextResolver) {
        }, this);
    }
}

var p = new MyOBPromise(function (resolve) { setTimeout(function () { resolve('abc') }, 2000) }).then(function (r) { console.log(r); return new MyOBPromise(function (resolve) { setTimeout(function() {resolve('efg')}, 2000) }); }).then(function (r) { console.log(r); return r; }).then(console.log)