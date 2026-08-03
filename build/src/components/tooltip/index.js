"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = exports.$ccTooltip = void 0;
var _react = _interopRequireWildcard(require("react"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _utils = require("../../utils");
var _modal = _interopRequireDefault(require("./../../core/modal"));
var _popup = _interopRequireDefault(require("../popup"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
class Tooltip extends _popup.default {
  constructor(props) {
    super(props);
  }
  triggerHanlderEnter() {
    this.enterHandler = true;
    setTimeout(() => {
      let visible = false;
      let mode = this.props.mode;
      if (mode === 'visible' || !(0, _utils.notNU)(mode)) {
        visible = true;
      } else if (mode === 'auto') {
        let contentDom = this.triggerEleDom;
        visible = (0, _utils.checkEllipsis)(contentDom);
      }
      this.setState({
        visible: visible
      });
    }, 10);
  }
}
const propTypes = {
  panelHold: _propTypes.default.bool,
  offset: _propTypes.default.object,
  mode: _propTypes.default.string,
  children: _propTypes.default.node.isRequired
};
Tooltip.propTypes = propTypes;
const RELATIVE_OFFSET_TOP = 2;
const RELATIVE_OFFSET_LEFT = 2;
const getTooltipPosition = function (handler) {
  let handlerRect = handler.getBoundingClientRect();
  let docScrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  let docScrollLeft = document.documentElement.scrollLeft || document.body.scrollLeft;
  let top = handlerRect.bottom + docScrollTop + RELATIVE_OFFSET_TOP + 'px';
  let left = handlerRect.left + docScrollLeft + RELATIVE_OFFSET_LEFT + 'px';
  return {
    top,
    left
  };
};
const createTooltipElement = function () {
  let domEle = document.createElement('DIV');
  domEle.className = 'xhm-popup-portal';
  domEle.style.position = 'absolute';
  // domEle.style.color = 'red';

  return domEle;
};
const showTooltip = function (handler, tooltipEle) {
  let {
    top,
    left
  } = getTooltipPosition(handler);

  // let zIndex = modal.makeZIndex(tooltipEle);

  tooltipEle.style.top = top;
  tooltipEle.style.left = left;
  tooltipEle.style.display = 'block';
  tooltipEle.style['z-index'] = 10000; //zIndex;

  tooltipEle.innerHTML = handler.innerText;
  document.body.appendChild(tooltipEle);
  return tooltipEle;
};
class GlobalTooltipManager {
  constructor() {
    this.componentDataMap = {};
  }
  appendTooltip(targetClassNameSelector, mode) {
    let componentData = this.componentDataMap[targetClassNameSelector] || {};
    componentData.targetClassNameSelector = targetClassNameSelector;
    componentData.mode = mode;
    if (componentData['onMouseover']) {
      document.removeEventListener('mouseenter', componentData['onMouseover'], true);
    }
    componentData['domEle'] = componentData['domEle'] || createTooltipElement();
    componentData['onMouseover'] = function (e) {
      let target = e.target;
      if (!target || !target.matches || !target.matches(targetClassNameSelector)) {
        // console.log(target.className);
        return;
      }
      if (mode == 'visible' || (0, _utils.checkEllipsis)(target)) {
        target.removeEventListener('mouseleave', componentData['onMouseleave']);
        target.addEventListener('mouseleave', componentData['onMouseleave']);
        componentData.handlerTarget = target;
        let tooltipDomEle = componentData['domEle'];
        showTooltip(target, tooltipDomEle);
        clearTimeout(componentData['onMouseleave'].leaveTimeoutFlag);
      }
    };
    componentData['onMouseleave'] = function (e) {
      let target = e.target;
      if (componentData.handlerTarget == target) {
        let tooltipDomEle = componentData['domEle'];
        tooltipDomEle.style.display = 'none';
        tooltipDomEle.style['z-index'] = 0;
        // modal.clearIndex(tooltipDomEle);

        target.removeEventListener('mouseleave', componentData['onMouseleave']);
      }
      clearTimeout(componentData['onMouseleave'].leaveTimeoutFlag);
      componentData['onMouseleave'].leaveTimeoutFlag = setTimeout(function () {
        let tooltipDomEle = componentData['domEle'];
        document.body.removeChild(tooltipDomEle);
      }, 200);
    };
    document.addEventListener('mouseenter', componentData['onMouseover'], true);
    this.componentDataMap[targetClassNameSelector] = componentData;
  }
  removeTooltip(targetClassNameSelector) {
    let componentData = this.componentDataMap[targetClassNameSelector] || {};
    if (componentData['onMouseover']) {
      document.removeEventListener('mouseenter', componentData['onMouseover'], true);
    }
    this.componentDataMap[targetClassNameSelector] = null;
  }
}
const $ccTooltip = exports.$ccTooltip = new GlobalTooltipManager();
window['$ccTooltip'] = $ccTooltip;
var _default = exports.default = Tooltip;
//# sourceMappingURL=index.js.map