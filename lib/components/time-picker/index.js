"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _moment = _interopRequireDefault(require("moment"));
var _utils = require("./../../utils");
var _datePicker = _interopRequireDefault(require("./../date-picker"));
var _index_v = _interopRequireDefault(require("./../dropdown/index_v2"));
var _timer = _interopRequireDefault(require("./../timer"));
var _translate = _interopRequireDefault(require("./../translate"));
/**
    <TimePicker value={someDefaultValue}></TimePicker>
    // *******************
    // Props:
    // value: '11:12:13',
    // onChange: function (selectedTime) {} // 选中变化事件
    // *******************
*/
class TimePicker extends _datePicker.default {
  constructor(props) {
    super(props);
    this.state = this.state || {};
    this.state.tempValue = this.state.value;
    this.selectTime = this.selectTime.bind(this);
    this.setTempValue = this.setTempValue.bind(this);
    this.state.mode = props.mode || 'HH:mm:ss';
    this.state.placeholder = this.props.placeholder || (0, _utils.translate)('SELECT_TIME');
    this.state.min = this.props.min && (0, _moment.default)(this.props.min, this.state.mode);
    this.state.max = this.props.max && (0, _moment.default)(this.props.max, this.state.mode);
  }
  valueStrValided(value) {
    return (0, _moment.default)(value, this.state.mode).isValid();
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      let newState = null;
      if (
      // (newProps.value || this.state.value) &&
      newProps.value !== this.state.value) {
        // this.updateValue()
        let newValue = newProps.value || '';
        newState = {
          value: newValue,
          tempValue: newValue,
          valueVailded: this.valueStrValided(newValue)
        };
      }
      if (newProps.min !== this.props.min || newProps.max !== this.props.max) {
        newState = newState || {};
        newState.min = newProps.min && (0, _moment.default)(newProps.min, this.state.mode);
        newState.max = newProps.max && (0, _moment.default)(newProps.max, this.state.mode);
      }
      newState && this.setState(newState);
    }
  }
  componentDidMount() {
    _datePicker.default.prototype.componentDidMount.call(this);
    this.changeLanguageCallback = function () {
      let placeholder = this.props.placeholder || (0, _utils.translate)('SELECT_TIME');
      if (placeholder !== this.state.placeholder) {
        this.setState({
          placeholder: placeholder
        });
      }
    }.bind(this);
    (0, _utils.bindTranslateLangChange)(this.changeLanguageCallback);
  }
  componentWillUnmount() {
    _datePicker.default.prototype.componentWillUnmount.call(this);
    (0, _utils.unBindTranslateLangChange)(this.changeLanguageCallback);
  }
  selectTime(e) {
    // var newValue = moment(time, 'HH:mm:ss').format('HH:mm:ss');
    e.stopPropagation();
    let tempValue = this.state.tempValue;
    this.updateValue(tempValue);
    this.hideCalendar();
  }
  setCurrentTime(e) {
    e.stopPropagation();
    let tempValue = (0, _moment.default)().format(this.state.mode);
    this.updateValue(tempValue);
    this.hideCalendar();
  }
  setTempValue(tempValue) {
    this.state.tempValue = tempValue;
    this.setState({
      tempValue: this.state.tempValue
    });
  }
  inputClick(e) {
    _datePicker.default.prototype.inputClick.call(this, e);
    this.state.tempValue = this.state.value;
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        'xhm-date-picker xhm-time-picker': true,
        'disabled': this.props.disabled
      }),
      onClick: this.inputClick,
      style: this.props.style
    }, /*#__PURE__*/_react.default.createElement(_index_v.default, {
      visible: this.state.calendarVisible,
      disabled: this.props.disabled,
      trigger: []
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-form-input-wrap' + (this.state.valueVailded ? '' : ' invalid')
    }, /*#__PURE__*/_react.default.createElement("input", {
      type: "text",
      value: this.state.value,
      onChange: this.valueChange,
      onFocus: this.inputFocus,
      onBlur: this.inputBlur,
      placeholder: this.state.placeholder
    }), /*#__PURE__*/_react.default.createElement("span", {
      className: "iconfont cuicon-clock-line time-icon"
    })), /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-time-picker xhm-date-picker-drop-panel' + (this.state.calendarVisible ? ' visible' : '')
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-timer-wrap"
    }, /*#__PURE__*/_react.default.createElement(_timer.default, {
      value: this.state.value,
      onChange: this.setTempValue,
      mode: this.state.mode,
      max: this.state.max,
      min: this.state.min
    }), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-time-picker-footer"
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "xhm-time-now-btn",
      onClick: e => this.setCurrentTime(e)
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "NOW")), /*#__PURE__*/_react.default.createElement("span", {
      className: (0, _utils.classes)({
        'xhm-time-submit-btn': true,
        disabled: !this.state.tempValue
      }),
      onClick: e => this.selectTime(e)
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "CONFIRM")))))));
  }
}
exports.default = TimePicker;
//# sourceMappingURL=index.js.map