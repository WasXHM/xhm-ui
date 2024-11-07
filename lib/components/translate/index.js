"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _translate = _interopRequireDefault(require("./../../core/translate"));
var _observerComponent = _interopRequireDefault(require("./../../core/observerComponent"));
var _utils = require("./../../utils");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
// import { translate, getCurrentLang, setTranslateLang } from './../utils';

class TransWrapper extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {
      currentLang: _translate.default.getLang()
    };
  }
  componentDidMount() {
    this.langChangedFunc = function () {
      this.setState({
        currentLang: _translate.default.getLang()
      });
    }.bind(this);
    _translate.default.bindChanged(this.langChangedFunc);
  }
  componentWillUnmount() {
    _translate.default.bindChanged(this.langChangedFunc);
  }
  translateChildren() {
    function dealWithChildEle(childEle) {
      if (typeof childEle === 'string') {
        return _translate.default.get(childEle);
      } else {
        if (childEle.props && childEle.props.children) {
          return /*#__PURE__*/_react.default.cloneElement(childEle, Object.assign({}, childEle.props), dealWithChildren(childEle.props.children));
        }
        return childEle;
      }
    }
    function dealWithChildren(children) {
      if (children) {
        if (Array.isArray(children)) {
          return _react.default.Children.map(children, (childEle, idx) => {
            return childEle && dealWithChildEle(childEle);
          });
        } else {
          let childEle = children;
          return childEle && dealWithChildEle(childEle);
        }
      }
    }
    return dealWithChildren(this.props.children);
  }
  render() {
    let children = this.translateChildren() || null;
    return children;
  }
}
exports.default = TransWrapper;
//# sourceMappingURL=index.js.map