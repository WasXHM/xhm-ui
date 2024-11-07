"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.ThemeRollerWrapper = exports.ThemeRollerContainer = void 0;
var _react = _interopRequireWildcard(require("react"));
var _rollerMap = _interopRequireDefault(require("./../assets/theme/default/rollerMap"));
var _dynamicCSSGenerater = _interopRequireDefault(require("./dynamicCSSGenerater"));
var _observerService = _interopRequireDefault(require("./../core/observerService"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
var _default = exports.default = themeRoller;
//# sourceMappingURL=themeRoller.js.map