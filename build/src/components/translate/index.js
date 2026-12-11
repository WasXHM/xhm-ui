"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _translate = _interopRequireDefault(require("./../../core/translate"));
var _observerComponent = _interopRequireDefault(require("./../../core/observerComponent"));
var _utils = require("./../../utils");
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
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
    _translate.default.unBindChanged(this.langChangedFunc);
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
TransWrapper.propTypes = {
  children: _propTypes.default.node
};
//# sourceMappingURL=index.js.map