"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _radiobox = _interopRequireWildcard(require("./radiobox/radiobox"));
var _checkbox = _interopRequireDefault(require("./checkbox/checkbox"));
var _checkboxGroup = _interopRequireDefault(require("./checkbox/checkbox-group"));
var _select = _interopRequireDefault(require("./../select"));
var _superSelect = _interopRequireDefault(require("./../select/super-select"));
var _datePicker = _interopRequireDefault(require("./../date-picker"));
var _datetimePicker = _interopRequireDefault(require("./../datetime-picker"));
var _dateRangePicker = _interopRequireDefault(require("./../date-range-picker"));
var _timePicker = _interopRequireDefault(require("./../time-picker"));
var _input = _interopRequireDefault(require("./input"));
var _searchInput = _interopRequireDefault(require("./input/searchInput"));
var _button = _interopRequireDefault(require("./../button"));
var _utils = require("./../../utils");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
// import { RadioboxGroup } from './radiobox';

// import Checkbox, { CheckboxGroup } from './checkbox';

/**
    PROPS:
    onChange: formData => {  } // FormData 变化回调
*/
class Form extends _react.Component {
  constructor(props) {
    super(props);
    this.children = this.props.children;

    // this.manageFormElementsData();
  }
  UNSAFE_componentWillReceiveProps(newProps, newStatus) {
    _react.Component.prototype.UNSAFE_componentWillReceiveProps.call(this, newProps, newStatus);
  }
  manageFormElements() {
    let children = this.children;
    return children;
  }
  manageFormElementsData() {
    let children = this.props.children;
    let formData = this.formData || {};

    // children = updateExtendNestedChildren(children, (childEle) => (
    children = (0, _utils.cloneExtendNestedChildren)(children, childEle => childEle.type == _radiobox.RadioboxGroup || childEle.type == _radiobox.default || childEle.type == _checkboxGroup.default || childEle.type == _checkbox.default || childEle.type == _input.default || childEle.type == 'input' || childEle.type == _searchInput.default || childEle.type == _select.default || childEle.type == _superSelect.default || childEle.type == _datePicker.default || childEle.type == _datetimePicker.default || childEle.type == _dateRangePicker.default || childEle.type == _timePicker.default || childEle.type == _button.default || childEle.props && childEle.props.name, childEle => {
      let childProps = childEle.props || {};
      let name = childProps.name;
      if (name) {
        if (childEle.type == _radiobox.RadioboxGroup || childEle.type == _checkboxGroup.default || childEle.type == _input.default || childEle.type == _select.default || childEle.type == _superSelect.default || childEle.type == _datePicker.default || childEle.type == _datetimePicker.default || childEle.type == _dateRangePicker.default || childEle.type == _timePicker.default || childEle.type == _searchInput.default) {
          name = name || this.generateFormName(childEle);
          formData[name] = formData[name] || {};
          formData[name].value = childProps.value;
          // {
          //     value: childProps.value
          // };
          return Object.assign({}, childProps, {
            name: name,
            __parentInjectChange__: (newValue, invalidInfo) => this.triggerFormEleChanged(name, newValue, invalidInfo)
          });
        }
        if (childEle.type == _checkbox.default) {
          name = name || childProps.value || this.generateFormName(childEle);
          formData[name] = formData[name] || {};
          formData[name].value = childProps.selected;

          // TODO
          return Object.assign({}, childProps, {
            name: name,
            __parentInjectChange__: (newValue, invalidInfo) => this.triggerFormEleChanged(name, newValue)
          });
        }
        if (childEle.type == _radiobox.default) {
          name = name || childProps.value || this.generateFormName(childEle);
          formData[name] = formData[name] || {};
          formData[name].value = childProps.selected;

          // TODO
          return Object.assign({}, childProps, {
            name: name,
            __parentInjectChange__: (newValue, invalidInfo) => this.triggerFormEleChanged(name, newValue)
          });
        }
        name = name || this.generateFormName(childEle);
        if (childEle.type == 'input' && childProps.type == 'text') {
          formData[name] = formData[name] || {};
          formData[name].value = childProps.value || childProps.defaultValue;
          let orgOnChange = childProps.onChange;
          let __parentInjectChange__ = newValue => this.triggerFormEleChanged(name, newValue);
          let onChange = function (e) {
            childProps.onChange && typeof childProps.onChange == 'function' && childProps.onChange(e);
            __parentInjectChange__(e.target.value);
          };
          return Object.assign({}, childProps, {
            name: name,
            onChange: onChange
          });
        }
        if (childEle.type === _button.default) {
          // debugger
          if (childProps.onSubmit && typeof childProps.onSubmit === 'function') {
            let formSelf = this;
            let origOnClick = childProps.onClick;
            let onClick = function () {
              origOnClick && typeof origOnClick === 'function' && origOnClick.apply(this, arguments);
              childProps.onSubmit.call(this, formSelf.formatFormData());
            };
            return Object.assign({}, childProps, {
              onClick: onClick
            });
          }
        }
        if (childProps.name) {
          formData[name] = {
            value: childProps.value
          };
          return Object.assign({}, childProps, {
            name: name,
            __parentInjectChange__: (newValue, invalidInfo) => this.triggerFormEleChanged(name, newValue)
          });
        }
      }
      // if (childEle.type == Select) {
      //     formData[name] = {
      //         value: childProps.value,
      //         required: !!childProps.required,
      //     };
      //     return Object.assign({}, childProps, { name: name, __parentInjectChange__: (newValue) => this.triggerFormEleChanged(name, newValue) })
      // }
    });
    this.children = children;
    this.formData = formData;
  }
  triggerFormEleChanged(name, value, invalidInfo) {
    this.formData[name] = this.formData[name] || {};
    this.formData[name].value = value;
    this.formData[name].invalidInfo = invalidInfo;
    this.props.onChange && typeof this.props.onChange == 'function' && this.props.onChange(this.formatFormData(), this.formatInvalidInfo());
  }
  formatFormData() {
    let data = {};
    Object.keys(this.formData).map(name => data[name] = this.formData[name].value);
    return data;
  }
  formatInvalidInfo() {
    // console.log(this.formData);
    let data = null;
    Object.keys(this.formData).map(name => {
      let invalidInfo = this.formData[name].invalidInfo;
      if (invalidInfo && invalidInfo.invalid) {
        data = data || {};
        data[name] = invalidInfo;
      }
    });
    return data;
  }
  generateFormName(childEle) {
    let randomId = (Math.random() * 100).toFixed() + '_' + Date.now();
    let prefix = 'formField';
    if (childEle.type == _radiobox.RadioboxGroup) {
      prefix = 'radioField';
    } else if (childEle.type == _checkboxGroup.default) {
      prefix = 'checkboxField';
    }
    return prefix + randomId;
  }
  render() {
    this.manageFormElementsData();
    return /*#__PURE__*/_react.default.createElement("div", {
      className: this.props.className || '',
      style: this.props.style
    }, this.children);
  }
}
exports.default = Form;
//# sourceMappingURL=index.js.map