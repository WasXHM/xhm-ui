"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _moment = _interopRequireDefault(require("moment"));
var _index = _interopRequireDefault(require("./index.range"));
var _utils = _interopRequireDefault(require("./../../utils"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const classes = _utils.default.classes;
const DefaultCalendarCount = 2;
const propTypes = {
  count: _propTypes.default.number,
  value: _propTypes.default.arrayOf(_propTypes.default.string),
  onChange: _propTypes.default.func
};
class CalendarGroup extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    // this.state.calendarVisible = !!this.props.calendarVisible;
    this.state.count = this.props.count;
    this.state.calendarDataArr = this.generateCalendarDataArr();
    this.state.value = this.props.value || [];
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      let newState = null;
      if (newProps.count !== this.state.count) {
        newState = newState || {};
        newState.count = newProps.count;
        newState.calendarDataArr = this.generateCalendarDataArr(newProps.count);
        // this.setState({
        //     count: newProps.count
        //     calendarDataArr: this.generateCalendarDataArr(newProps.count)
        // });
      }
      if (newProps.value !== this.props.value) {
        newState = newState || {};
        newState.value = newProps.value;
        // this.setState({ value: newProps.value });
      }
      newState && this.setState(newState);
    }
  }
  generateCalendarDataArr(newCount) {
    let count = newCount;
    if (!count) {
      count = this.state.count !== null && this.state.count !== undefined ? this.state.count : DefaultCalendarCount; // TODO: Got From Props
    }
    let dataArr = [];
    for (let i = 0; i < count; i++) {
      let viewDate = (0, _moment.default)().add(i, 'months').format('YYYY-MM-DD');
      dataArr.push({
        key: viewDate,
        index: i,
        first: i === 0,
        last: i === count - 1,
        value: null,
        viewDate: viewDate,
        onNavChange: function (index, self) {
          return function (viewDate) {
            this.changeCalendarViewDate(viewDate, index);
          }.bind(self);
        }(i, this),
        onSelectChange: function (index, self) {
          return function (value) {
            this.selectRangeDate(value, index);
          }.bind(self);
        }(i, this),
        onHoverChange: function (index, self) {
          return function (value) {
            this.changeHoverRange(value, index);
          }.bind(self);
        }(i, this)
      });
    }
    return dataArr;
  }
  changeCalendarViewDate(viewDate, calendarIndex) {
    let calendarDataArr = this.state.calendarDataArr;
    for (let i = 0; i < this.state.calendarDataArr.length; i++) {
      calendarDataArr[i].viewDate = (0, _moment.default)(viewDate).add(i - calendarIndex, 'months').format('YYYY-MM-DD');
    }
    // console.log(this.state);
    this.setState({
      calendarDataArr: calendarDataArr
    });
  }
  selectRangeDate(selectedDateRange) {
    let value = selectedDateRange;
    this.setState({
      value: value
    }, () => {
      this.triggerOnChange();
    });
  }
  changeHoverRange(value) {
    this.setState({
      hoverSelectedStartDate: value[0],
      hoverSelectedEndDate: value[1]
    });
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-date-range"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-calendars-container"
    }, this.state.calendarDataArr.map(data => /*#__PURE__*/_react.default.createElement("div", {
      key: data.key,
      className: classes({
        'calendar-item-wrap': true,
        first: data.first,
        last: data.last
      })
    }, /*#__PURE__*/_react.default.createElement(_index.default, {
      first: data.first,
      last: data.last,
      weekRowCount: 6,
      value: this.state.value,
      hoverSelectedStartDate: this.state.hoverSelectedStartDate,
      hoverSelectedEndDate: this.state.hoverSelectedEndDate,
      viewDate: data.viewDate,
      onNav: data.onNavChange,
      onChange: data.onSelectChange,
      onHoverChange: data.onHoverChange,
      style: {
        width: '244px'
      }
    })))));
  }
  triggerOnChange() {
    this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(this.state.value);
  }
}
CalendarGroup.propTypes = propTypes;
var _default = exports.default = CalendarGroup;
//# sourceMappingURL=index.group.js.map