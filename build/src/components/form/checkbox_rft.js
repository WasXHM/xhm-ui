"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.CheckboxGroup_DT = exports.CheckboxGroup = void 0;
var _react = _interopRequireWildcard(require("react"));
var _anyMap = _interopRequireDefault(require("./../../core/anyMap"));
var _utils = require("./../../utils");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
class Checkbox extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.selected = !!props.selected;
    this.state.disabled = !!props.disabled;
    this.state.indeterminate = !!props.indeterminate;
    this.onToggleValue = this.onToggleValue.bind(this);
    console.log('-- CONSTRUCTOR NEW CHECKBOX --');

    // 注册Checkbox实例， 用以极限效率下直接调用实例方法， 进行更新操作等...
    this.props.__injectInstance__ && this.props.__injectInstance__(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    console.log('-- RECEIVENEWPROPS --');
    if (newProps) {
      if (newProps.selected !== this.state.selected || newProps.disabled !== this.state.disabled) {
        this.state.selected = newProps.selected;
        this.state.disabled = newProps.disabled;
        this.setState({
          selected: this.state.selected,
          disabled: this.state.disabled
        });
      }
    }
  }

  // 组件被动触发Toggle动作
  __injectTriggerToggle__(selected) {
    if (!!selected !== !!this.state.selected) {
      this.state.selected = selected;
      this.state.indeterminate = false;
      this.setState({
        selected: this.state.selected,
        indeterminate: this.state.indeterminate
      });
    }
  }

  // 组件主动触发Toggle动作
  onToggleValue() {
    if (!this.state.disabled) {
      this.state.selected = !this.state.selected;
      this.state.indeterminate = false;
      this.setState({
        selected: this.state.selected,
        indeterminate: this.state.indeterminate
      }, () => this.triggerOnSelect());
    }
  }
  triggerOnSelect() {
    this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.state.selected, this.props.value, this.state);
  }
  render() {
    let iconClass = '';
    let {
      selected,
      indeterminate,
      disabled
    } = this.state;
    if (selected) {
      // 选中 - 可选
      iconClass = 'cuicon-selected';
    } else if (!selected) {
      // 未选中 - 可选
      iconClass = 'cuicon-unselected';
    }
    if (indeterminate) {
      iconClass = 'cuicon-selectedsome';
    }
    disabled && (iconClass = iconClass + ' disabled');
    return /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        'xhm-checkbox': true,
        selected: selected,
        disabled: disabled
      }),
      onClick: this.onToggleValue
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: 'iconfont check-icon ' + iconClass
    }), /*#__PURE__*/_react.default.createElement("span", {
      className: "xhm-check-label-content"
    }, this.props.children));
  }
}

// 属性数据驱动
class CheckboxGroup_DT extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.options = this.props.options || [];
    this.state.value = this.props.value || [];
    this.state.disabled = this.props.disabled;

    // this.generateOptions();

    this.checkDataStructure();
    this.manageOptionStatus();
  }
  checkDataStructure() {
    let options = this.state.options;
    let optionItem = options[0];
    let defaultGetters = (0, _utils.dataStructorGettterParse)(optionItem);
    this.valueGetter = this.props.valueGetter || defaultGetters.valueGetter;
    this.labelGetter = this.props.labelGetter || defaultGetters.labelGetter;
    this.disabledGetter = this.props.disabledGetter || defaultGetters.disabledGetter || function () {
      return false;
    };
  }
  manageOptionStatus() {
    let selectedValues = this.state.value || [];
    this.optionStatusList = this.state.options.map(option => {
      let value = this.valueGetter(option);
      let label = this.labelGetter(option);
      let LabelCp = option.Label;
      let WrapperCp = option.Wrapper;
      let disabled = this.disabledGetter(option);
      let selected = selectedValues.indexOf(value) > -1;
      let onChange = selected => this.toggleOptionSelected(value, selected);
      return {
        value,
        label,
        LabelCp,
        WrapperCp,
        disabled,
        selected,
        onChange
      };
    });
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      let newValue = newProps.value;
      if (!(0, _utils.arrayContentEqual)(this.state.value, newValue)) {
        console.log('---- UPDATE VALUE ----');
        this.state.value = newValue;
        let selectedValues = this.state.value || [];
        this.optionStatusList.map(option => option.selected = selectedValues.indexOf(option.value) > -1);
      }
    }
  }
  toggleOptionSelected(value, selected) {
    let selectedOptionStatus = this.optionStatusList.find(option => option.value == value);
    selectedOptionStatus.selected = selected;
    let selectedValues = this.optionStatusList.filter(option => option.selected).map(option => option.value);
    this.state.value = selectedValues;
    this.triggerOnChange();
  }
  triggerOnChange() {
    this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.state.value);
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-checkbox-group"
    }, this.optionStatusList.map((option, idx) => {
      let LabelCp = option.LabelCp,
        WrapperCp = option.WrapperCp;
      let component = /*#__PURE__*/_react.default.createElement(Checkbox, {
        key: option.value,
        selected: option.selected,
        value: option.value,
        disabled: option.disabled,
        onChange: option.onChange
      }, LabelCp ? /*#__PURE__*/_react.default.createElement(LabelCp, null) : option.label);
      return WrapperCp ? /*#__PURE__*/_react.default.createElement(WrapperCp, {
        key: option.value,
        component: component
      }) : component;
    }));
  }
}
exports.CheckboxGroup_DT = CheckboxGroup_DT;
class CheckboxGroup extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.value = this.props.value || [];
    this.state.disabled = this.props.disabled;
    this.checkDataList = []; // 管理内部所有 Checkbox 状态
    this.checkDataMap = new _anyMap.default(); // 管理内部所有 Checkbox 状态

    // this.dataMode = this.props.options !== null && this.props.options !== undefined;

    this.manageDataCollection();
  }

  // 提取 Group 内的 Checkbox 状态， 整理成 collection 处理。
  manageDataCollection() {
    this.checkDataList = [];
    this.checkDataMap = new _anyMap.default();
    (0, _utils.getMatchedChildren)(this.props.children, childEle => childEle.type == Checkbox, (childEle, idx) => {
      let eleProps = childEle.props || {};
      let checkData = {
        value: eleProps.value,
        selected: !!eleProps.selected
      };
      this.checkDataList.push(checkData);
      this.checkDataMap.set(checkData.value, checkData);
    });
  }
}
exports.CheckboxGroup = CheckboxGroup;
var _default = exports.default = Checkbox;
//# sourceMappingURL=checkbox_rft.js.map