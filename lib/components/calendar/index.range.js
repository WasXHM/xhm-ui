"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _moment = _interopRequireDefault(require("moment"));
var _utils = require("./utils");
var _index = _interopRequireWildcard(require("./index"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const propTypes = Object.assign({}, _index.propTypes, {
  value: _propTypes.default.arrayOf(_propTypes.default.string)
});
class RangeCalendar extends _index.default {
  constructor(props) {
    super(props);
    this.state.selectedDate = null;
    let value = this.props.value ? Array.isArray(this.props.value) ? this.props.value : [this.props.value] : [];
    let selectedDate = value && value[0];
    let selectedStartDate = value && value[0];
    let selectedEndDate = value && value[1];
    selectedDate && (this.state.selectedDate = (0, _utils.DateStrComplete)(selectedDate) && selectedDate);
    selectedStartDate && (this.state.selectedStartDate = (0, _utils.DateStrComplete)(selectedStartDate) && selectedStartDate);
    selectedEndDate && (this.state.selectedEndDate = (0, _utils.DateStrComplete)(selectedEndDate) && selectedEndDate);
    this.state.viewDate = this.props.viewDate || this.state.selectedDate || null;
    this.state.hoverSelectedStartDate = this.props.hoverSelectedStartDate || null;
    this.state.hoverSelectedEndDate = this.props.hoverSelectedEndDate || null;
    this.state = Object.assign(this.state, this.updateStateInfo());
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      this.state.hoverSelectedStartDate = newProps.hoverSelectedStartDate || null;
      this.state.hoverSelectedEndDate = newProps.hoverSelectedEndDate || null;
      let newValue = newProps.value;
      newValue = newValue ? Array.isArray(newValue) ? newValue : [newValue] : [];
      let startDate = newValue[0] || null;
      let endDate = newValue[1] || null;
      if ((!startDate || (0, _utils.DateStrComplete)(startDate)) && (!endDate || (0, _utils.DateStrComplete)(endDate))) {
        this.state.selectedDate = startDate;
        this.state.selectedStartDate = startDate;
        this.state.selectedEndDate = endDate;
        // this.state.viewDate = newProps.viewDate || this.state.viewDate || startDate;
        this.updateState();
      }

      // if (newProps.hoverSelectedStartDate && newProps.hoverSelectedEndDate) {

      // }

      let selectMode = newProps.selectMode;
      if (selectMode && selectMode !== this.state.selectMode) {
        this.changeMode(selectMode);
      }
      if (newProps.viewDate && this.state.viewDate !== newProps.viewDate) {
        this.state.viewDate = newProps.viewDate;
        this.updateState();
      }
    }
  }
  selectDate(date) {
    let selectedStartDate = this.state.selectedStartDate;
    let selectedEndDate = this.state.selectedEndDate;
    // debugger
    if (!selectedStartDate || selectedStartDate && selectedEndDate) {
      selectedStartDate = date;
      selectedEndDate = null;
    } else {
      if ((0, _moment.default)(date).unix() < (0, _moment.default)(selectedStartDate).unix()) {
        selectedEndDate = selectedStartDate;
        selectedStartDate = date;
      } else {
        selectedEndDate = date;
      }
    }
    this.setState({
      selectedStartDate: selectedStartDate,
      selectedEndDate: selectedEndDate,
      hoverSelectedStartDate: null,
      hoverSelectedEndDate: null
    }, () => {
      return _index.default.prototype.selectDate.call(this, date);
    });

    // Calendar.prototype.selectDate.call(this, date);
  }
  checkDateIsSelected(date) {
    return [this.state.selectedStartDate, this.state.selectedEndDate].indexOf(date) > -1;
  }
  checkDateRangeCovered(date) {
    if (!this.state.selectedStartDate || !this.state.selectedEndDate) {
      return false;
    }
    return (0, _utils.RegionDateBetween)(date, this.state.selectedStartDate, this.state.selectedEndDate);
  }
  checkDateRangeHoverCovered(date) {
    // if (moment(date).format('YYYY-MM-DD') === '2022-01-13') {
    //     console.log(date);
    //     console.log('>',  this.state.hoverSelectedStartDate, this.state.hoverSelectedEndDate)
    // }

    if (this.state.hoverSelectedStartDate && this.state.hoverSelectedEndDate) {
      return this.state.hoverSelectedStartDate && this.state.hoverSelectedEndDate && (0, _utils.RegionDateBetween)(date, this.state.hoverSelectedStartDate, this.state.hoverSelectedEndDate);
    }
    return false;
  }
  hoverEndDate(date) {
    if (this.state.selectedStartDate && !this.state.selectedEndDate) {
      if ((0, _moment.default)(date).unix() >= (0, _moment.default)(this.state.selectedStartDate).unix()) {
        this.setState({
          hoverSelectedStartDate: this.state.selectedStartDate,
          hoverSelectedEndDate: date
        }, () => this.triggerOnHoverChange());
      } else {
        this.setState({
          hoverSelectedStartDate: date,
          hoverSelectedEndDate: this.state.selectedStartDate
        }, () => this.triggerOnHoverChange());
      }

      // if (date !== this.state.hoverSelectedEndDate) {
      //     this.setState({ hoverSelectedEndDate: date });
      // }
    }
  }
  leaveHoverEndDate() {
    this.setState({
      hoverSelectedStartDate: null,
      hoverSelectedEndDate: null
    }, () => this.triggerOnHoverChange());
  }
  generateDayPiece(date) {
    return /*#__PURE__*/_react.default.createElement("span", {
      key: date,
      className: 'xhm-calendar-date-day-piece' + (this.checkDateIsSelected(date) ? ' selected' : '') + ((0, _utils.IsToday)(date) ? ' is-today' : '') + ((0, _utils.NotCurrentMonth)(date, this.state.viewDate) ? ' not-current' : ' current') + (this.checkDateRangeCovered(date) ? ' covered' : '') + (this.checkDateRangeHoverCovered(date) ? ' hover-covered' : '') + (date === this.state.selectedStartDate ? ' start' : '') + (date === this.state.selectedEndDate ? ' end' : '') + (date === this.state.hoverSelectedStartDate ? ' hover-start' : '') + (date === this.state.hoverSelectedEndDate ? ' hover-end' : ''),
      onClick: () => this.selectDate(date),
      onMouseEnter: () => this.hoverEndDate(date),
      onMouseLeave: () => this.leaveHoverEndDate(date)
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "date-number-wrap"
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "date-number"
    }, (0, _moment.default)(date).format('DD'))), /*#__PURE__*/_react.default.createElement("span", {
      className: "xhm-calendar-date-day-piece-rect"
    }));
  }
  triggerOnChange() {
    // console.log(" Calendar Send -> ", this.state.selectedDate)

    this.triggerOnNav();
    this.triggerOnHoverChange();
    this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange([this.state.selectedStartDate, this.state.selectedEndDate]);
  }
  triggerOnHoverChange() {
    this.props.onHoverChange && typeof this.props.onHoverChange === 'function' && this.props.onHoverChange([this.state.hoverSelectedStartDate, this.state.hoverSelectedEndDate]);
  }
}
RangeCalendar.propTypes = propTypes;
var _default = exports.default = RangeCalendar;
//# sourceMappingURL=index.range.js.map