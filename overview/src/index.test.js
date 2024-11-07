export default ({
    title = '哈哈',
    ...props
}) => {
    console.log(title);
    console.log(props.title)
}


// function (_ref) {
//     var _ref$title = _ref.title, title = _ref$title === void 0 ? '哈哈' : _ref$title;
//     console.log('title');
// }


// __webpack_require__.r(__webpack_exports__);
// var _excluded = ["title"];
// function _objectWithoutProperties(source, excluded) {
//     if (source == null) return {};
//     var target = _objectWithoutPropertiesLoose(source, excluded);
//     var key, i;
//     if (Object.getOwnPropertySymbols) {
//         var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
//         for (i = 0; i < sourceSymbolKeys.length; i++) {
//             key = sourceSymbolKeys[i];
//             if (excluded.indexOf(key) >= 0) continue;
//             if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
//             target[key] = source[key];
//         }
//     }
//     return target;
// }
// function _objectWithoutPropertiesLoose(source, excluded) {
//     if (source == null) return {};
//     var target = {};
//     var sourceKeys = Object.keys(source);
//     var key, i;
//     for (i = 0; i < sourceKeys.length; i++) {
//         key = sourceKeys[i];
//         if (excluded.indexOf(key) >= 0) continue;
//         target[key] = source[key];
//     }
//     return target;
// }
// /* harmony default export */
// __webpack_exports__[\"default\"] = (); // function (_ref) {\n//     var _ref$title = _ref.title, title = _ref$title === void 0 ? '哈哈' : _ref$title;\n//     console.log('title');\n// }\n\n//# sourceURL=webpack://xhm-ui/./overview/src/index.js?
// function (_ref) {
//     var _ref$title = _ref.title,
//         title = _ref$title === void 0 ? '哈哈' : _ref$title,
//         props = _objectWithoutProperties(_ref, _excluded);
//         console.log(title);
//         console.log(props.title);
//     }
