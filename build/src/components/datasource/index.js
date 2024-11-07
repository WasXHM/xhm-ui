"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _observerService = _interopRequireDefault(require("./../../core/observerService"));
var _utils = require("./../../utils");
// const DATASOURCE_REFRESH = 'DATASOURCE_REFRESH';
// const DATASOURCE_ITEM_UPDATE = 'DATASOURCE_ITEM_UPDATE';
// const DATASOURCE_ITEM_ADD = 'DATASOURCE_ITEM_ADD';
// const DATASOURCE_ITEM_DELETE = 'DATASOURCE_ITEM_DELETE';

class DataSource extends _observerService.default {
  constructor(dataList, idKey) {
    super();
    this.dataList = dataList;
    this.idKey = idKey || 'id';
  }
  initData() {
    this.dataList = this.dataList || [];
    this.dataMap = (0, _utils.ArrToMap)(this.dataList, this.idKey);
  }
}
exports.default = DataSource;
//# sourceMappingURL=index.js.map