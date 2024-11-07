"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _moment = _interopRequireDefault(require("moment"));
var _utils = require("./utils");
// import { campaignResponse } from './mockData';

/*
    options: {
        firstWeekDay: 0, // 按月显示 矩阵第一列星期数 默认 0-星期天
        monthlyBlockRows: 5, // 按月显示 矩阵行数 默认 5 行， 最小 5 行
        mode: 'Month', // 模式， 'Month'-月; 'Week'-周; 'Day'-天
    }

*/
class CalendarDataExportService {
  constructor(options) {
    this.monthSimpleLabelArr = _utils.MonthSimpleLabelArr || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    this.monthCompleteLabelArr = _utils.MonthCompleteLabelArr || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    // this.weekDaySimpleLabelArr = WeekDaySimpleLabelArr || [ 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat' ];
    this.weekDaySimpleLabelArr = _utils.WeekDaySimpleLabelArr || ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    this.weekDayTinyLabelArr = _utils.WeekDayTinyLabelArr || ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    // [
    //     '日',
    //     '一',
    //     '二',
    //     '三',
    //     '四',
    //     '五',
    //     '六'
    // ];

    options = options || {};
    this.options = options;
    this.firstWeekDay = this.options.firstWeekDay || 0; // 0-Sun ; 1-Mon

    this.monthlyBlockRows = Math.max(this.options.monthlyBlockRows || 5, 5);
  }
  getCurrentDateNum(targetDate) {
    return (0, _utils.getCurrentDateNum)(targetDate);
  }
  getMonthlyBlockDateRange(monthNum, yearNum) {
    let startDateMoment = (0, _utils.getMonthFirstDayMoment)(monthNum, yearNum);
    let startWeekDay = this.getCurrentDateNum(startDateMoment).w;
    let diffStart = this.firstWeekDay - startWeekDay;
    let monthlyBlockStartDate = startDateMoment.add(diffStart, 'days');
    let monthlyBlockEndDate = (0, _moment.default)(monthlyBlockStartDate).add(7 * this.monthlyBlockRows - 1, 'days');
    return {
      start: monthlyBlockStartDate,
      end: monthlyBlockEndDate
    };
    // return { start: monthlyBlockStartDate.format(), end: monthlyBlockEndDate.format() };
  }

  // 获取当月方格框日期列表
  getMonthlyBlockDays(monthNum, yearNum, weekRowCounts) {
    let range = (0, _utils.getMonthlyBlockDays)(monthNum, yearNum, weekRowCounts);
    let startDayMoment = range.start;
    let endDayMoment = range.end;
    let days = [startDayMoment.format('YYYY-MM-DD')];
    // let daysEnd = [range.end.format('YYYY-MM-DD')];
    let daysDiff = parseInt(endDayMoment.diff(startDayMoment) / 1000 / 3600 / 24);
    for (let i = 1; i < daysDiff + 1; i++) {
      days.push(startDayMoment.add(1, 'days').format('YYYY-MM-DD'));
    }
    return days;
  }

  // 获取当月方格框日期 按 星期切分 的矩阵
  getMonthlyBlockWeekDaysRows(monthNum, yearNum, weekRowCounts) {
    return (0, _utils.ArrToMatrix)(this.getMonthlyBlockDays(monthNum, yearNum, weekRowCounts), 7);
  }
  getWeeklyRowDays(weekNum, yearNum) {
    let range = (0, _utils.getWeeklyRowDateRange)(weekNum, yearNum);
    let startDayMoment = (0, _moment.default)(range.start).add(this.firstWeekDay, 'days');
    let days = [startDayMoment.format('YYYY-MM-DD')];
    for (let i = 1; i < 7; i++) {
      days.push(startDayMoment.add(1, 'days').format('YYYY-MM-DD'));
    }
    return days;
  }
  getMonthlyWeekLabels() {
    let weekDaySimpleLabelArr = [].concat(this.weekDaySimpleLabelArr);
    let offsetArr = weekDaySimpleLabelArr.splice(0, this.firstWeekDay);
    return weekDaySimpleLabelArr.concat(offsetArr || []);
  }
  getDailyHourRows() {
    let hourCount = 24;
    let rows = [];
    for (let i = 0; i < hourCount; i++) {
      rows.push({
        hourNum: i,
        hourTimeLabel: (0, _utils.NumLenghtFormat)(i, 2) + ':00'
      });
    }
    return rows;
  }
}
exports.default = CalendarDataExportService;
//# sourceMappingURL=service.js.map