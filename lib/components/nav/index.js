"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.DTItem = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireWildcard(require("react"));
var _reactRouterDom = require("react-router-dom");
var _propTypes = _interopRequireDefault(require("prop-types"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const NavSwitcher = function (props) {
  let dataSource = props.dataSource;
  let childrenFromProps = dataSource !== null && dataSource !== undefined;
  return childrenFromProps ? /*#__PURE__*/_react.default.createElement(DTNav, props) // 属性数据驱动
  : /*#__PURE__*/_react.default.createElement(CPNav, props); // 组件实例结构驱动
};
NavSwitcher.propTypes = {
  dataSource: _propTypes.default.arrayOf(_propTypes.default.object),
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node])
};

// Nav类 - 属性数据驱动
class DTNav extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {
      activeId: props.activeId
    };
    this.children = null;
    this.state.children = this.props.dataSource;
  }
  generateChildrenEles() {
    let childArr = this.state.children || [];
    return generateChildrenEles(childArr, {
      onNavItemClick: this.props.onItemClick
    });
  }
  render() {
    this.children = this.generateChildrenEles();
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-nav"
    }, this.children);
  }
}
DTNav.propTypes = {
  activeId: _propTypes.default.oneOfType([_propTypes.default.number, _propTypes.default.string]),
  dataSource: _propTypes.default.arrayOf(_propTypes.default.object),
  onItemClick: _propTypes.default.func
};
const filterVaildChildrenEles = function (children, isItem, otherProps) {
  let childrenEles = children || [];
  !Array.isArray(childrenEles) && (childrenEles = [childrenEles]);
  let vaildChildrenEles = !isItem ? childrenEles.filter(childEle => childEle.type && childEle.type === ItemSwitcher) : childrenEles.filter(childEle => childEle.type && childEle.type === SubNav);
  vaildChildrenEles = !isItem ? vaildChildrenEles : vaildChildrenEles.length > 0 ? [vaildChildrenEles[0]] : [];
  if (otherProps) {
    let newVaildChildrenEles = vaildChildrenEles.map((el, idx) => /*#__PURE__*/_react.default.cloneElement(el, Object.assign({
      key: el.key || el.props && el.props.id || idx
    }, otherProps)));
    return newVaildChildrenEles;
  }
  return vaildChildrenEles;
};
const generateChildrenEles = function (children, otherProps) {
  let childArr = children || [];
  return childArr.map((childData, idx) => /*#__PURE__*/_react.default.createElement(ItemSwitcher, (0, _extends2.default)({
    key: idx,
    name: childData.name,
    isActive: childData.isActive,
    dataSource: childData.dataSource || childData.children
  }, otherProps)));
};

// Nav类 - 组件实例结构驱动
const CPNav = function (props) {
  let children = filterVaildChildrenEles(props.children, false, {
    onNavItemClick: props.onItemClick,
    activeId: props.activeId
  });
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-nav"
  }, children);
};
CPNav.propTypes = {
  activeId: _propTypes.default.oneOfType([_propTypes.default.number, _propTypes.default.string]),
  onItemClick: _propTypes.default.func,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]).isRequired
};
const ItemSwitcher = (0, _reactRouterDom.withRouter)(function (props) {
  let dataSource = props.dataSource;
  let childrenFromProps = dataSource !== null && dataSource !== undefined;
  return childrenFromProps ? /*#__PURE__*/_react.default.createElement(DTItem, props) // 属性数据驱动
  : /*#__PURE__*/_react.default.createElement(CPItem, props); // 组件实例结构驱动
});
ItemSwitcher.propTypes = {
  dataSource: _propTypes.default.arrayOf(_propTypes.default.object),
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]).isRequired
};
class DTItem extends _react.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: this.props.name,
      isActive: this.props.isActive,
      children: this.props.dataSource
    };
    this.children = null;
  }
  render() {
    this.children = generateChildrenEles(this.state.children, {
      onNavItemClick: this.props.onNavItemClick
    });
    return /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-nav-item"
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: 'xhm-nav-item-content' + (this.state.isActive ? ' active' : '')
    }, /*#__PURE__*/_react.default.createElement("div", {
      className: "xhm-nav-item-title"
    }, this.state.name)), /*#__PURE__*/_react.default.createElement(SubNav, null, this.children));
  }
}
exports.DTItem = DTItem;
DTItem.propTypes = {
  name: _propTypes.default.string,
  isActive: _propTypes.default.bool,
  dataSource: _propTypes.default.arrayOf(_propTypes.default.object),
  onNavItemClick: _propTypes.default.func
};
const CPItem = function (props) {
  let children = filterVaildChildrenEles(props.children, true, {
    onNavItemClick: props.onNavItemClick,
    activeId: props.activeId
  });
  let clickFunc = function () {
    if (!props.disabled) {
      props.onItemClick && typeof props.onItemClick === 'function' && props.onItemClick();
      props.onNavItemClick && typeof props.onNavItemClick === 'function' && props.onNavItemClick(props);
      let hrefTarget = props.path || props.href;

      // hrefTarget && (window.location = hrefTarget);
      // hrefTarget && (window.history.go(hrefTarget))

      if (props.history && props.history.push) {
        hrefTarget && props.history.push(hrefTarget);
      } else {
        hrefTarget && window.history.pushState(null, null, hrefTarget);
      }
    }
  };
  let isActive = props.isActive || props.activeId && props.activeId === props.id;
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-nav-item"
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: 'xhm-nav-item-content' + (isActive ? ' active' : '') + (props.disabled ? ' disabled' : ''),
    onClick: clickFunc
  }, /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-nav-item-title"
  }, props.name)), children);
};
CPItem.propTypes = {
  activeId: _propTypes.default.oneOfType([_propTypes.default.number, _propTypes.default.string]),
  id: _propTypes.default.oneOfType([_propTypes.default.number, _propTypes.default.string]),
  name: _propTypes.default.string,
  path: _propTypes.default.string,
  href: _propTypes.default.string,
  history: _propTypes.default.object,
  disabled: _propTypes.default.bool,
  isActive: _propTypes.default.bool,
  onItemClick: _propTypes.default.func,
  onNavItemClick: _propTypes.default.func,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]).isRequired
};
NavSwitcher.Item = ItemSwitcher;
const SubNav = function (props) {
  let children = filterVaildChildrenEles(props.children, false, {
    onNavItemClick: props.onNavItemClick,
    activeId: props.activeId
  });
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-sub-nav-container"
  }, children);
};
SubNav.propTypes = {
  activeId: _propTypes.default.oneOfType([_propTypes.default.number, _propTypes.default.string]),
  onNavItemClick: _propTypes.default.func,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]).isRequired
};
NavSwitcher.SubNav = SubNav;
const Nav = (0, _reactRouterDom.withRouter)(NavSwitcher);
var _default = exports.default = Nav;
//# sourceMappingURL=index.js.map