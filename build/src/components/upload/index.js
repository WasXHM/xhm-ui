"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireWildcard(require("react"));
var _button = _interopRequireDefault(require("./../button"));
var _propTypes = _interopRequireDefault(require("prop-types"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const propTypes = {
  placeholder: _propTypes.default.string,
  url: _propTypes.default.string,
  sizeLimit: _propTypes.default.number,
  extsLimit: _propTypes.default.arrayOf(_propTypes.default.string),
  onChange: _propTypes.default.func,
  onSuccess: _propTypes.default.func,
  onFail: _propTypes.default.func
};
const UploadStatusMap = {
  'INVALID': 'INVALID',
  'START': 'START',
  'INPROGRESS': 'INPROGRESS',
  'SUCCESS': 'SUCCESS',
  'FAILED': 'FAILED'
};
class Upload extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {
      url: props.url,
      status: '',
      statusMessage: '',
      loading: false
    };
    this.state.placeholder = this.props.placeholder || '上传文件';
    this.uploadIpt = null;
    this.clickIpt = this.clickIpt.bind(this);
    this.iptOnChange = this.iptOnChange.bind(this);
  }
  clickIpt() {
    this.uploadIpt && this.uploadIpt.click();
  }
  iptOnChange(e) {
    this.updateState();
  }
  updateState() {
    let statusInfo = this.checkFileStatus();
    this.setState(statusInfo, () => {
      this.triggerOnChange();
      if (this.state.status === UploadStatusMap.START) {
        this.submitUpload();
      }
    });
  }
  checkFileStatus() {
    let file = this.uploadIpt.files[0];
    let filePath = this.uploadIpt.value;
    if (file && filePath) {
      if (this.props.sizeLimit !== null && this.props.sizeLimit !== undefined) {
        if (file.size > this.props.sizeLimit * 1000) {
          return {
            status: UploadStatusMap.INVALID,
            statusMessage: '文件大小超过' + this.props.sizeLimit + 'M'
          };
        }
      }
      if (this.props.extsLimit !== null && this.props.extsLimit !== undefined) {
        let ext = filePath.split('.').pop();
        if (this.props.extsLimit.indexOf(ext) === -1) {
          return {
            status: UploadStatusMap.INVALID,
            statusMessage: '文件格式需符合' + this.props.extsLimit.join(',')
          };
        }
      }
      return {
        status: UploadStatusMap.START,
        statusMessage: '开始上传'
      };
    }
    return {
      status: '',
      statusMessage: ''
    };
  }
  submitUpload() {
    this.setState({
      status: 'INPROGRESS',
      statusMessage: '上传中',
      loading: true
    }, () => {
      this.triggerOnChange();
      new Promise(function (resolve, reject) {
        setTimeout(function () {
          resolve({
            data: 'XAHKFHAUFEKAFHUEAKF'
          });
        }, 2000);
      }).then(response => {
        this.setState({
          status: 'SUCCESS',
          statusMessage: '上传成功',
          loading: false
        }, () => {
          this.triggerOnChange();
        });
      });
    });
  }
  render() {
    return /*#__PURE__*/_react.default.createElement(_button.default, (0, _extends2.default)({}, this.props, {
      onClick: this.clickIpt,
      icon: "order-upload",
      loading: this.state.loading
    }), "\u4E0A\u4F20\u6587\u4EF6", /*#__PURE__*/_react.default.createElement("span", {
      style: {
        'display': 'none'
      }
    }, /*#__PURE__*/_react.default.createElement("input", {
      ref: element => this.uploadIpt = element,
      type: "file",
      name: "dataFile",
      defaultValue: "",
      onChange: this.iptOnChange
    })));
  }
  triggerOnChange(statusInfo) {
    statusInfo = statusInfo || {
      status: this.state.status,
      statusMessage: this.state.statusMessage
    };
    this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(statusInfo);
  }
}
Upload.propTypes = propTypes;
var _default = exports.default = Upload;
//# sourceMappingURL=index.js.map