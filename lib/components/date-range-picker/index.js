"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.DateRangePickerWithHoldPanel = void 0;
var _react = _interopRequireDefault(require("react"));
var _moment = _interopRequireDefault(require("moment"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _datePicker = _interopRequireWildcard(require("./../date-picker"));
var _index = _interopRequireDefault(require("./../calendar/index.group"));
var _button = _interopRequireDefault(require("./../button"));
var _index_v = _interopRequireDefault(require("./../dropdown/index_v2"));
var _tooltip = _interopRequireDefault(require("./../tooltip"));
var _utils = require("./../../utils");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const propTypes = Object.assign({}, _datePicker.propTypes, {
  value: _propTypes.default.arrayOf(_propTypes.default.string)
});
class DateRangePicker extends _datePicker.default {
  constructor(props) {
    super(props);
    let value = props.value;
    value && !Array.isArray(value) && (value = [value]);
    this.state.style = props.style;
    this.state.value = value || [];
    this.state.startDate = this.state.value && this.state.value[0] ? this.state.value[0] : null;
    this.state.endDate = this.state.value && this.state.value[1] ? this.state.value[1] : null;
    this.state.startDateStr = this.state.startDate || '';
    this.state.endDateStr = this.state.endDate || '';
    this.state.startValueVailded = this.valueStrValided(this.state.startDateStr);
    this.state.endValueVailded = this.valueStrValided(this.state.endDateStr);
    this.state.showToolTip = false;
    this.state.startDateRef = /*#__PURE__*/_react.default.createRef();
    this.state.startPlaceholder = this.props.startPlaceholder || (0, _utils.translate)('START_DATE');
    this.state.endPlaceholder = this.props.endPlaceholder || (0, _utils.translate)('END_DATE');
    this.startDateChange = this.startDateChange.bind(this);
    this.endDateChange = this.endDateChange.bind(this);
    this.select7Days = this.select7Days.bind(this);
    this.select30Days = this.select30Days.bind(this);
    this.submit = this.submit.bind(this);
    this.clear = this.clear.bind(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      let newState = {};
      let value = newProps.value;
      value && !Array.isArray(value) && (value = [value]);
      let startDateStr = value && value[0] ? value[0] : null;
      let endDateStr = value && value[1] ? value[1] : null;
      if (startDateStr !== this.state.startDateStr || endDateStr !== this.state.endDateStr) {
        newState.startDateStr = startDateStr || '';
        newState.startValueVailded = this.valueStrValided(startDateStr);
        newState.startDate = newState.startValueVailded ? startDateStr : null;
        newState.endDateStr = endDateStr || '';
        newState.endValueVailded = this.valueStrValided(endDateStr);
        newState.endDate = newState.endValueVailded ? endDateStr : null;
        this.setState(newState);
      }
      const _ref = this.state.startDateRef.current || {},
        _ref$scrollWidth = _ref.scrollWidth,
        scrollWidth = _ref$scrollWidth === void 0 ? 0 : _ref$scrollWidth,
        _ref$offsetWidth = _ref.offsetWidth,
        offsetWidth = _ref$offsetWidth === void 0 ? 0 : _ref$offsetWidth;
      this.setState({
        showToolTip: scrollWidth > offsetWidth
      });
      if ((0, _utils.notNU)(newProps.disabled) && typeof newProps.disabled === 'boolean' && newProps.disabled !== this.state.disabled) {
        this.setState({
          disabled: !!newProps.disabled
        });
      }

      // if (newProps.calendarVisible !== undefined && newProps.calendarVisible !== null && (newProps.calendarVisible !== this.state.calendarVisible)) {
      //     this.setState({ calendarVisible: newProps.calendarVisible });
      // }
    }
  }
  componentDidMount() {
    _datePicker.default.prototype.componentDidMount.call(this);
    const _ref2 = this.state.startDateRef.current || {},
      _ref2$scrollWidth = _ref2.scrollWidth,
      scrollWidth = _ref2$scrollWidth === void 0 ? 0 : _ref2$scrollWidth,
      _ref2$offsetWidth = _ref2.offsetWidth,
      offsetWidth = _ref2$offsetWidth === void 0 ? 0 : _ref2$offsetWidth;
    this.setState({
      showToolTip: scrollWidth > offsetWidth
    });
    this.changeLanguageCallback = function () {
      let newState = null;
      let startPlaceholder = this.props.startPlaceholder || (0, _utils.translate)('START_DATE');
      if (startPlaceholder !== this.state.startPlaceholder) {
        // this.setState({ startPlaceholder: startPlaceholder });
        newState = newState || {};
        newState.startPlaceholder = startPlaceholder;
      }
      let endPlaceholder = this.props.endPlaceholder || (0, _utils.translate)('END_DATE');
      if (endPlaceholder !== this.state.endPlaceholder) {
        // this.setState({ endPlaceholder: endPlaceholder });
        newState = newState || {};
        newState.endPlaceholder = endPlaceholder;
      }
      newState && this.setState(newState);
    }.bind(this);
    (0, _utils.bindTranslateLangChange)(this.changeLanguageCallback);
  }
  componentWillUnmount() {
    _datePicker.default.prototype.componentWillUnmount.call(this);
    (0, _utils.unBindTranslateLangChange)(this.changeLanguageCallback);
  }
  valueStrValided(value) {
    return (0, _moment.default)(value, 'YYYY-MM-DD', true).isValid();
  }
  startDateChange(e) {
    let newValue = e.target.value;
    newValue = this.valueStrFormater(newValue);
    let startValueVailded = this.valueStrValided(newValue);
    let newState = {
      startDateStr: newValue,
      startValueVailded: startValueVailded
    };
    startValueVailded && (newState.startDate = newValue);
    this.setState(newState, () => {
      // if (this.state.startValueVailded && this.state.endValueVailded) {
      // }
    });
  }
  endDateChange(e) {
    let newValue = e.target.value;
    newValue = this.valueStrFormater(newValue);
    let endValueVailded = this.valueStrValided(newValue);
    let newState = {
      endDateStr: newValue,
      endValueVailded: endValueVailded
    };
    endValueVailded && (newState.endDate = newValue);
    this.setState(newState, () => {
      // if (this.state.startValueVailded && this.state.endValueVailded) {
      // }
    });
  }
  selectDate(value) {
    let startDate = value[0] || '',
      endDate = value[1] || '';
    let newState = {
      startDate: startDate,
      startDateStr: startDate,
      startValueVailded: this.valueStrValided(startDate),
      endDate: endDate,
      endDateStr: endDate,
      endValueVailded: this.valueStrValided(endDate)
      // value: value
    };
    return new Promise(resolve => {
      this.setState(newState, () => {
        return resolve(this.state);
      });
    });
  }
  select7Days() {
    this.selectRecentDays(7);
  }
  select30Days() {
    this.selectRecentDays(30);
  }
  selectRecentDays(count) {
    let endDate = (0, _moment.default)().format('YYYY-MM-DD');
    let startDate = (0, _moment.default)().subtract(count, 'days').format('YYYY-MM-DD');
    this.selectDate([startDate, endDate]);
  }
  clear() {
    this.selectDate([]).then(() => {
      this.setState({
        value: []
      }, () => {
        this.triggerOnChange();
        this.hideCalendar();
      });
    });
  }
  submit() {
    let value = [this.state.startDate, this.state.endDate];
    this.setState({
      value: value
    }, () => {
      this.triggerOnChange();
      if (this.state.startDate && this.state.endDate) {
        this.hideCalendar();
      }
    });
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        'xhm-date-picker': true,
        'xhm-daterange-picker': true,
        'disabled': this.state.disabled
      }),
      onClick: this.inputClick,
      style: this.state.style
    }, /*#__PURE__*/_react.default.createElement(_index_v.default, {
      visible: this.state.calendarVisible,
      trigger: [],
      disabled: this.state.disabled
    }, /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-form-input-wrap' + (this.state.valueVailded ? '' : ' invalid') + (this.state.focus || this.state.calendarVisible ? ' focus' : '')
    }, /*#__PURE__*/_react.default.createElement("input", {
      type: "text",
      ref: this.state.startDateRef,
      placeholder: this.state.startPlaceholder,
      disabled: this.state.disabled,
      value: this.state.startDateStr || '',
      onChange: this.startDateChange,
      onFocus: this.inputFocus,
      onBlur: this.inputBlur
    }), /*#__PURE__*/_react.default.createElement("span", {
      className: "split-flag"
    }, "~"), /*#__PURE__*/_react.default.createElement("input", {
      type: "text",
      placeholder: this.state.endPlaceholder,
      disabled: this.state.disabled,
      value: this.state.endDateStr || '',
      onChange: this.endDateChange,
      onFocus: this.inputFocus,
      onBlur: this.inputBlur
    }), /*#__PURE__*/_react.default.createElement("span", {
      className: "iconfont cuicon-calendar date-icon"
    })), this.state.endDateStr && this.state.showToolTip && /*#__PURE__*/_react.default.createElement(_tooltip.default, null, /*#__PURE__*/_react.default.createElement("div", null, this.state.startDateStr, " ~ ", this.state.endDateStr))), /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-date-range-picker-drop-panel xhm-date-picker-drop-panel popup-container' + (this.state.calendarVisible ? ' visible' : '')
    }, /*#__PURE__*/_react.default.createElement(_index.default, {
      value: [this.state.startDate || '', this.state.endDate || ''],
      onChange: this.selectDate
    }), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-daterange-picker-footer"
    }, /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "text",
      size: "tiny",
      onClick: this.select7Days
    }, (0, _utils.translate)('LAST_X_DAYS', {
      x: 7
    })), /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "text",
      size: "tiny",
      onClick: this.select30Days
    }, (0, _utils.translate)('LAST_X_DAYS', {
      x: 30
    })), /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "primary",
      size: "tiny",
      disabled: !this.state.startDate || !this.state.endDate || !this.state.startValueVailded || !this.state.endValueVailded,
      style: {
        float: 'right'
      },
      onClick: this.submit
    }, (0, _utils.translate)('CONFIRM')), /*#__PURE__*/_react.default.createElement(_button.default, {
      size: "tiny",
      style: {
        float: 'right'
      },
      onClick: this.clear
    }, (0, _utils.translate)('CLEAR'))))));
  }
}
DateRangePicker.propTypes = propTypes;
class DateRangePickerWithHoldPanel extends DateRangePicker {
  hideCalendar() {
    return false;
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-date-picker xhm-daterange-picker xhm-daterange-picker-holdpanel",
      onClick: this.inputClick,
      style: this.state.style
    }, /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-form-input-wrap focus' + (this.state.valueVailded ? '' : ' invalid')
    }, /*#__PURE__*/_react.default.createElement("input", {
      type: "text",
      ref: this.state.startDateRef,
      placeholder: this.state.startPlaceholder,
      value: this.state.startDateStr || '',
      onChange: this.startDateChange,
      onFocus: this.inputFocus,
      onBlur: this.inputBlur
    }), /*#__PURE__*/_react.default.createElement("span", {
      className: "split-flag"
    }, "~"), /*#__PURE__*/_react.default.createElement("input", {
      type: "text",
      placeholder: this.state.endPlaceholder,
      value: this.state.endDateStr || '',
      onChange: this.endDateChange,
      onFocus: this.inputFocus,
      onBlur: this.inputBlur
    }), /*#__PURE__*/_react.default.createElement("span", {
      className: "iconfont cuicon-calendar date-icon"
    })), this.state.endDateStr && this.state.showToolTip && /*#__PURE__*/_react.default.createElement(_tooltip.default, null, /*#__PURE__*/_react.default.createElement("div", null, this.state.startDateStr, " ~ ", this.state.endDateStr))), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-date-range-picker-drop-panel xhm-date-picker-drop-panel popup-container visible"
    }, /*#__PURE__*/_react.default.createElement(_index.default, {
      value: [this.state.startDate || '', this.state.endDate || ''],
      onChange: this.selectDate
    }), /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-daterange-picker-footer"
    }, /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "text",
      size: "tiny",
      onClick: this.select7Days
    }, (0, _utils.translate)('LAST_X_DAYS', {
      x: 7
    })), /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "text",
      size: "tiny",
      onClick: this.select30Days
    }, (0, _utils.translate)('LAST_X_DAYS', {
      x: 30
    })), /*#__PURE__*/_react.default.createElement(_button.default, {
      type: "primary",
      size: "tiny",
      disabled: !this.state.startDate || !this.state.endDate || !this.state.startValueVailded || !this.state.endValueVailded,
      style: {
        float: 'right'
      },
      onClick: this.submit
    }, (0, _utils.translate)('CONFIRM')), /*#__PURE__*/_react.default.createElement(_button.default, {
      size: "tiny",
      style: {
        float: 'right'
      },
      onClick: this.clear
    }, (0, _utils.translate)('CLEAR')))));
  }
}
exports.DateRangePickerWithHoldPanel = DateRangePickerWithHoldPanel;
var _default = exports.default = DateRangePicker;
//# sourceMappingURL=index.js.map