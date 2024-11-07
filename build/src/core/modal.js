"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _anyMap = _interopRequireDefault(require("./anyMap"));
var _utils = require("./../utils");
class ModalService {
  constructor() {
    this.currentZIndex = (0, _utils.getDocumentNodeTopZIndex)() || 10;
    this.modalZindexMap = new _anyMap.default();
    window['modelService'] = this;
  }

  // id 可为任何类型的数据， 数字/字符串/对象(组件实例)/等
  makeZIndex(modalId) {
    // console.log('modalId', modalId)
    if (modalId) {
      let existZIndex = this.modalZindexMap.get(modalId);
      if (existZIndex) {
        return existZIndex;
      }
      let domTopZIndex = (0, _utils.getDocumentNodeTopZIndex)();
      // this.currentZIndex = Math.max(domTopZIndex, this.currentZIndex);

      this.currentZIndex = domTopZIndex || this.currentZIndex;
      existZIndex = this.currentZIndex += 1;
      this.modalZindexMap.set(modalId, existZIndex);
      return existZIndex;
    }
    return this.currentZIndex += 1;
  }
  clearIndex(modalId) {
    if (modalId) {
      this.modalZindexMap.set(modalId, null);
    }
  }
}
var _default = exports.default = new ModalService();
//# sourceMappingURL=modal.js.map