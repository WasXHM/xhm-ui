"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("./../../utils");
var _index = _interopRequireDefault(require("./index.core"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
class Table extends _index.default {
  constructor(props) {
    super(props);
  }

  /** RENDER METHODS **/

  renderOperations(column, idx) {
    // return column.name || column.title;
    return this.renderSort(column, idx);
  }
  renderSort(column, idx) {
    let columnSortEnable = column && column.sort && column.sort.enable !== false;
    if (!columnSortEnable) {
      return null;
    }
    let onChange = function (direction) {
      this.triggerSortChange(column, direction);
    }.bind(this);
    return /*#__PURE__*/_react.default.createElement(ColumnSort, {
      key: idx,
      direction: column.sort.direction,
      onChange: onChange
    });
  }
  triggerSortChange(targetColumn, direction) {
    this.props.columns.map(column => column.sort && (column.sort.direction = null));
    // this.state.columns.find()
    targetColumn.sort.direction = direction;
    if (targetColumn.sort.onChange && typeof targetColumn.sort.onChange === 'function') {
      targetColumn.sort.onChange(direction);
    } else {
      this.defaultChangeDirection(targetColumn, direction);
    }
  }
  defaultChangeDirection(targetColumn, direction) {
    if (direction == 'asc' || direction == 'desc') {
      this.state.dataSource.forEach((data, idx) => {
        data.originalSortSeq = data.originalSortSeq == undefined || data.originalSortSeq == null ? idx : data.originalSortSeq;
      });
    }
    if (direction == 'asc') {
      this.state.dataSource.sort(function (l, r) {
        return l[targetColumn.key] - r[targetColumn.key];
      });
    } else if (direction == 'desc') {
      this.state.dataSource.sort(function (l, r) {
        return r[targetColumn.key] - l[targetColumn.key];
      });
    } else {
      this.state.dataSource.sort(function (l, r) {
        return l.originalSortSeq - r.originalSortSeq;
      });
      this.state.dataSource.forEach((data, idx) => {
        data.originalSortSeq = null;
      });
    }
    // this.state.dataSource.sort(function () {})
    this.setState({
      dataSource: this.state.dataSource
    });
  }
}
const propTypes = {
  direction: _propTypes.default.string,
  onChange: _propTypes.default.func
};
class ColumnSort extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.direction = this.props.direction || null;
    this.setDirection = this.setDirection.bind(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      let newDirection = newProps.direction;
      if (this.state.direction !== newDirection) {
        // this.state.direction = newDirection;
        this.setState({
          direction: this.state.direction
        });
      }
    }
  }
  setDirection() {
    let prevDirection = this.state.direction;
    let direction;
    switch (prevDirection) {
      case 'asc':
        direction = 'desc';
        break;
      case 'desc':
        direction = null;
        break;
      default:
        direction = 'asc';
        break;
    }
    this.setState({
      direction: direction
    }, () => {
      this.triggerOnChange();
    });
  }
  triggerOnChange() {
    this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(this.state.direction);
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("span", {
      className: (0, _utils.classes)({
        'xhm-column-sort-container': true,
        asc: this.state.direction === 'asc',
        desc: this.state.direction === 'desc'
      }),
      onClick: this.setDirection
    }, /*#__PURE__*/_react.default.createElement("i", {
      className: "iconfont cuicon-sortup asc"
    }), /*#__PURE__*/_react.default.createElement("i", {
      className: "iconfont cuicon-sortdown desc"
    }));
  }
}
ColumnSort.propTypes = propTypes;
var _default = exports.default = Table;
//# sourceMappingURL=sort.js.map