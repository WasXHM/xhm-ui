"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireDefault(require("react"));
var _checkbox = _interopRequireDefault(require("./checkbox"));
var _anyMap = _interopRequireDefault(require("./../../core/anyMap"));
var _observerService = _interopRequireDefault(require("./../../core/observerService"));
var _observerComponent = _interopRequireDefault(require("./../../core/observerComponent"));
const OPTION_SELECTED_CHANGED = 'OPTION_SELECTED_CHANGED';
const OPTION_ALL_SELECTED_CHANGED = 'OPTION_ALL_SELECTED_CHANGED';
class CheckboxCollectionService extends _observerService.default {
  constructor(options) {
    super();
    this.options = options || [];
    this.optionMap = new _anyMap.default();
    this.options.map(option => this.optionMap.set(option.value, option));
  }
  selectOption(value, selected) {
    let option = this.optionMap.get(value);
    option.selected = selected;
    this.triggerEvent(OPTION_SELECTED_CHANGED, option);
  }
  selectAllOption(selected) {
    this.options.map(option => option.selected = selected);
    this.triggerEvent(OPTION_ALL_SELECTED_CHANGED, selected);
  }
  getStatus() {
    let allSelected = true,
      indeterminate = false;
    this.options.map(option => {
      allSelected = allSelected && option.selected;
      indeterminate = indeterminate || option.selected;
    });
    let allNotSeleted = !allSelected && !indeterminate; // 非全选 也 非半选 才代表 全未选中

    return {
      all: allSelected,
      indeterminate: indeterminate,
      allNot: allNotSeleted
    };
  }
}
const CheckboxCollectionGenerator = function (options) {
  let observer = new CheckboxCollectionService(options);
  class AllCheckbox extends _observerComponent.default {
    constructor(props) {
      super(props);
      this.service = observer;
      this.state = {
        selected: this.props.selected
      };
      this.selectOption = this.selectOption.bind(this);
    }
    selectOption(selected) {
      this.state.selected = selected;
      this.service.selectAllOption(selected);
    }
    render() {
      return /*#__PURE__*/_react.default.createElement(_checkbox.default, (0, _extends2.default)({}, this.props, {
        selected: this.state.selected,
        onChange: this.selectOption
      }));
    }
    componentDidMount() {
      this.bindEvent(OPTION_SELECTED_CHANGED, () => {
        let status = this.service.getStatus();
        if (this.state.selected !== status.all) {
          this.state.selected = status.all;
          this.setState({
            selected: this.state.selected
          });
        }
      });
    }
  }
  class Checkbox extends _observerComponent.default {
    constructor(props) {
      super(props);
      this.service = observer;
      this.state = {
        selected: this.props.selected
      };
      this.selectOption = this.selectOption.bind(this);
    }
    selectOption(selected) {
      this.state.selected = selected;
      this.service.selectOption(this.props.value, selected);
    }
    render() {
      return /*#__PURE__*/_react.default.createElement(_checkbox.default, (0, _extends2.default)({}, this.props, {
        selected: this.state.selected,
        onChange: this.selectOption
      }));
    }
    componentDidMount() {
      // this.bindEvent(OPTION_SELECTED_CHANGED, console.log);
      this.bindEvent(OPTION_ALL_SELECTED_CHANGED, allSelected => {
        this.state.selected = allSelected;
        this.setState({
          selected: this.state.selected
        });
      });
    }
  }
  return {
    AllCheckbox,
    Checkbox
  };
};
var _default = exports.default = CheckboxCollectionGenerator;
//# sourceMappingURL=CheckboxCollectionGenerator.js.map