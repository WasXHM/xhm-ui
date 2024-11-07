"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.propTypes = exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _moment = _interopRequireDefault(require("moment"));
var _service = _interopRequireDefault(require("./service"));
var _utils = require("./utils");
var _translate = _interopRequireDefault(require("./../translate"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const propTypes = exports.propTypes = {
  value: _propTypes.default.string,
  selectMode: _propTypes.default.string,
  viewDate: _propTypes.default.string,
  withTodayBtn: _propTypes.default.bool,
  onChange: _propTypes.default.func,
  onChangeMode: _propTypes.default.func,
  onNav: _propTypes.default.func,
  weekRowCounts: _propTypes.default.number,
  style: _propTypes.default.object
};

// const cDExportService = new Service();

// *******************
// Props:
// value: '2020-03-11',
// selectMode: 'day', // 'day': 天选择视图, 'month': 月选择视图, 'year': 年选择视图
// onChange: function (selectedDate) {} // 选中变化事件
// withTodayBtn: false // 底部是否需要跳转“今天”按钮
// *******************

// *******************
// Other Props:
// weekRowCounts: 6, // 固定行数设置
// *******************
class Calendar extends _react.Component {
  constructor(props) {
    super(props);
    this.cDExportService = new _service.default();
    this.state = {};
    this.state.selectedDate = props.value ? (0, _moment.default)(props.value).format('YYYY-MM-DD') : null;
    this.state.selectMode = props.selectMode || 'day'; // 'day': 天选择视图, 'month': 月选择视图, 'year': 年选择视图
    this.state.viewDate = this.state.selectedDate || this.props.viewDate || null;
    this.state.withTodayBtn = !!props.withTodayBtn;
    this.state = Object.assign(this.state, this.updateStateInfo());
    this.nextMonth = this.nextMonth.bind(this);
    this.prevMonth = this.prevMonth.bind(this);
    this.nextYear = this.nextYear.bind(this);
    this.prevYear = this.prevYear.bind(this);
    this.next12Year = this.next12Year.bind(this);
    this.prev12Year = this.prev12Year.bind(this);
    this.triggerOnChange = this.triggerOnChange.bind(this);
    this.state.max = this.props.max;
    this.state.min = this.props.min;
  }
  dateValueAvailable(date) {
    if (!date) {
      return true;
    }
    return (0, _utils.DateStrComplete)(date);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      let newState = {};
      let selectedDate = newProps.value || null;
      if (this.dateValueAvailable(selectedDate)) {
        if (selectedDate !== this.state.selectedDate) {
          newState.selectedDate = selectedDate;
          newState.viewDate = selectedDate;
        }
        console.log('-- newState --');
        console.log(newState);
      }
      let selectMode = newProps.selectMode;
      if (selectMode && selectMode !== this.state.selectMode) {
        newState.selectMode = selectMode;
        // this.changeMode(selectMode);
      }
      if (newProps.viewDate && this.state.viewDate !== newProps.viewDate) {
        newState.viewDate = newProps.viewDate;
      }
      this.updateState(newState);
    }
  }
  updateStateInfo(newState) {
    if (newState === void 0) {
      newState = {};
    }
    let currentViewDate = newState.viewDate || this.state.viewDate;
    currentViewDate = (currentViewDate ? (0, _moment.default)(currentViewDate) : (0, _moment.default)()).format('YYYY-MM-DD');
    let viewDate = currentViewDate; // 当前视图日期
    let currentDateNumMap = this.cDExportService.getCurrentDateNum(viewDate); // 目标日期 数字标识 { y: 2020, m: 1, w: 5, d: 17 }

    Object.assign(newState, {
      viewDate: viewDate,
      currentDateNumMap: currentDateNumMap
    });

    // console.log(newState.selectMode);
    let selectMode = newState.selectMode || this.state.selectMode;
    if (selectMode === 'year') {
      newState.yearRangeArr = this.getYearModeRangeArr(currentViewDate);
    }
    return newState;
  }
  updateState(newState, callbackFunc) {
    newState = Object.assign({}, this.state, this.updateStateInfo(newState));
    this.setState(newState, callbackFunc);
  }
  nextMonth() {
    this.navView(1, 'months');
  }
  prevMonth() {
    this.navView(-1, 'months');
  }
  nextYear() {
    this.navView(1, 'years');
  }
  prevYear() {
    this.navView(-1, 'years');
  }
  next12Year() {
    this.navView(12, 'years');
  }
  prev12Year() {
    this.navView(-12, 'years');
  }
  navView(num, stepMode) {
    let currentViewDate = this.state.viewDate;
    let targetViewDate = (0, _moment.default)(currentViewDate).add(num, stepMode);

    // this.state.viewDate = targetViewDate.format('YYYY-MM-DD');
    this.updateState({
      viewDate: targetViewDate.format('YYYY-MM-DD')
    }, this.triggerOnNav);
  }
  selectDate(date) {
    if (this.checkDateIsDisabled(date)) {
      return;
    }
    // debugger;
    let selectedDate = (0, _moment.default)(date).format('YYYY-MM-DD');
    let viewDate = selectedDate;
    console.log(' Calendar Select -> ', selectedDate);
    // this.setState({ selectedDate: selectedDate, viewDate: viewDate }, () => {
    //     return this.updateState(this.triggerOnChange);
    // });

    return this.updateState({
      selectedDate: selectedDate,
      viewDate: viewDate
    }, this.triggerOnChange);

    // this.updateState();
  }
  changeMode(mode) {
    // this.state.selectMode = mode;

    this.updateState({
      selectMode: mode
    }, this.triggerOnChangeMode);
  }
  generateHeader() {
    let currentMoment = (0, _moment.default)(this.state.viewDate);
    let selectMode = this.state.selectMode;
    if (selectMode === 'day') {
      return /*#__PURE__*/_react.default.createElement("div", {
        className: "cc-calendar-header"
      }, /*#__PURE__*/_react.default.createElement("span", {
        className: "prev-btn icon-arrow iconfont cuicon-double-arrow-left",
        onClick: this.prevYear
      }), /*#__PURE__*/_react.default.createElement("span", {
        className: "prev-btn left-arrow icon-arrow iconfont cuicon-arrow-left",
        onClick: this.prevMonth
      }), /*#__PURE__*/_react.default.createElement("span", {
        className: "cc-calendar-header-year-label",
        onClick: () => this.changeMode('year')
      }, currentMoment.format('YYYY')), /*#__PURE__*/_react.default.createElement("span", {
        className: "cc-calendar-header-month-label",
        onClick: () => this.changeMode('month')
      }, currentMoment.format('MM')), /*#__PURE__*/_react.default.createElement("span", {
        className: "next-btn icon-arrow iconfont cuicon-arrow-right1",
        onClick: this.nextMonth
      }), /*#__PURE__*/_react.default.createElement("span", {
        className: "next-btn icon-arrow iconfont cuicon-double-arrow-right",
        onClick: this.nextYear
      }));
    }
    if (selectMode === 'month') {
      return /*#__PURE__*/_react.default.createElement("div", {
        className: "cc-calendar-header"
      }, /*#__PURE__*/_react.default.createElement("span", {
        className: "icon-arrow iconfont cuicon-double-arrow-left",
        onClick: this.prevYear
      }), /*#__PURE__*/_react.default.createElement("span", {
        className: "cc-calendar-header-year-label",
        onClick: () => this.changeMode('year')
      }, currentMoment.format('YYYY')), /*#__PURE__*/_react.default.createElement("span", {
        className: "icon-arrow iconfont cuicon-double-arrow-right",
        onClick: this.nextYear
      }));
    }
    if (selectMode === 'year') {
      let yearRangeArr = this.state.yearRangeArr || [];
      return /*#__PURE__*/_react.default.createElement("div", {
        className: "cc-calendar-header"
      }, /*#__PURE__*/_react.default.createElement("span", {
        className: "icon-arrow iconfont cuicon-double-arrow-left",
        onClick: this.prev12Year
      }), /*#__PURE__*/_react.default.createElement("span", {
        className: "cc-calendar-header-year-label"
      }, yearRangeArr[0], " ~ ", yearRangeArr[11]), /*#__PURE__*/_react.default.createElement("span", {
        className: "icon-arrow iconfont cuicon-double-arrow-right",
        onClick: this.next12Year
      }));
    }
  }
  generateWeeklyHeader() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "cc-calendar-date-week-row"
    }, this.cDExportService.weekDayTinyLabelArr.map(label => /*#__PURE__*/_react.default.createElement("span", {
      key: label,
      className: "cc-calendar-date-day-piece week-label"
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, label))));
  }
  checkDateIsSelected(date) {
    return date === this.state.selectedDate;
  }
  checkDateIsDisabled(date) {
    // moment(currentViewDate)
    if (this.props.max && (0, _utils.GetDayCountBetween)(date, this.props.max) < 0) {
      return true;
    }
    if (this.props.min && (0, _utils.GetDayCountBetween)(date, this.props.min) > 0) {
      return true;
    }
    return false;
  }
  generateDayPiece(date) {
    return /*#__PURE__*/_react.default.createElement("span", {
      key: date,
      className: 'cc-calendar-date-day-piece' + (this.checkDateIsSelected(date) ? ' selected' : '') + ((0, _utils.IsToday)(date) ? ' is-today' : '') + ((0, _utils.NotCurrentMonth)(date, this.state.viewDate) ? ' not-current' : ' current') + (this.checkDateIsDisabled(date) ? ' disabled' : ''),
      onClick: () => this.selectDate(date)
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "date-number-wrap"
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "date-number"
    }, (0, _moment.default)(date).format('DD'))));
  }
  generateWeeklyRows() {
    let dateNumMap = this.state.currentDateNumMap || {};
    let yearNum = dateNumMap.y,
      monthNum = dateNumMap.m;
    let weeklyDaysRows = this.cDExportService.getMonthlyBlockWeekDaysRows(monthNum, yearNum, this.props.weekRowCounts);
    return weeklyDaysRows.map((datesRow, idx) => /*#__PURE__*/_react.default.createElement("div", {
      className: "cc-calendar-date-week-row",
      key: idx
    }, datesRow.map(date => this.generateDayPiece(date, datesRow))));
  }
  selectMonth(monthIdx) {
    let currentViewDate = this.state.viewDate;
    // this.state.viewDate = ;

    // this.state.selectMode = 'day';
    this.updateState({
      selectMode: 'day',
      viewDate: (0, _moment.default)(currentViewDate).month(monthIdx).format('YYYY-MM-DD')
    }, this.triggerOnChangeMode);
  }
  generateMonthPiecesMatrix() {
    // let dateNumMap = this.state.currentDateNumMap || {};

    let monthSimpleLabelArr = this.cDExportService.monthSimpleLabelArr.map((label, idx) => ({
      monthIdx: idx,
      monthLabel: label
    }));
    let monthLabelMatrix = (0, _utils.ArrToMatrix)([].concat(monthSimpleLabelArr), 4);
    let currentViewDate = this.state.viewDate;
    let selectedDate = this.state.selectedDate;
    let currentInSelectedYear = (0, _moment.default)(currentViewDate).year() === (0, _moment.default)(selectedDate).year();
    return monthLabelMatrix.map((row, idx) => /*#__PURE__*/_react.default.createElement("div", {
      className: "cc-calendar-date-month-row",
      key: idx
    }, row.map((monthPiece, idx) => /*#__PURE__*/_react.default.createElement("span", {
      key: idx,
      className: 'cc-calendar-date-month-piece' + (currentInSelectedYear && (0, _moment.default)(selectedDate).month() === monthPiece.monthIdx ? ' selected' : ''),
      onClick: () => this.selectMonth(monthPiece.monthIdx)
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "month-label-wrap"
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "month-label"
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, monthPiece.monthLabel)))))));
  }
  selectYear(year) {
    let currentViewDate = this.state.viewDate;
    // this.state.viewDate = moment(currentViewDate).year(year).format('YYYY-MM-DD');

    // this.state.selectMode = 'month';
    this.updateState({
      selectMode: 'month',
      viewDate: (0, _moment.default)(currentViewDate).year(year).format('YYYY-MM-DD')
    }, this.triggerOnChangeMode);
  }
  getYearModeRangeArr(currentViewDate) {
    currentViewDate = currentViewDate || this.state.viewDate;
    let flagYearNum = (0, _moment.default)(currentViewDate).year();
    let blockStartYearNum = flagYearNum - 6;
    let yearArr = [];
    for (let i = 0; i < 12; i++) {
      yearArr.push(blockStartYearNum + i);
    }
    console.log("yearArr");
    console.log(yearArr);
    return yearArr;
  }
  generateYearPiecesMatrix() {
    let selectedDate = this.state.selectedDate;
    // let currentViewDate = this.state.viewDate;
    // let flagYearNum = moment(currentViewDate).year();

    let yearArr = this.state.yearRangeArr || [];
    let yearMatrix = (0, _utils.ArrToMatrix)(yearArr, 4);
    return yearMatrix.map((row, idx) => /*#__PURE__*/_react.default.createElement("div", {
      className: "cc-calendar-date-month-row",
      key: idx
    }, row.map((year, idx) => /*#__PURE__*/_react.default.createElement("span", {
      key: idx,
      className: 'cc-calendar-date-month-piece' + ((0, _moment.default)(selectedDate).year() === year ? ' selected' : ''),
      onClick: () => this.selectYear(year)
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "month-label-wrap"
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "month-label"
    }, year))))));
  }
  generateFooter() {
    return this.state.withTodayBtn ? /*#__PURE__*/_react.default.createElement("div", {
      className: "cc-calendar-footer"
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "cc-calendar-today-btn",
      onClick: () => this.selectDate((0, _moment.default)().format('YYYY-MM-DD'))
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "TODAY"))) : null;
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "cc-calendar",
      style: this.props.style
    }, this.generateHeader(), this.state.selectMode === 'day' && /*#__PURE__*/_react.default.createElement("div", {
      className: "cc-calendar-day-container"
    }, this.generateWeeklyHeader(), this.generateWeeklyRows()), this.state.selectMode === 'month' && /*#__PURE__*/_react.default.createElement("div", {
      className: "cc-calendar-month-container"
    }, this.generateMonthPiecesMatrix()), this.state.selectMode === 'year' && /*#__PURE__*/_react.default.createElement("div", {
      className: "cc-calendar-year-container"
    }, this.generateYearPiecesMatrix()), this.generateFooter());
  }
  triggerOnChange() {
    console.log(' Calendar Send -> ', this.state.selectedDate);
    this.triggerOnNav();
    this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(this.state.selectedDate);
  }
  triggerOnChangeMode() {
    this.props.onChangeMode && typeof this.props.onChangeMode === 'function' && this.props.onChangeMode(this.state.selectMode);
  }
  triggerOnNav() {
    this.props.onNav && typeof this.props.onNav === 'function' && this.props.onNav(this.state.viewDate);
  }
}
Calendar.propTypes = propTypes;
var _default = exports.default = Calendar;
//# sourceMappingURL=index.js.map