"use strict";

exports.__esModule = true;
exports.default = void 0;
const DBKey = 'DataStorage';
class Storage {
  constructor() {
    this.StorageData = this.initStorage();
  }
  initStorage() {
    const strContent = localStorage.getItem(DBKey);
    return strContent && JSON.parse(strContent);
  }
  saveStorage() {
    return this.StorageData && localStorage.setItem(DBKey, JSON.stringify(this.StorageData));
  }
  setItem(key, value) {
    this.StorageData = this.StorageData || {};
    this.StorageData[key] = value;
    this.saveStorage();
  }
  getItem(key) {
    const valueStr = this.StorageData && this.StorageData[key];
    return valueStr;
  }
}
var _default = exports.default = new Storage();
//# sourceMappingURL=localStorageDB.js.map