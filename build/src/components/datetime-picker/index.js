"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _moment = _interopRequireDefault(require("moment"));
var _utils = require("./../../utils");
var _utils2 = require("./../calendar/utils");
var _datePicker = _interopRequireWildcard(require("./../date-picker"));
var _calendar = _interopRequireDefault(require("./../calendar"));
var _timer = _interopRequireDefault(require("./../timer"));
var _index_v = _interopRequireDefault(require("./../dropdown/index_v2"));
var _translate = _interopRequireDefault(require("./../translate"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2.default)(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
const DefaultDateTimeFormat = 'YYYY-MM-DD HH:mm:ss';
const DefaultDateFormat = 'YYYY-MM-DD';
const DefaultTimeFormat = 'HH:mm:ss';

/**
    <DateTimePicker value={someDefaultValue}></DateTimePicker>
    // *******************
    // Props:
    // value: '2020-03-11 18:08:07',
    // onChange: function (selectedDateTime) {} // 选中变化事件
    // timeMode: 'HH:mm:ss'
    // *******************
*/
class DateTimePicker extends _datePicker.default {
  constructor(props) {
    super(props);
    this.state = this.state || {};
    this.state.timeMode = this.props.timeMode || DefaultTimeFormat;
    this.dateTimeFormat = DefaultDateFormat + " " + this.state.timeMode;
    if (this.state.value && this.valueStrValided(this.state.value)) {
      this.state.dateValue = (0, _moment.default)(this.state.value).format(DefaultDateFormat);
      this.state.timeValue = (0, _moment.default)(this.state.value).format(this.state.timeMode);
    }
    this.selectDate = this.selectDate.bind(this);
    this.selectTime = this.selectTime.bind(this);
    this.state.showHour = this.state.timeMode.indexOf('HH') > -1;
    this.state.showMinite = this.state.timeMode.indexOf('mm') > -1;
    this.state.showSecond = this.state.timeMode.indexOf('ss') > -1;
    this.state.timeColumnCount = [this.state.showHour, this.state.showMinite, this.state.showSecond].filter(show => show).length;
    this.state.placeholder = this.props.placeholder || (0, _utils.translate)('SELECT_DATETIME');

    // debugger

    this.state.max = this.props.max && this.valueStrValided(this.props.max) && (0, _moment.default)(this.props.max); //.format(this.state.timeMode);
    this.state.min = this.props.min && this.valueStrValided(this.props.min) && (0, _moment.default)(this.props.min); //.format(this.state.timeMode);

    this.state.maxDate = this.state.max && this.state.max.format(DefaultDateFormat); //.format(this.state.timeMode);
    this.state.minDate = this.state.min && this.state.min.format(DefaultDateFormat); //.format(this.state.timeMode);
    this.state.maxTime = this.state.max && this.state.max.format(this.state.timeMode); //.format(this.state.timeMode);
    this.state.minTime = this.state.min && this.state.min.format(this.state.timeMode); //.format(this.state.timeMode);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      let newState = null;
      if (newProps.value !== this.state.value) {
        newState = this.makeNewValueState(newProps.value);
      }
      if (newProps.max !== this.props.max || newProps.min !== this.props.min) {
        newState = newState || {};
        newState.max = newProps.max && this.valueStrValided(newProps.max) && (0, _moment.default)(newProps.max); // .format(newProps.timeMode);
        newState.min = newProps.min && this.valueStrValided(newProps.min) && (0, _moment.default)(newProps.min); //.format(newProps.timeMode);
        newState.maxDate = newState.max && newState.max.format(DefaultDateFormat); //.format(this.state.timeMode);
        newState.minDate = newState.min && newState.min.format(DefaultDateFormat); //.format(this.state.timeMode);
        newState.maxTime = newState.max && newState.max.format(this.state.timeMode); //.format(this.state.timeMode);
        newState.minTime = newState.min && newState.min.format(this.state.timeMode); //.format(this.state.timeMode);
      }
      newState && this.setState(newState);
    }
  }
  componentDidMount() {
    _datePicker.default.prototype.componentDidMount.call(this);
    this.changeLanguageCallback = function () {
      let placeholder = this.props.placeholder || (0, _utils.translate)('SELECT_DATETIME');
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
  makeNewValueState(newValue) {
    newValue = this.valueStrFormater(newValue);
    let valueVailded = this.valueStrValided(newValue);
    let value = newValue;
    let newState = {
      value,
      valueVailded
    };
    if (value && valueVailded) {
      newState.dateValue = (0, _moment.default)(value).format(DefaultDateFormat);
      newState.timeValue = (0, _moment.default)(value).format(this.state.timeMode);
    }
    newState.valueEmpty = !value;
    return newState;
  }
  updateValue(newValue) {
    let newState = this.makeNewValueState(newValue);
    this.setState(newState, () => {
      if (this.state.valueVailded) {
        this.triggerOnChange();
      }
    });
  }
  valueStrValided(value) {
    return (0, _moment.default)(value, this.dateTimeFormat).format(this.dateTimeFormat) === value; // && (!this.checkDateIsDisabled(value));
  }
  selectDate(date) {
    let newDateValue = (0, _moment.default)(date).format('YYYY-MM-DD');
    this.setState({
      dateValue: newDateValue
      // timeValue: this.state.timeValue
    });
  }
  selectTime(time) {
    // debugger
    let newTimeValue = (0, _moment.default)(time, this.state.timeMode).format(this.state.timeMode);
    this.setState({
      // dateValue: this.state.dateValue,
      timeValue: newTimeValue
    });
  }
  setCurrent() {
    let currentMoment = (0, _moment.default)();
    this.selectDate(currentMoment);
    this.selectTime(currentMoment);

    // this.setState({
    //     dateValue: this.state.dateValue,
    //     timeValue: this.state.timeValue
    // });
  }
  selectDateTime(e) {
    e.stopPropagation();
    if (this.state.dateValue && this.state.timeValue) {
      let newValueStr = this.state.dateValue + ' ' + this.state.timeValue;
      if (this.valueStrValided(newValueStr)) {
        let newValue = (0, _moment.default)(newValueStr).format(this.dateTimeFormat);
        this.updateValue(newValue);
        this.hideCalendar();
      }
    }

    // let newValue = moment(date).format('YYYY-MM-DD');
    // // debugger
    // this.updateValue(newValue);
    // this.hideCalendar();
  }
  checkDateIsDisabled(date) {
    // moment(currentViewDate)
    if (this.state.max && (0, _utils2.GetDayCountBetween)(date, this.state.max) < 0) {
      return true;
    }
    if (this.state.min && (0, _utils2.GetDayCountBetween)(date, this.state.min) > 0) {
      return true;
    }
    return false;
  }
  getTimeDisabledRange() {
    let min = null,
      max = null;
    if (this.state.dateValue) {
      let dateValue = (0, _moment.default)(this.state.dateValue).format(DefaultDateFormat);
      let dateMax = this.state.max && (0, _moment.default)(this.state.max).format(DefaultDateFormat);
      let dateMin = this.state.min && (0, _moment.default)(this.state.min).format(DefaultDateFormat);
      // console.log(dateValue, dateMax, dateMin);

      if (dateMax) {
        let betweenDays = (0, _utils2.GetDayCountBetween)(dateValue, dateMax);
        console.log(betweenDays);
        if ((0, _utils2.GetDayCountBetween)(dateValue, dateMax) < 0) {
          max = '00:00:00';
        } else if ((0, _utils2.GetDayCountBetween)(dateValue, dateMax) === 0) {
          max = this.state.maxTime;
        }
      }
      if (dateMin) {
        if ((0, _utils2.GetDayCountBetween)(dateValue, dateMin) > 0) {
          min = '24:00:00';
        } else if ((0, _utils2.GetDayCountBetween)(dateValue, dateMin) === 0) {
          min = this.state.minTime;
        }
      }
    }
    return {
      min,
      max
    };
  }
  render() {
    let _this$getTimeDisabled = this.getTimeDisabledRange(),
      minTime = _this$getTimeDisabled.min,
      maxTime = _this$getTimeDisabled.max;
    // console.log('min: ', minTime);
    // console.log('max: ', maxTime);

    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-date-picker xhm-datetime-picker",
      onClick: this.inputClick
    }, /*#__PURE__*/_react.default.createElement(_index_v.default, {
      visible: this.state.calendarVisible,
      trigger: []
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-form-input-wrap' + (this.state.valueVailded ? '' : ' invalid') + (this.state.focus || this.state.calendarVisible ? ' focus' : '')
    }, /*#__PURE__*/_react.default.createElement("input", {
      type: "text",
      placeholder: this.state.placeholder,
      value: this.state.value || '',
      onChange: this.valueChange,
      onFocus: this.inputFocus,
      onBlur: this.inputBlur
    }), /*#__PURE__*/_react.default.createElement("span", {
      className: "iconfont cuicon-calendar date-icon"
    }), this.props.require && this.state.valueEmpty && /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-invalid-msg"
    }, "Should Not Be Empty !!")), /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-date-picker-drop-panel' + (this.state.calendarVisible ? ' visible' : '')
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-datetime-picker-drops-container ' + 'time-column-count-' + this.state.timeColumnCount
    }, /*#__PURE__*/_react.default.createElement(_calendar.default, {
      value: this.state.dateValue,
      onChange: this.selectDate,
      max: this.state.maxDate,
      min: this.state.minDate
    }), /*#__PURE__*/_react.default.createElement(_timer.default, {
      value: this.state.timeValue,
      mode: this.state.timeMode,
      onChange: this.selectTime,
      max: maxTime,
      min: minTime
    })), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-datetime-picker-drops-footer"
    }, this.props.nowBtn !== false && /*#__PURE__*/_react.default.createElement("span", {
      className: "xhm-datetime-now-btn",
      onClick: e => this.setCurrent(e)
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "NOW")), /*#__PURE__*/_react.default.createElement("span", {
      className: (0, _utils.classes)({
        'xhm-datetime-submit-btn': true,
        disabled: !(this.state.dateValue && this.state.timeValue) || this.checkDateIsDisabled(this.state.dateValue + ' ' + this.state.timeValue)
      }),
      onClick: e => this.selectDateTime(e)
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "CONFIRM"))))));
  }
}
DateTimePicker.propTypes = _objectSpread(_objectSpread({}, _datePicker.propTypes), {}, {
  timeMode: _propTypes.default.string,
  max: _propTypes.default.string,
  min: _propTypes.default.string,
  nowBtn: _propTypes.default.bool
});
var _default = exports.default = DateTimePicker;
//# sourceMappingURL=index.js.map