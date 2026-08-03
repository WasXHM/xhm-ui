"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.propTypes = exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _moment = _interopRequireDefault(require("moment"));
var _utils = require("./../../utils");
var _calendar = _interopRequireDefault(require("./../calendar"));
var _index_v = _interopRequireDefault(require("./../dropdown/index_v2"));
var _tooltip = _interopRequireDefault(require("./../tooltip"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const propTypes = exports.propTypes = {
  value: _propTypes.default.string,
  placeholder: _propTypes.default.string,
  focus: _propTypes.default.bool,
  disabled: _propTypes.default.bool,
  calendarVisible: _propTypes.default.bool,
  onChange: _propTypes.default.func,
  style: _propTypes.default.object,
  name: _propTypes.default.string,
  require: _propTypes.default.bool,
  __parentInjectChange__: _propTypes.default.func
};

/**
    <DatePicker value={someDefaultValue}></DatePicker>
    // *******************
    // Props:
    // value: '2020-03-11',
    // onChange: function (selectedDate) {} // 选中变化事件
    // name: Form表单标识字段name
    // *******************
*/
class DatePicker extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.style = props.style;
    this.state.value = props.value || '';
    this.state.valueVailded = true;
    this.state.focus = !!props.focus;
    this.state.calendarVisible = !!props.calendarVisible;
    this.state.placeholder = this.props.placeholder || (0, _utils.translate)('SELECT_DATE');
    this.state.disabled = !!this.props.disabled;
    this.valueChange = this.valueChange.bind(this);
    this.inputFocus = this.inputFocus.bind(this);
    this.inputBlur = this.inputBlur.bind(this);
    this.inputClick = this.inputClick.bind(this);
    this.hideCalendar = this.hideCalendar.bind(this);
    this.selectDate = this.selectDate.bind(this);
    this.hasChanged = false;
  }
  valueChange(e) {
    let newValue = e.target.value;
    this.hasChanged = true;
    this.updateValue(newValue);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      if (
      // (newProps.value || this.state.value) &&
      newProps.value !== this.state.value) {
        // this.updateValue()
        let newValue = newProps.value;
        this.setState({
          value: newValue,
          valueVailded: this.valueStrValided(newValue)
        });
      }
      if (newProps.calendarVisible !== undefined && newProps.calendarVisible !== null && newProps.calendarVisible !== this.state.calendarVisible) {
        this.setState({
          calendarVisible: newProps.calendarVisible
        });
      }
      if ((0, _utils.notNU)(newProps.disabled) && typeof newProps.disabled === 'boolean' && newProps.disabled !== this.state.disabled) {
        this.setState({
          disabled: !!newProps.disabled
        });
      }
    }
  }
  updateValue(newValue) {
    newValue = this.valueStrFormater(newValue);
    let valueVailded = this.valueStrValided(newValue);

    // this.state.value = newValue;
    // this.state.valueVailded = valueVailded;

    return new Promise(resolve => {
      this.setState({
        value: newValue,
        valueVailded: valueVailded,
        valueEmpty: !newValue
      }, () => {
        if (this.state.valueVailded) {
          this.triggerOnChange();
        }
        return resolve();
      });
    });
  }

  //
  /**
      ( 是否要做到这种程度， 未可知； 可能只需要给一个合法不合法标识就可以了 )
      Valid Format:
      2020
      2020-
      2020-0
      2020-01
      2020-12
      2020-12-
      2020-12-2
      2020-12-23
  */
  valueStrFormater(value) {
    return value;
  }
  valueStrValided(value) {
    if (value || this.hasChanged) {
      return (0, _moment.default)(value, 'YYYY-MM-DD', true).isValid();
    }
    return true;
  }
  inputFocus() {
    // this.state.focus = true;
    // this.setState({ focus: this.state.focus });
    this.setState({
      focus: true
    });
  }
  inputBlur() {
    // this.state.focus = false;
    // this.setState({ focus: this.state.focus });
    this.setState({
      focus: false
    });
  }
  inputClick(e) {
    e.stopPropagation();
    if (this.state.calendarVisible) {
      return;
    }
    // this.state.calendarVisible = true;
    this.setState({
      calendarVisible: true
    }, () => {
      // window.removeEventListener('click', this.hideCalendar);
      // window.addEventListener('click', this.hideCalendar);
    });
  }
  hideCalendar() {
    // this.state.calendarVisible = false;
    // debugger
    this.setState({
      calendarVisible: false
    }, () => {
      window.removeEventListener('click', this.hideCalendar);
    });
  }
  selectDate(date) {
    // debugger
    let newValue = (0, _moment.default)(date).format('YYYY-MM-DD');
    // debugger
    this.updateValue(newValue).then(() => {
      this.hideCalendar();
    });
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        "xhm-date-picker": true,
        "disabled": this.props.disabled
      }),
      style: this.state.style
    }, /*#__PURE__*/_react.default.createElement(_index_v.default, {
      visible: this.state.calendarVisible,
      disabled: this.props.disabled,
      trigger: ['click'],
      onVisibleChange: visible => this.setState({
        calendarVisible: !!visible
      })
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-form-input-wrap' + (this.state.valueVailded ? '' : ' invalid') + (this.state.focus || this.state.calendarVisible ? ' focus' : '')
    }, /*#__PURE__*/_react.default.createElement("input", {
      type: "text",
      className: "xhm-date-picker-input",
      placeholder: this.state.placeholder,
      value: this.state.value || '',
      onChange: this.valueChange,
      onFocus: this.inputFocus,
      onBlur: this.inputBlur,
      disabled: this.props.disabled
    }), /*#__PURE__*/_react.default.createElement(_tooltip.default, {
      mode: "auto"
    }, /*#__PURE__*/_react.default.createElement("div", null, this.state.value)), /*#__PURE__*/_react.default.createElement("span", {
      className: "iconfont cuicon-calendar date-icon"
    }), this.props.require && this.state.valueEmpty && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-invalid-msg"
    }, "Should Not Be Empty !!")), /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-date-picker-drop-panel' + (this.state.calendarVisible ? ' visible' : '')
    }, /*#__PURE__*/_react.default.createElement(_calendar.default, {
      value: this.state.value,
      onChange: this.selectDate,
      withTodayBtn: true
    }))));
  }
  componentDidMount() {
    this.changeLanguageCallback = function () {
      let placeholder = this.props.placeholder || (0, _utils.translate)('SELECT_DATE');
      if (placeholder !== this.state.placeholder) {
        this.setState({
          placeholder: placeholder
        });
      }
    }.bind(this);
    (0, _utils.bindTranslateLangChange)(this.changeLanguageCallback);
  }
  componentWillUnmount() {
    (0, _utils.unBindTranslateLangChange)(this.changeLanguageCallback);
  }
  triggerOnChange() {
    // console.log(" Calendar Send -> ", this.state.selectedDate)
    this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(this.state.value);
    this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ === 'function' && this.props.__parentInjectChange__(this.state.value);
  }
}
DatePicker.propTypes = propTypes;
var _default = exports.default = DatePicker;
//# sourceMappingURL=index.js.map