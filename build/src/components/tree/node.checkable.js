"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _checkbox = _interopRequireDefault(require("./../form/checkbox/checkbox"));
var _node = _interopRequireDefault(require("./node"));
class CheckableNode extends _node.default {
  constructor(props) {
    super(props);
  }
  init() {
    _node.default.prototype.init.call(this);
    this.state = this.state || {};
    this.state.checked = this.props.checked;
  }
  dataDiff(prevData, nextData) {
    return _node.default.prototype.dataDiff.call(this, prevData, nextData) || prevData.checked !== nextData.checked || prevData.halfChecked !== nextData.halfChecked;
  }
  bindEvents() {
    _node.default.prototype.bindEvents.call(this);
    this.checkedChanged = () => this.updateState();
    this.bindEvent('nodeCheckedChanged', this.checkedChanged);
  }
  clickNode() {
    if (!this.state.data.disabled) {
      this.service.selectNode(this.id);
    }
    if (this.state.data.checkAble !== false && !this.state.data.disabled) {
      this.service.checkNode(this.id);
    }
  }
  renderNodeWrapperClassMap() {
    return Object.assign({}, _node.default.prototype.renderNodeWrapperClassMap.call(this), {
      checked: this.state.data && this.state.data.checked
    });
  }
  renderItemPrefix() {
    return this.state.data.checkAble !== false ? /*#__PURE__*/_react.default.createElement(_checkbox.default, {
      disabled: this.state.data.checkAble === false || this.state.data.disabled,
      selected: this.state.data.checked,
      indeterminate: this.state.data.halfChecked
    }) : null;
  }
}
var _default = exports.default = CheckableNode;
//# sourceMappingURL=node.checkable.js.map