"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _superSelect = _interopRequireDefault(require("./../select/super-select"));
var _translate = _interopRequireDefault(require("./../translate"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
// ##### PROPS
//
// |  参数   | 说明  | 类型 | (可选)值(示例) |
// |  ----  | ----  | ---- | ---- |
// | total | 总条目数 | Number | 必填 |
// | pageSize  | 每页条目书 | Number | 必填 |
// | pageIndex | 当前页码 | Number | 非必填, 最小值“1” |
// | onChange | 分页改变回调 | Function | 接受两个参数， 分别是 pageIndex, pageSize。 示例： function (pageIndex, pageSize) {} |
// | disabled | 不可用状态 | Boolen | 默认 false |

const PageSizeOptions = [5, 10, 30, 50, 100];
const propTypes = {
  total: _propTypes.default.number,
  pageIndex: _propTypes.default.number,
  pageSize: _propTypes.default.number,
  onChange: _propTypes.default.func,
  disabled: _propTypes.default.bool
};
class Pagination extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {};
    this.state.pageIndex = this.props.pageIndex || 1;
    this.state.pageSize = this.props.pageSize || 10;
    this.pageSizeChangeHandler = this.pageSizeChangeHandler.bind(this);
    this.onPaginationChange = this.onPaginationChange.bind(this);
  }
  UNSAFE_componentWillReceiveProps(newProps) {
    if (newProps) {
      if (newProps.total !== this.props.total) {
        this.setState({
          total: newProps.total
        });
      }
      if (newProps.pageIndex !== null && newProps.pageIndex !== undefined) {
        if (newProps.pageIndex !== this.state.pageIndex) {
          // this.state.pageIndex = newProps.pageIndex;
          this.setState({
            pageIndex: newProps.pageIndex
          });
        }
      }
      if (newProps.pageSize !== null && newProps.pageSize !== undefined) {
        if (newProps.pageSize !== this.state.pageSize) {
          this.setState({
            pageSize: newProps.pageSize
          });
        }
      }
    }
  }
  refreshPages(pageSize, total) {
    total = total || this.props.total;
    if (!total) {
      return [];
    }

    // 重新计算最大页面数
    let limit = pageSize || this.state.pageSize;
    const maxPage = Math.ceil(total / limit);
    let pagesArr = Array(maxPage).fill(1);
    let pagesArrNum = [];
    pagesArr.map((item, index) => {
      pagesArrNum.push(index + 1);
    });

    // this.state.pagesArrNum = pagesArrNum;
    return pagesArrNum;
  }
  triggerOnPaginate() {
    // debugger;
    this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange({
      pageIndex: this.state.pageIndex,
      pageSize: this.state.pageSize
    });
  }
  hasNext() {
    return this.state.pageIndex * this.state.pageSize < this.props.total;
  }
  hasPrevious() {
    return this.state.pageIndex > 1;
  }
  // max() {
  //     return this.hasNext() ? this.state.pageIndex * this.state.pageSize : this.props.total;
  // }
  //
  // min() {
  //     return this.isPositive(this.props.total) ? this.state.pageIndex * this.state.pageSize - this.state.pageSize + 1 : 0;
  // }
  //
  // isPositive(number) {
  //     return parseInt(number, 10) > 0;
  // }
  onPaginationChange(pageIndex) {
    this.setState({
      pageIndex: pageIndex
    }, () => {
      this.triggerOnPaginate();
    });
  }
  // pages() {
  //   return this.isPositive(this.props.total) ? Math.ceil(this.props.total / (this.isPositive(this.props.limit) ? this.props.limit : 1)) : 1;
  // }
  previous() {
    if (!this.hasPrevious()) {
      return;
    }
    this.setState({
      pageIndex: this.state.pageIndex - 1
    }, () => {
      this.triggerOnPaginate();
    });
  }
  next() {
    if (!this.hasNext()) {
      return;
    }
    let pageIndex = this.state.pageIndex + 1;
    this.setState({
      pageIndex: pageIndex
    }, () => {
      this.triggerOnPaginate();
    });
  }
  pageSizeChangeHandler(pageSize) {
    this.setState({
      pageSize: pageSize,
      pageIndex: 1
    }, () => {
      this.triggerOnPaginate();
    });
  }
  render() {
    let pagesArrNum = this.refreshPages();
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-pagination"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "total-current"
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "TOTAL_OF"), " ", this.props.total || '0', " ", /*#__PURE__*/_react.default.createElement(_translate.default, null, "UNIT_RECORDS"), "\uFF0C", /*#__PURE__*/_react.default.createElement(_translate.default, null, "CURRENT_RECORDS"), " ", this.props.total ? this.state.pageIndex * this.state.pageSize - this.state.pageSize + 1 : 0, "-", Math.min(this.state.pageIndex * this.state.pageSize, this.props.total)), this.props.total && /*#__PURE__*/_react.default.createElement("div", {
      className: "pagination-wrap"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "custom-select-icon"
    }, /*#__PURE__*/_react.default.createElement(_superSelect.default, {
      value: this.state.pageSize,
      options: PageSizeOptions,
      popupClassName: "pagination",
      onChange: this.pageSizeChangeHandler,
      suffixIcon: () => {
        return /*#__PURE__*/_react.default.createElement("i", {
          className: "icon-drop iconfont cuicon-expand"
        });
      }
    })), /*#__PURE__*/_react.default.createElement("span", {
      className: "terms-of-page"
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "EACH_PAGE_COUNT")), /*#__PURE__*/_react.default.createElement("div", {
      className: "md-icon-button",
      onClick: () => this.previous()
    }, /*#__PURE__*/_react.default.createElement("i", {
      className: "iconfont cuicon-arrow-left"
    })), /*#__PURE__*/_react.default.createElement("div", {
      className: "custom-select-icon page-size"
    }, /*#__PURE__*/_react.default.createElement(_superSelect.default, {
      value: this.state.pageIndex,
      options: pagesArrNum,
      popupClassName: "pagination",
      onChange: this.onPaginationChange,
      suffixIcon: () => {
        return /*#__PURE__*/_react.default.createElement("i", {
          className: "icon-drop iconfont cuicon-expand"
        });
      }
    })), /*#__PURE__*/_react.default.createElement("div", {
      className: "md-icon-button",
      onClick: () => this.next()
    }, /*#__PURE__*/_react.default.createElement("i", {
      className: "iconfont cuicon-arrow-right1"
    }))));
  }
}
Pagination.propTypes = propTypes;
var _default = exports.default = Pagination;
//# sourceMappingURL=index.js.map