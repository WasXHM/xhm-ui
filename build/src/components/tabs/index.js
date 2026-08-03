"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("./../../utils");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const propTypes = {
  activeTabId: _propTypes.default.oneOfType([_propTypes.default.string, _propTypes.default.number]).isRequired,
  onChange: _propTypes.default.func,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]).isRequired
};
class TabsRoot extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTabId: this.props.activeTabId
    };
  }

  // manageTabInfos () {
  //     var contentedCpList = getMatchedChildren(this.props.children, childEle => childEle.type && childEle.type === TabContent);
  //
  // }

  tabsActive(e, activeId) {
    this.setState({
      activeTabId: activeId
    }, () => {
      this.triggerOnChange();
    });
  }
  triggerOnChange() {
    this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(this.state.activeTabId);
  }
  manageTabContentComponents() {
    let contentedCpList = (0, _utils.getMatchedChildren)(this.props.children, childEle => childEle.type && childEle.type === TabContent);
    let tabInfos = contentedCpList.map(cp => ({
      title: cp.props.title,
      id: cp.props.id,
      component: cp
    }));
    let activeTabId = this.state.activeTabId || tabInfos && tabInfos[0] && tabInfos[0].id;
    return {
      titles: tabInfos.map(info => /*#__PURE__*/_react.default.createElement("div", {
        key: info.id,
        className: (0, _utils.classes)({
          'tabs-nav-title': true,
          active: activeTabId === info.id
        }),
        onClick: e => this.tabsActive(e, info.id)
      }, info.title)),
      contents: tabInfos.map(info => /*#__PURE__*/_react.default.createElement("div", {
        key: info.id,
        className: (0, _utils.classes)({
          'tabs-content-wrapper': true,
          active: activeTabId === info.id
        })
      }, info.component))
    };
  }
  render() {
    let {
      style,
      className
    } = this.props || {};
    let childrensCp = this.manageTabContentComponents();
    return /*#__PURE__*/_react.default.createElement("div", {
      className: (0, _utils.classes)({
        "xhm-tabs": true,
        [className]: className
      }),
      style: style
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "tabs-nav"
    }, childrensCp.titles), /*#__PURE__*/_react.default.createElement("div", {
      className: "tabs-tab"
    }, childrensCp.contents));
  }
}
TabsRoot.propTypes = propTypes;
const contentPropTypes = {
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]).isRequired
};
class TabContent extends _react.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "tabs-content"
    }, this.props.children);
  }
}
TabContent.propTypes = contentPropTypes;
TabsRoot.TabContent = TabContent;
const Tabs = TabsRoot;
var _default = exports.default = Tabs;
//# sourceMappingURL=index.js.map