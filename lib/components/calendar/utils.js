"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.WeekDayTinyLabelArr = exports.WeekDaySimpleLabelArr = exports.WeekDayCompleteLabelArr = exports.RegionDateBetween = exports.NumLenghtFormat = exports.NotCurrentMonth = exports.MonthSimpleZHCNLabelArr = exports.MonthSimpleLabelArr = exports.MonthCompleteLabelArr = exports.IsToday = exports.GetDayCountBetween = exports.DateStrComplete = exports.ArrToMatrix = void 0;
exports.formatDateStr = formatDateStr;
exports.getCurrentDateNum = getCurrentDateNum;
exports.getCurrentWeekNum = getCurrentWeekNum;
exports.getMonthFirstDayMoment = getMonthFirstDayMoment;
exports.getMonthLastDayMoment = getMonthLastDayMoment;
exports.getMonthlyBlockDays = getMonthlyBlockDays;
exports.getWeeklyRowDateRange = getWeeklyRowDateRange;
var _moment = _interopRequireDefault(require("moment"));
const MonthSimpleLabelArr = exports.MonthSimpleLabelArr = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MonthSimpleZHCNLabelArr = exports.MonthSimpleZHCNLabelArr = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
const MonthCompleteLabelArr = exports.MonthCompleteLabelArr = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WeekDaySimpleLabelArr = exports.WeekDaySimpleLabelArr = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WeekDayCompleteLabelArr = exports.WeekDayCompleteLabelArr = ['Sunday', 'Monday', 'Tuesday', 'Wensday', 'Thuaday', 'Friday', 'Sataday'];
const WeekDayTinyLabelArr = exports.WeekDayTinyLabelArr = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const NumLenghtFormat = function (num, formatLenght) {
  let maxNumLimit = 1;
  for (let i = 0; i < formatLenght; i++) {
    maxNumLimit = maxNumLimit * 10;
  }
  if (num >= maxNumLimit) {
    return num.toString();
  }
  return (maxNumLimit + num).toString().substr(1);
};

// moment().weekday() // 0: Sun, Mon: 1, ..., Fir: 5
exports.NumLenghtFormat = NumLenghtFormat;
function formatDateStr(y, m, d) {
  let arr = [];
  y && arr.push(NumLenghtFormat(y, 4));
  m && arr.push(NumLenghtFormat(m, 2));
  d && arr.push(NumLenghtFormat(d, 2));
  return arr.join('-');
}

// 获取目标日期 数字标识 { y: 2020, m: 1, w: 5, d: 17 } //
function getCurrentDateNum(target) {
  let m = target ? (0, _moment.default)(target) : (0, _moment.default)();
  return {
    y: m.year(),
    m: m.month() + 1,
    w: m.day(),
    d: m.date(),
    wNo: m.weeks() // 当年第几星期
  };
}

// 获取当前年月第一天
function getMonthFirstDayMoment(monthNum, yearNum) {
  let currentDateNums = null;
  if (!monthNum || !yearNum) {
    currentDateNums = getCurrentDateNum();
  }
  monthNum = monthNum || currentDateNums.m;
  yearNum = yearNum || currentDateNums.y;

  // var monthFirstDayMoment = moment(formatDateStr(yearNum, monthNum, '01'));

  return (0, _moment.default)(formatDateStr(yearNum, monthNum)).startOf('month');
}

