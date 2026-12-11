"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.ThemeRollerWrapper = exports.ThemeRollerContainer = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _rollerMap = _interopRequireDefault(require("./../assets/theme/default/rollerMap"));
var _dynamicCSSGenerater = _interopRequireDefault(require("./dynamicCSSGenerater"));
var _observerService = _interopRequireDefault(require("./../core/observerService"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
// export const ThemeRoller =
// import roller from './../assets/theme/roller';

const THEMECHANGED = 'THENECHANGED';
class ThemeRoller extends _observerService.default {
  constructor() {
    super();
    this.init();
  }
  init() {
    this.ccAntDynamicCSSGenerater = new _dynamicCSSGenerater.default('CCANT_THEME', _rollerMap.default);
    this.customThemeDynamicCSSGenerater = new _dynamicCSSGenerater.default('CUSTOM_APP_THEME', {});
  }
  deploy(config, customRollerStylesMap) {
    this.ccAntDynamicCSSGenerater.deploy(config);
    this.customThemeDynamicCSSGenerater.deploy(config, customRollerStylesMap);
    this.config = this.customThemeDynamicCSSGenerater.config;
    this.triggerEvent(THEMECHANGED);
  }
  addCssRule(cssName, styles) {
    return this.customThemeDynamicCSSGenerater.append(cssName, styles);
  }
  getConfig(key) {
    if (key !== undefined && key !== null) {
      return this.config && this.config[key];
    }
    return this.config;
  }
}
const themeRoller = new ThemeRoller();
const ThemeRollerContainer = function (PureComponent) {
  return class ThemeRollerComponent extends _react.Component {
    constructor(props) {
      super(props);
      this.state = {
        currentTheme: themeRoller.getConfig()
      };
      this.themeChangeCallback = function () {
        this.setState({
          currentTheme: themeRoller.getConfig()
        });
      }.bind(this);
      themeRoller.bindEvent(THEMECHANGED, this.themeChangeCallback);
    }
    componentWillUnmount() {
      themeRoller.unbindEvent(THEMECHANGED, this.themeChangeCallback);
    }
    render() {
      return /*#__PURE__*/_react.default.createElement(PureComponent, this.props);
    }
  };
};

// export const ThemeRollerWrapper = ThemeRollerContainer(function (props) { return <>{props.children}</>; });
exports.ThemeRollerContainer = ThemeRollerContainer;
class ThemeRollerWrapper extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {
      currentTheme: themeRoller.getConfig(),
      forceUpdateFlag: false
    };
    this.themeChangeCallback = function () {
      this.setState({
        currentTheme: themeRoller.getConfig(),
        forceUpdateFlag: true
      });
      setTimeout(() => this.setState({
        forceUpdateFlag: false
      }), 1);
    }.bind(this);
    themeRoller.bindEvent(THEMECHANGED, this.themeChangeCallback);
  }
  componentWillUnmount() {
    themeRoller.unbindEvent(THEMECHANGED, this.themeChangeCallback);
  }
  render() {
    return _react.default.Children.map(this.props.children, (childEle, idx) => {
      return childEle && /*#__PURE__*/_react.default.cloneElement(childEle, childEle.props);
    });
  }
}
exports.ThemeRollerWrapper = ThemeRollerWrapper;
ThemeRollerWrapper.propTypes = {
  children: _propTypes.default.node
};
var _default = exports.default = themeRoller;
//# sourceMappingURL=themeRoller.js.map