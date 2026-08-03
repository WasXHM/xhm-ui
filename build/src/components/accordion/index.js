"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _react = _interopRequireWildcard(require("react"));
var _classnames = _interopRequireDefault(require("classnames"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _AccordionItem = _interopRequireWildcard(require("./AccordionItem"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
  const {
    isMulti,
    children
  } = props;
  const [activeIndexes, setActiveIndexes] = (0, _react.useState)(props.activeIndexes || []);
  const [activeIndex, setActiveIndex] = (0, _react.useState)(props.activeIndex);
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