// 获取当前年月最后一天
function getMonthLastDayMoment(monthNum, yearNum) {
  let currentDateNums = null;
  if (!monthNum || !yearNum) {
    currentDateNums = getCurrentDateNum();
  }
  monthNum = monthNum || currentDateNums.m;
  yearNum = yearNum || currentDateNums.y;

  // var monthFirstDayMoment = moment(formatDateStr(yearNum, monthNum, '01'));

  return (0, _moment.default)(formatDateStr(yearNum, monthNum)).endOf('month');
}
function getMonthlyBlockDays(monthNum, yearNum, fixedRowCouts) {
  let startDateMoment = getMonthFirstDayMoment(monthNum, yearNum);
  let startWeekDay = getCurrentDateNum(startDateMoment).w;
  let diffStart = 0 - startWeekDay;
  let monthlyBlockStartDate = startDateMoment.add(diffStart, 'days');
  let monthlyBlockEndDate = null;
  if (!fixedRowCouts) {
    let endDateMoment = getMonthLastDayMoment(monthNum, yearNum);
    let endWeekDay = getCurrentDateNum(endDateMoment).w;
    let diffEnd = 6 - endWeekDay;
    monthlyBlockEndDate = endDateMoment.add(diffEnd, 'days');
  } else {
    monthlyBlockEndDate = (0, _moment.default)(monthlyBlockStartDate).add(7 * fixedRowCouts - 1, 'days');
  }

  // return { monthlyBlockStartDate, monthlyBlockEndDate };
  return {
    start: monthlyBlockStartDate,
    end: monthlyBlockEndDate
  };
}
function getCurrentWeekNum(targetDate) {
  return (targetDate ? (0, _moment.default)(targetDate) : (0, _moment.default)()).weeks();
}
function getWeeklyRowDateRange(weekNum, yearNum) {
  // 当年星期序号 最小为 1
  weekNum !== null && weekNum !== undefined && (weekNum = Math.max(1, weekNum));
  let currentMoment = yearNum ? (0, _moment.default)(formatDateStr(yearNum)) : (0, _moment.default)();
  let targetWeekMoment = weekNum ? currentMoment.weeks(weekNum) : currentMoment;
  let start = targetWeekMoment.startOf('week').format();
  let end = targetWeekMoment.endOf('week').format();
  return {
    start,
    end
  };
}
const ArrToMatrix = function (arr, rowLength) {
  let matrix = [];
  let copyArr = [].concat(arr);
  while (copyArr.length) {
    matrix.push(copyArr.splice(0, rowLength));
  }
  return matrix;
};
exports.ArrToMatrix = ArrToMatrix;
const IsToday = function (date) {
  return (0, _moment.default)().format('YYYY-MM-DD') === (0, _moment.default)(date).format('YYYY-MM-DD');
};
exports.IsToday = IsToday;
const RegionDateBetween = function (targetDate, startDate, endDate) {
  return (0, _moment.default)(targetDate).isBetween(startDate, endDate, null, '[]'); //true
};
exports.RegionDateBetween = RegionDateBetween;
const GetDayCountBetween = function (startDate, endDate) {
  return (0, _moment.default)(endDate).diff((0, _moment.default)(startDate)) / 24 / 60 / 60 / 1000;
};
exports.GetDayCountBetween = GetDayCountBetween;
const NotCurrentMonth = function (date, currentViewDate) {
  return (0, _moment.default)(date).format('YYYY-MM') !== (0, _moment.default)(currentViewDate).format('YYYY-MM');
};

// // 0 年份
// // 1 月份
// // 2 日期
// // 3 小时
// // 4 分钟
// // 5 秒钟
// // 6 毫秒
// const DateStrInvalidAtDay = function (dateStr) {
//     return moment(dateStr).invalidAt() == 2;
// }
exports.NotCurrentMonth = NotCurrentMonth;
const DateStrComplete = function (dateStr) {
  if (!(0, _moment.default)(dateStr).isValid()) {
    return false;
  }
  let splitArr = dateStr.split('-');
  return splitArr.length === 3 && !!splitArr[2];
};
exports.DateStrComplete = DateStrComplete;
var _default = exports.default = {
  formatDateStr,
  getCurrentDateNum,
  getMonthFirstDayMoment,
  getMonthLastDayMoment,
  getMonthlyBlockDays,
  getCurrentWeekNum,
  getWeeklyRowDateRange,
  ArrToMatrix,
  NumLenghtFormat,
  IsToday,
  NotCurrentMonth,
  RegionDateBetween,
  GetDayCountBetween,
  MonthSimpleZHCNLabelArr,
  // DateStrInvalidAtDay
  DateStrComplete
};
//# sourceMappingURL=utils.js.map