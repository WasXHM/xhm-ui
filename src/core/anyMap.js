import { removeFromArray } from './../utils';

export default class AnyMap {
    constructor() {
        this.keyArr = [];
        this.valueArr = [];

        this.commnMap = {};
        // this.weakMap = new WeakMap();
    }

    get(key) {
        if (key && (typeof key === 'object' || typeof key === 'number')) {
            return this.getObjKeyValue(key);
        }

        return this.commnMap[key];
    }

    set(key, value) {
        if (key && (typeof key === 'object' || typeof key === 'number')) {
            return this.setObjKeyValue(key, value);
        }
        this.commnMap[key] = value;
        return this.commnMap[key];
    }

    remove (key) {
        if (key && (typeof key === 'object' || typeof key === 'number')) {
            // this.keyArr.
            let value = this.get(key);
            removeFromArray(this.keyArr, key);
            removeFromArray(this.valueArr, value);
        } else {
            delete this.commnMap[key];
        }
    }

    clear () {
        let keys = this.getKeys();
        for (let i = 0; i < keys.length; i++) {
            this.remove(keys[i]);
        }
    }

    getObjKeyValue(key) {
        // return this.weakMap.get(key);

        let idx = this.keyArr.indexOf(key);
        if (idx > -1) {
            return this.valueArr[idx];
        }
        return null;
    }

    setObjKeyValue(key, value) {
        // return this.weakMap.set(key, value);

        let idx = this.keyArr.indexOf(key);
        if (idx === -1) {
            this.keyArr.push(key);
            idx = this.keyArr.length - 1;
        }
        this.valueArr[idx] = value;
        return this.valueArr[idx];
    }

    getKeys() {
        return Object.keys(this.commnMap).concat(this.keyArr);
    }

    getValues() {
        return Object.keys(this.commnMap)
            .map(key => this.commnMap[key])
            .concat(this.valueArr);
    }
}
