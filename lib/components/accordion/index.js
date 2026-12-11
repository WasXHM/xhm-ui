"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _classnames = _interopRequireDefault(require("classnames"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _AccordionItem = _interopRequireWildcard(require("./AccordionItem"));
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
const propTypes = {
  isMulti: _propTypes.default.bool,
  activeIndex: _propTypes.default.number,
  activeIndexes: _propTypes.default.arrayOf(_propTypes.default.number),
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]).isRequired
};

/**
 * @example
 * <Accordion isMulti>
 *     <Accordion.Item title="AccordionTitle1" />
 * </Accordion>
 */
function Accordion(props) {
  const isMulti = props.isMulti,
    children = props.children;
  const _useState = (0, _react.useState)(props.activeIndexes || []),
    activeIndexes = _useState[0],
    setActiveIndexes = _useState[1];
  const _useState2 = (0, _react.useState)(props.activeIndex),
    activeIndex = _useState2[0],
    setActiveIndex = _useState2[1];
  const checkIsActive = (0, _react.useCallback)(idx => {
    return isMulti ? activeIndexes === null || activeIndexes === void 0 ? void 0 : activeIndexes.includes(idx) : activeIndex > -1 && activeIndex === idx;
  }, [isMulti, activeIndex, activeIndexes]);
  const toggleActive = (0, _react.useCallback)(idx => {
    if (isMulti) {
      setActiveIndexes(activeIndexes.includes(idx) ? activeIndexes.filter(index => index !== idx) : [...activeIndexes, idx]);
      return;
    }
    setActiveIndex(idx);
  }, [activeIndexes, isMulti]);
  const clickAccordion = (0, _react.useCallback)((e, idx) => {
    var _e$target, _e$target$className;
    if ((_e$target = e.target) !== null && _e$target !== void 0 && (_e$target$className = _e$target.className) !== null && _e$target$className !== void 0 && _e$target$className.includes(_AccordionItem.ItemTriggerClickHandlerClass)) {
      toggleActive(idx);
    }
  }, [toggleActive]);
  const filterChildren = () => {
    return _react.default.Children.toArray(children).filter(childEle => (childEle === null || childEle === void 0 ? void 0 : childEle.type) === _AccordionItem.default);
  };
  return /*#__PURE__*/_react.default.createElement("div", {
    className: "xhm-accordion"
  }, filterChildren().map((childEle, idx) => /*#__PURE__*/_react.default.createElement("div", {
    key: idx,
    className: (0, _classnames.default)('xhm-accordion-item-wrap', {
      active: checkIsActive(idx)
    }),
    onClick: e => clickAccordion(e, idx)
  }, childEle)));
}
Accordion.propTypes = propTypes;
Accordion.Item = _AccordionItem.default;
var _default = exports.default = Accordion;
//# sourceMappingURL=index.js.map