import moment from 'moment';

export const MonthSimpleLabelArr = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'June',
    'July',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec'
];
export const MonthSimpleZHCNLabelArr = [
    '一月',
    '二月',
    '三月',
    '四月',
    '五月',
    '六月',
    '七月',
    '八月',
    '九月',
    '十月',
    '十一月',
    '十二月'
];
export const MonthCompleteLabelArr = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'June',
    'July',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec'
];

export const WeekDaySimpleLabelArr = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const WeekDayCompleteLabelArr = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wensday',
    'Thuaday',
    'Friday',
    'Sataday'
];

export const WeekDayTinyLabelArr = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const NumLenghtFormat = function (num, formatLenght) {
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

export function formatDateStr(y, m, d) {
    let arr = [];
    y && arr.push(NumLenghtFormat(y, 4));
    m && arr.push(NumLenghtFormat(m, 2));
    d && arr.push(NumLenghtFormat(d, 2));
    return arr.join('-');
}

// 获取目标日期 数字标识 { y: 2020, m: 1, w: 5, d: 17 } //
export function getCurrentDateNum(target) {
    let m = target ? moment(target) : moment();

    return {
        y: m.year(),
        m: m.month() + 1,
        w: m.day(),
        d: m.date(),
        wNo: m.weeks() // 当年第几星期
    };
}

// 获取当前年月第一天
export function getMonthFirstDayMoment(monthNum, yearNum) {
    let currentDateNums = null;
    if (!monthNum || !yearNum) {
        currentDateNums = getCurrentDateNum();
    }
    monthNum = monthNum || currentDateNums.m;
    yearNum = yearNum || currentDateNums.y;

    // var monthFirstDayMoment = moment(formatDateStr(yearNum, monthNum, '01'));

    return moment(formatDateStr(yearNum, monthNum)).startOf('month');
}

// 获取当前年月最后一天
export function getMonthLastDayMoment(monthNum, yearNum) {
    let currentDateNums = null;
    if (!monthNum || !yearNum) {
        currentDateNums = getCurrentDateNum();
    }
    monthNum = monthNum || currentDateNums.m;
    yearNum = yearNum || currentDateNums.y;

    // var monthFirstDayMoment = moment(formatDateStr(yearNum, monthNum, '01'));

    return moment(formatDateStr(yearNum, monthNum)).endOf('month');
}

export function getMonthlyBlockDays(monthNum, yearNum, fixedRowCouts) {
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
        monthlyBlockEndDate = moment(monthlyBlockStartDate).add(7 * fixedRowCouts - 1, 'days');
    }

    // return { monthlyBlockStartDate, monthlyBlockEndDate };
    return { start: monthlyBlockStartDate, end: monthlyBlockEndDate };
}

export function getCurrentWeekNum(targetDate) {
    return (targetDate ? moment(targetDate) : moment()).weeks();
}

export function getWeeklyRowDateRange(weekNum, yearNum) {
    // 当年星期序号 最小为 1
    weekNum !== null && weekNum !== undefined && (weekNum = Math.max(1, weekNum));
    let currentMoment = yearNum ? moment(formatDateStr(yearNum)) : moment();
    let targetWeekMoment = weekNum ? currentMoment.weeks(weekNum) : currentMoment;

    let start = targetWeekMoment.startOf('week').format();
    let end = targetWeekMoment.endOf('week').format();

    return { start, end };
}

export const ArrToMatrix = function (arr, rowLength) {
    let matrix = [];
    let copyArr = [].concat(arr);
    while (copyArr.length) {
        matrix.push(copyArr.splice(0, rowLength));
    }
    return matrix;
};

export const IsToday = function (date) {
    return moment().format('YYYY-MM-DD') === moment(date).format('YYYY-MM-DD');
};

export const RegionDateBetween = function (targetDate, startDate, endDate) {
    return moment(targetDate).isBetween(startDate, endDate, null, '[]'); //true
};

export const GetDayCountBetween = function (startDate, endDate) {
    return moment(endDate).diff(moment(startDate)) / 24 / 60 / 60 / 1000;
};

export const NotCurrentMonth = function (date, currentViewDate) {
    return moment(date).format('YYYY-MM') !== moment(currentViewDate).format('YYYY-MM');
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

export const DateStrComplete = function (dateStr) {
    if (!moment(dateStr).isValid()) {
        return false;
    }
    let splitArr = dateStr.split('-');
    return splitArr.length === 3 && !!splitArr[2];
};

export default {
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
