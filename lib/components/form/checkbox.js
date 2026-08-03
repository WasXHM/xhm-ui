"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.CheckboxGroup = void 0;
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
    this.props.__injectInstance__ && this.props.__injectInstance__(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    console.log('-- RECEIVENEWPROPS --');
    if (newProps) {
      if (newProps.selected !== this.state.selected || newProps.disabled !== this.state.disabled) this.state.selected = newProps.selected;
      // this.state.disabled = newProps.disabled;
      this.setState({
        selected: this.state.selected,
        disabled: this.state.disabled
      });
    }
  }

  // shouldComponentUpdate(nextProps, nextState) {
  //     // if ((!!nextState.selected) == (!!this.state.selected)) {
  //     //     return false;
  //     // }
  // }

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
  __injectTriggerSelect__(selected) {
    if (!!selected !== !!this.state.selected) {
      this.state.selected = selected;
      this.setState({
        selected: this.state.selected
      });
    }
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
class CheckboxGroup extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.value = this.props.value || null;
    this.state.disabled = this.props.disabled;
    this.children = this.props.children || [];
    this.manageChildCheckboxProps();
    this.updateCheckboxes();
    this.manageCheckData();
  }
  manageChildCheckboxProps() {
    let children = this.children;
    this.childrenInstanceMap = new _anyMap.default();
    children = (0, _utils.extendNestedChildren)(children, childEle => childEle.type == Checkbox, childEle => {
      let eleProps = Object.assign({}, childEle.props || {});
      let eleOnSelectChange = eleProps.onChange;
      eleProps.onChange = (selected, value) => {
        eleOnSelectChange && typeof eleOnSelectChange == 'function' && eleOnSelectChange(selected, value);
        // this.checkDataMap[value] && (this.checkDataMap[value].selected = !!selected);
        this.checkDataMap.get(value) && (this.checkDataMap.get(value).selected = !!selected);
        this.updateCheckData();
      };
      eleProps.__injectInstance__ = instance => this.childrenInstanceMap.set(eleProps.value, instance);

      // eleProps.key = eleProps.key || Math.random();

      let wrapperedChildEle = /*#__PURE__*/_react.default.cloneElement(childEle, eleProps);
      return wrapperedChildEle;
    });
    this.children = children;
    return this.children;
  }
  manageCheckData() {
    let children = this.children;
    let checkDataList = [];
    (0, _utils.extendNestedChildren)(children, childEle => childEle.type == Checkbox, (childEle, idx) => {
      let eleProps = childEle.props || {};
      checkDataList.push({
        value: eleProps.value,
        selected: !!eleProps.selected
      });
    });
    let checkDataMap = new _anyMap.default();
    checkDataList.map(data => checkDataMap.set(data.value, data));
    this.checkDataList = checkDataList;
    this.checkDataMap = checkDataMap;
  }
  updateCheckData() {
    this.state.value = this.checkDataList.filter(data => data.selected).map(data => data.value);

    // this.setState({ value: this.state.value }, () => {
    this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.state.value);
    this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ == 'function' && this.props.__parentInjectChange__(this.state.value);
    // });
  }
  updateCheckboxes() {
    let children = this.children || [];
    let value = this.state.value || [];
    console.log('updateStart');
    children = (0, _utils.extendNestedChildren)(children, childEle => childEle.type == Checkbox, (childEle, idx) => {
      if (childEle.type == Checkbox) {
        let eleProps = Object.assign({}, childEle.props || {});
        eleProps.selected = this.state.value ? this.state.value.indexOf(eleProps.value) > -1 : eleProps.selected;
        // eleProps.key = eleProps.key || idx;

        function checkNestedChildPropsUpdated(newProps, oldProps) {
          if (!oldProps || !newProps) {
            return true;
          }
          return !!newProps.selected !== !!oldProps.selected || newProps.onChange !== oldProps.onChange;
        }
        let propsUpdated = checkNestedChildPropsUpdated(eleProps, childEle.props);
        if (propsUpdated) {
          console.log(eleProps.selected);
        }
        let wrapperedChildEle = propsUpdated ? /*#__PURE__*/_react.default.cloneElement(childEle, eleProps) : childEle;

        // this.children[idx] = wrapperedChildEle;
        return wrapperedChildEle;
      }
      // return childEle;
    });
    // console.log('updateEnd');

    // children = children.map();

    this.children = children;
    return children;
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    let propsChanged = false;
    if (newProps && newProps.value && !(0, _utils.arrayContentEqual)(newProps.value, this.state.value)) {
      propsChanged = true;
    }
    this.state.value = newProps.value;

    // 提供 allSelected 属性会带来一些同步问题， 比较难处理
    // if (newProps && newProps.allSelected !== undefined && newProps.allSelected !== null && newProps.allSelected !== !!this.state.allSelected) {
    //     this.state.value = newProps.allSelected ? this.checkDataList.map(data => data.value) : [];
    //     this.state.allSelected = newProps.allSelected;
    //
    //     propsChanged = true;
    // }

    if (propsChanged) {
      this.checkDataList.map(data => {
        data.selected = this.state.value.indexOf(data.value) > -1;
        let instance = this.childrenInstanceMap.get(data.value);
        if (instance && typeof instance.__injectTriggerSelect__ == 'function') {
          instance.__injectTriggerSelect__(data.selected);
        }
      });
    }
  }

  // shouldComponentUpdate () {
  //     return false;
  // }

  render() {
    this.updateCheckboxes();

    // debugger;
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-checkbox-group"
    }, this.children);
  }
}
exports.CheckboxGroup = CheckboxGroup;
var _default = exports.default = Checkbox;
//# sourceMappingURL=checkbox.js.map