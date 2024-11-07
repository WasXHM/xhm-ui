"use strict";

exports.__esModule = true;
exports.default = void 0;
var _react = require("react");
// 观察者模式组件实例
// 提供事件绑定方法 以及 组件销毁时 事件自动解绑

class ObserverComponent extends _react.Component {
  constructor(props) {
    super(props);
    this.observerEventsMap = {};
  }
  bindEvent(eventName, callback) {
    this.observerEventsMap[eventName] = callback;
    this.service && this.service.bindEvent && this.service.bindEvent(eventName, callback);
  }
  componentWillUnmount() {
    Object.keys(this.observerEventsMap).map(eventName => this.service && this.service.unbindEvent && this.service.unbindEvent(eventName, this.observerEventsMap[eventName]));
  }
}
exports.default = ObserverComponent;
//# sourceMappingURL=observerComponent.js.map