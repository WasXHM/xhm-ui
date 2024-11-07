"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.updateTreeNodeToggleCheckedIds = exports.updateExtendNestedChildren = exports.unBindTranslateLangChange = exports.translate = exports.setTranslateLang = exports.sendDomToBody = exports.removeFromArray = exports.removeFixBodyDimmer = exports.receiveDomFromBody = exports.objectDeepContentEqual = exports.objectContentEqual = exports.notNU = exports.managerOptionDataList = exports.makeRandomID = exports.inheritDomAttr = exports.getTranslateLang = exports.getThemeColors = exports.getPreBrotherNode = exports.getMatchedChildren = exports.getElementTextContent = exports.getDocumentNodeTopZIndex = exports.getAbsolutePos = exports.generateFixBodyDimmer = exports.findArrayValue = exports.extendNestedChildren = exports.easyDeepClone = exports.deployTheme = exports.default = exports.dataStructorGettterParse = exports.cookie = exports.cloneExtendNestedChildren = exports.classes = exports.checkEllipsis = exports.bindTranslateLangChange = exports.avoidRepeatedPush = exports.arrayContentEqual = exports.appendTranslatePool = exports.addCssRule = exports.RightJoinArr = exports.CrossJoinArr = exports.ArrToMatrix = exports.ArrToMap = void 0;
var _react = _interopRequireDefault(require("react"));
var _localStorageDB = _interopRequireDefault(require("./localStorageDB"));
var _themeRoller = _interopRequireDefault(require("./themeRoller"));
var _colors = _interopRequireDefault(require("./../assets/colors.json"));
var _translate = _interopRequireDefault(require("./../core/translate"));
var _cookie = _interopRequireDefault(require("./cookie"));
var _anyMap = _interopRequireDefault(require("./../core/anyMap"));
var _limitAsyncHoc = _interopRequireWildcard(require("./limitAsyncHoc"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
// 动态 className 生成器
const classes = function (ClassObj) {
  return Object.keys(ClassObj).filter(cn => ClassObj && ClassObj !== 'undefined' && ClassObj[cn]).join(' ');
};
exports.classes = classes;
const getAbsolutePos = function (domEle) {
  let posTop = 0,
    posLeft = 0;
  while (domEle) {
    // debugger

    // console.log(domEle.offsetTop, domEle.offsetLeft);
    posTop = posTop + domEle.offsetTop;
    posLeft = posLeft + domEle.offsetLeft;
    domEle = domEle.offsetParent;
    // console.log('Relative - Parent');
    // console.log(domEle);
  }
  return {
    top: posTop,
    left: posLeft
  };
};
exports.getAbsolutePos = getAbsolutePos;
const getMatchedChildren = function (children, matchCallback) {
  let matchedChildren = [];
  let dealWithChildEle = function (childrenArr) {
    if (childrenArr) {
      _react.default.Children.map(childrenArr, child => {
        if (child && matchCallback(child)) {
          matchedChildren.push(child);
        }
        child && dealWithChildEle(child.props && child.props.children);
      });
    }
  };
  dealWithChildEle(children);
  return matchedChildren;
};
exports.getMatchedChildren = getMatchedChildren;
const extendNestedChildren = function (children, matchCallback, extendCallback) {
  function dealWithChildEle(childEle, idx) {
    if (matchCallback(childEle)) {
      return extendCallback(childEle, idx);
    } else {
      if (childEle.props && childEle.props.children) {
        return /*#__PURE__*/_react.default.cloneElement(childEle, Object.assign({}, childEle.props, {
          children: extendNestedChildren(childEle.props.children, matchCallback, extendCallback),
          key: childEle.props.key || idx
        }));
      }
      return childEle;
    }
  }
  if (children) {
    if (Array.isArray(children)) {
      return _react.default.Children.map(children, (childEle, idx) => {
        return childEle && dealWithChildEle(childEle, idx);
      });
    } else {
      let childEle = children;
      return childEle && dealWithChildEle(childEle, childEle.props && childEle.props.key || Math.random());
    }
  }
  return children;
};
exports.extendNestedChildren = extendNestedChildren;
const cloneExtendNestedChildren = function (children, matchCallback, extendPropsCallback) {
  function dealWithChildEle(childEle, idx) {
    if (matchCallback(childEle)) {
      let newProps = extendPropsCallback(childEle, idx);
      // Object.assign(childEle.props, { key: childEle.props.key || idx }, newProps)
      // return childEle;
      return /*#__PURE__*/_react.default.cloneElement(childEle, Object.assign({}, childEle.props, newProps));
    } else {
      if (childEle.props && childEle.props.children) {
        return /*#__PURE__*/_react.default.cloneElement(childEle, Object.assign({}, childEle.props), cloneExtendNestedChildren(childEle.props.children, matchCallback, extendPropsCallback));
        // Object.assign()
        // return childEle;
      }
      return childEle;
    }
  }
  if (children) {
    if (Array.isArray(children)) {
      return _react.default.Children.map(children, (childEle, idx) => {
        return childEle && dealWithChildEle(childEle, idx);
      });
    } else {
      let childEle = children;
      return childEle && dealWithChildEle(childEle, childEle.props && childEle.props.key || Math.random());
    }
  }
  return children;
};
exports.cloneExtendNestedChildren = cloneExtendNestedChildren;
const updateExtendNestedChildren = function (children, matchCallback, updatePropsCallback) {
  function dealWithChildEle(childEle, idx) {
    if (matchCallback(childEle)) {
      let newProps = updatePropsCallback(childEle, idx);
      // console.log(newProps);
      // Object.assign(childEle.props, { key: childEle.props.key || idx }, newProps)
      // return childEle;

      return /*#__PURE__*/_react.default.cloneElement(childEle, Object.assign({
        key: idx
      }, childEle.props, newProps));
    } else {
      if (childEle.props && childEle.props.children) {
        return /*#__PURE__*/_react.default.cloneElement(childEle, Object.assign({
          key: childEle.props.key || idx
        }, childEle.props, {
          children: cloneExtendNestedChildren(childEle.props.children, matchCallback, updatePropsCallback)
        }));
      }
      return childEle;
    }
  }
  if (children) {
    if (Array.isArray(children)) {
      // return children.map((childEle, idx) => {
      //     return dealWithChildEle(childEle, idx);
      // });
      let newChildren = [];
      for (let i = 0; i < children.length; i++) {
        newChildren[i] = children[i] && dealWithChildEle(children[i], i);
      }
      // console.log(children);
      // console.log(newChildren);
      return newChildren;
    } else {
      let childEle = children;
      return childEle && dealWithChildEle(childEle, childEle.props && childEle.props.key || Math.random());
    }
  }
  return children;
};
exports.updateExtendNestedChildren = updateExtendNestedChildren;
const getElementTextContent = function (eleChildren) {
  let textContent = '';
  function dealWithChildEle(childEle) {
    if (childEle && typeof childEle === 'string') {
      textContent += childEle;
    } else {
      if (childEle && childEle.props && childEle.props.children) {
        pickEleForDeal(childEle.props.children);
      }
    }
  }
  function pickEleForDeal(eleChildren) {
    if (eleChildren) {
      if (Array.isArray(eleChildren)) {
        eleChildren.map(childEle => {
          childEle && dealWithChildEle(childEle);
        });
      } else {
        eleChildren && dealWithChildEle(eleChildren);
      }
    }
  }
  pickEleForDeal(eleChildren);
  return textContent;
};

// window['getElementTextContent'] = getElementTextContent;
exports.getElementTextContent = getElementTextContent;
const makeRandomID = function (PREFIX) {
  let prefix = (PREFIX || 'RANDOMID') + '_';
  return prefix + Date.now() + '_' + Math.ceil(Math.random() * 1000);
};
exports.makeRandomID = makeRandomID;
const arrayContentEqual = function (leftArr, rightArr) {
  if (leftArr === rightArr) {
    return true;
  }
  if (!leftArr && !rightArr) {
    return true;
  }
  leftArr = leftArr || [];
  rightArr = rightArr || [];
  if (leftArr.length !== rightArr.length) {
    return false;
  }
  let tempLeftArr = [].concat(leftArr).sort();
  let tempRightArr = [].concat(rightArr).sort();
  let equal = true;
  for (let i = 0; i < tempLeftArr.length; i++) {
    equal = equal && tempLeftArr[i] === tempRightArr[i];
  }
  return equal;
};
exports.arrayContentEqual = arrayContentEqual;
Array.prototype.contentEqual = function (arr1, arr2) {
  let rightArr = arr2 ? arr2 : arr1;
  let leftArr = arr2 ? arr1 : this;
  return arrayContentEqual(leftArr, rightArr);
};
const valueAbsoluteEqual = function (left, right) {
  if (!left || !right) {
    return left === right;
  }
  if (typeof left !== typeof right) {
    return false;
  }
  if (typeof left !== 'object') {
    return left === right;
  }
  let leftKeyArr = Object.keys(left);
  let rightKeyArr = Object.keys(right);
  if (!arrayContentEqual(leftKeyArr, rightKeyArr)) {
    return false;
  }
  return null;
};
let avoidCheckKeys = ['$$typeof', '_store', '_owner'];
const objectContentEqual = function (leftObj, rightObj) {
  let checkedObjMap = new _anyMap.default();
  const contentEqualFunc = function (leftObj, rightObj) {
    let absEqual = valueAbsoluteEqual(leftObj, rightObj);
    if (notNU(absEqual)) {
      return absEqual;
    }
    let storedRightObj = checkedObjMap.get(leftObj);
    if (storedRightObj) {
      return storedRightObj === rightObj;
    }
    checkedObjMap.set(leftObj, rightObj);
    let leftKeyArr = Object.keys(leftObj).filter(key => avoidCheckKeys.indexOf(key) === -1);
    let allEqual = true;
    leftKeyArr.map(key => {
      allEqual = allEqual && contentEqualFunc(leftObj[key], rightObj[key]);
    });
    return allEqual;
  };
  return contentEqualFunc(leftObj, rightObj);
};
exports.objectContentEqual = objectContentEqual;
const objectDeepContentEqual = function (left, right) {
  if (!left || !right) {
    return left === right;
  }
  if (typeof left !== typeof right) {
    return false;
  }
  if (/*#__PURE__*/_react.default.isValidElement(left) || /*#__PURE__*/_react.default.isValidElement(right)) {
    return left === right;
  }
  if (typeof left === 'object') {
    let leftKeys = Object.keys(left);
    let rightKeys = Object.keys(right);
    if (!arrayContentEqual(leftKeys, rightKeys)) {
      return false;
    }
    let allEqual = true;
    for (let i = 0; i < leftKeys.length; i++) {
      let key = leftKeys[i];
      allEqual = allEqual && objectDeepContentEqual(left[key], right[key]);
      if (!allEqual) {
        break;
      }
    }
    return allEqual;
  }
  return left === right;
};
exports.objectDeepContentEqual = objectDeepContentEqual;
const dataStructorGettterParse = function (dataItem) {
  let valueGetter = null;
  let labelGetter = null;
  let disabledGetter = null;
  if (dataItem) {
    if (typeof dataItem === 'string' || typeof dataItem === 'number') {
      !valueGetter && (valueGetter = function (dataItem) {
        return dataItem;
      });
      !labelGetter && (labelGetter = function (dataItem) {
        return dataItem;
      });
    }
    if (typeof dataItem === 'object') {
      if (!valueGetter && (dataItem.value || dataItem.key)) {
        valueGetter = function (dataItem) {
          return dataItem.value || dataItem.key;
        };
      }
      if (!labelGetter && (dataItem.label || dataItem.name)) {
        labelGetter = function (dataItem) {
          return dataItem.label || dataItem.name;
        };
      }
      !disabledGetter && (disabledGetter = function (dataItem) {
        return dataItem.disabled;
      });
    }
  }
  return {
    valueGetter,
    labelGetter,
    disabledGetter
  };
};
exports.dataStructorGettterParse = dataStructorGettterParse;
const LABEL_KEYS = ['label', 'name', 'text', 'content'];
const VALUE_KEYS = ['value', 'id', 'key'];
const managerOptionDataList = function (sourceList) {
  return (sourceList || []).map(data => {
    if (typeof data === 'string' || typeof data === 'number') {
      return {
        label: data,
        value: data,
        name: data,
        id: data
      };
    }
    if (typeof data === 'object') {
      let label = LABEL_KEYS.map(key => data[key]).find(labelValue => labelValue !== null && labelValue !== undefined);
      let value = VALUE_KEYS.map(key => data[key]).find(value => value !== null && value !== undefined);
      return Object.assign({}, data, {
        label: label,
        value: value,
        name: label,
        id: data.id || value
      });
    }
    return null;
  }).filter(data => !!data);
};
exports.managerOptionDataList = managerOptionDataList;
const ArrToMap = function (arr, objKey) {
  let mapData = {};
  arr && arr.map(data => mapData[objKey ? data[objKey] : data] = data);
  return mapData;
};
exports.ArrToMap = ArrToMap;
const CrossJoinArr = function (leftArr, rightArr, objKey) {
  let leftMap = ArrToMap(leftArr, objKey),
    rightMap = ArrToMap(rightArr, objKey);
  let result = {
    left: [],
    cross: [],
    right: []
  };
  result.left = leftArr.filter(item => !notNU(rightMap[objKey ? item[objKey] : item]));
  result.cross = leftArr.filter(item => notNU(rightMap[objKey ? item[objKey] : item]));
  result.right = rightArr.filter(item => !notNU(leftMap[objKey ? item[objKey] : item]));
  return result;
};
exports.CrossJoinArr = CrossJoinArr;
const RightJoinArr = function (leftArr, rightArr, objKey) {
  let crossResult = CrossJoinArr(leftArr, rightArr, objKey);
  return {
    result: crossResult.cross.concat(crossResult.right),
    rest: crossResult.left
  };
};
exports.RightJoinArr = RightJoinArr;
const avoidRepeatedPush = function (arr, obj) {
  let findIndex = arr.indexOf(obj);
  if (findIndex > -1) {
    return findIndex;
  }
  arr.push(obj);
  return arr.length - 1;
};
exports.avoidRepeatedPush = avoidRepeatedPush;
Array.prototype.avoidRepeatedPush = function (obj) {
  return avoidRepeatedPush(this, obj);
};
const findArrayValue = function (arr, idValue, valueField, idField) {
  let idF = idField || 'id';
  if (!arr || !idValue) {
    return null;
  }
  let findObj = arr.find(obj => obj[idF] === idValue || obj === idValue);
  if (!findObj) {
    return findObj;
  }
  return valueField ? findObj[valueField] : findObj;
};
exports.findArrayValue = findArrayValue;
Array.prototype.findArrayValue = function (idValue, valueField, idField) {
  return findArrayValue(this, idValue, valueField, idField);
};
const removeFromArray = function (arr, obj) {
  let findIndex = arr.indexOf(obj);
  if (findIndex > -1) {
    arr.splice(findIndex, 1);
    return arr;
  }
};
exports.removeFromArray = removeFromArray;
Array.prototype.remove = function (obj) {
  return removeFromArray(this, obj);
};
const DomAttrKeys = ['className', 'style', 'onClick', 'onMousedown', 'onMouseOver']; // ... 暂时先列举这么多吧 ...
const inheritDomAttr = function (props) {
  let attr = {};
  if (props) {
    DomAttrKeys.map(key => props[key] && (attr[key] = props[key]));
  }
  return attr;
};
exports.inheritDomAttr = inheritDomAttr;
const sendDomToBody = function (domEle, relativeOffset) {
  if (domEle) {
    if (!domEle.originParentEle) {
      domEle.originParentEle = domEle.parentNode;
      domEle.originStyleTop = domEle.style.top;
      domEle.originStyleLeft = domEle.style.left;
      domEle.originSize = {
        width: domEle.style.width
      };

      // let offset = getAbsolutePos(domEle.originParentEle);
      let parentRect = domEle.originParentEle.getBoundingClientRect();
      console.log(domEle);
      console.log('--- Parent Rect ---');
      // console.log(domEle.getBoundingClientRect().top);
      console.log(parentRect);
      let relativeOffsetTop = (relativeOffset || {}).top || 0;
      let relativeOffsetLeft = (relativeOffset || {}).left || 0;
      domEle.style.top = parentRect.bottom + relativeOffsetTop + 'px';
      domEle.style.left = parentRect.left + relativeOffsetLeft + 'px';
      // debugger;
      domEle.style.width = domEle.style.width && domEle.offsetWidth + 'px';
      document.body.appendChild(domEle);
    }
  }
  return domEle;
};
exports.sendDomToBody = sendDomToBody;
const receiveDomFromBody = function (domEle) {
  if (domEle) {
    let originParentEle = domEle.originParentEle;
    if (originParentEle) {
      originParentEle.appendChild && originParentEle.appendChild(domEle);
      domEle.style.top = domEle.originStyleTop;
      domEle.style.left = domEle.originStyleLeft;
      domEle.style.width = domEle.originSize.width;
      domEle.originParentEle = null;
      domEle.originStyleTop = null;
      domEle.originStyleLeft = null;
      domEle.originSize = null;
    }
  }
  return domEle;
};
exports.receiveDomFromBody = receiveDomFromBody;
const generateFixBodyDimmer = function (domId) {
  let domEle = document.getElementById(domId);
  if (domEle) {
    return domEle;
  }
  domEle = document.createElement('DIV');
  domEle.setAttribute('id', makeRandomID('J_CC_Dimmer_'));
  domEle.className = 'drop-dimmer';
  document.body.appendChild(domEle);
  return domEle;
};
exports.generateFixBodyDimmer = generateFixBodyDimmer;
const removeFixBodyDimmer = function (domId) {
  let domEle = domId;
  domId && typeof domId === 'string' && (domEle = document.getElementById(domId));
  if (!domEle) {
    return;
  }
  domEle.remove();
  domEle = null;
  return null;
};

// 获取兄弟节点中排在前面的一个
exports.removeFixBodyDimmer = removeFixBodyDimmer;
const getPreBrotherNode = function (node) {
  let parent = node.parentNode;
  let domChildren = parent.children;
  let prevBrother = null;
  for (let i = 1; i < domChildren.length; i++) {
    if (domChildren[i] === node) {
      prevBrother = domChildren[i - 1];
      break;
    }
  }
  return prevBrother;
};
exports.getPreBrotherNode = getPreBrotherNode;
const notNU = function (value) {
  return value !== null && value !== undefined;
};
exports.notNU = notNU;
const checkEllipsis = function (contentEle) {
  return contentEle && (contentEle.scrollWidth > contentEle.offsetWidth || contentEle.scrollHeight > contentEle.offsetHeight);
};
exports.checkEllipsis = checkEllipsis;
const deployTheme = function (config, customRollerStylesMap) {
  return _themeRoller.default.deploy(config, customRollerStylesMap);
};
exports.deployTheme = deployTheme;
const addCssRule = function (cssName, styles) {
  return _themeRoller.default.addCssRule(cssName, styles);
};
exports.addCssRule = addCssRule;
const getThemeColors = function (key) {
  return _themeRoller.default.getConfig(key);
};
exports.getThemeColors = getThemeColors;
const hexReg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
/*RGB颜色转换为16进制*/
const getColorRgbNums = function (sColor) {
  sColor = sColor && sColor.toLowerCase();
  if (sColor) {
    let findSpecialColor = _colors.default.find(function (color) {
      return color.name === sColor;
    });
    findSpecialColor && (sColor = findSpecialColor.hex);
    if (hexReg.test(sColor)) {
      if (sColor.length === 4) {
        let sColorNew = '#';
        for (let i = 1; i < 4; i += 1) {
          sColorNew += sColor.slice(i, i + 1).concat(sColor.slice(i, i + 1));
        }
        sColor = sColorNew;
      }
      //处理六位的颜色值
      let sColorChange = [];
      for (let j = 1; j < 7; j += 2) {
        sColorChange.push(parseInt('0x' + sColor.slice(j, j + 2)));
      }
      sColorChange.push(1);
      return sColorChange;
    } else if (/^(rgb|RGB)/.test(sColor)) {
      let colorNums = sColor.replace(/(?:\(|\)|rgba|RGBA|rgb|RGB)*/g, '').split(',');
      let r = colorNums[0];
      let g = colorNums[1];
      let b = colorNums[2];
      let opacity = colorNums[3] || 1;
      return [parseInt(r), parseInt(g), parseInt(b), parseFloat(opacity)];
    }
  } else {
    return null;
  }
};
const getOpacityColor = function (primaryColor, opacityPercent) {
  let cNums = getColorRgbNums(primaryColor);
  (opacityPercent === null || opacityPercent === undefined) && (opacityPercent = 1);
  return cNums && `rgba(${cNums[0]}, ${cNums[1]}, ${cNums[2]}, ${cNums[3] * opacityPercent})`;
};
const colorAvailable = function (color) {
  return !!getColorRgbNums(color);
};
const easyDeepClone = function (obj) {
  return JSON.parse(JSON.stringify(obj));
};
exports.easyDeepClone = easyDeepClone;
const translate = function (contentKey, params) {
  return _translate.default.get(contentKey, params);
};
exports.translate = translate;
const getTranslateLang = function () {
  return _translate.default.getLang();
};
exports.getTranslateLang = getTranslateLang;
const setTranslateLang = function (langKey) {
  return _translate.default.setLang(langKey);
};
exports.setTranslateLang = setTranslateLang;
const appendTranslatePool = function (langKey, jsonMap) {
  return _translate.default.appendPool(langKey, jsonMap);
};
exports.appendTranslatePool = appendTranslatePool;
const bindTranslateLangChange = function (callback) {
  _translate.default.bindChanged(callback);
};
exports.bindTranslateLangChange = bindTranslateLangChange;
const unBindTranslateLangChange = function (callback) {
  _translate.default.unBindChanged(callback);
};
exports.unBindTranslateLangChange = unBindTranslateLangChange;
const cookie = exports.cookie = _cookie.default;
const updateTreeNodeToggleCheckedIds = function (treeList, targetNodeId, nodeChecked) {
  let checkedStatusList = treeList.map(node => ({
    id: node.id,
    parentId: node.parentId,
    checked: node.checked
  }));
  let checkedStatusMap = ArrToMap(checkedStatusList, 'id');
  checkedStatusList.forEach(node => {
    let parentId = node.parentId;
    if (parentId && checkedStatusMap[parentId]) {
      checkedStatusMap[parentId].children = checkedStatusMap[parentId].children || [];
      checkedStatusMap[parentId].children.push(node);
      node.parent = checkedStatusMap[parentId];
      while (parentId) {
        let parent = checkedStatusMap[parentId];
        node.parents = node.parents || [];
        node.parents.push(parent);
        parentId = parent.parentId;
      }
    }
    ;
  });
  function toggleNodeAndChildren(node, checked) {
    node.checked = checked;
    node.children && node.children.forEach(child => {
      toggleNodeAndChildren(child, checked);
    });
  }
  function toggleNodeParents(node, checked) {
    node.halfChecked = false;
    node.checked = checked;
    let parentNode = node.parent;
    if (parentNode) {
      let halfChecked = false;
      let allChildChecked = true;
      let children = parentNode.children || [];
      for (let i = 0; i < children.length; i++) {
        let child = children[i];
        allChildChecked = allChildChecked && child.checked;
        halfChecked = halfChecked || child.checked;
      }
      allChildChecked && (halfChecked = false);
      parentNode.halfChecked = halfChecked;
      parentNode.checked = allChildChecked;
      toggleNodeParents(parentNode, parentNode.checked);
    }
  }
  let targetNode = checkedStatusMap[targetNodeId];
  if (targetNode) {
    toggleNodeAndChildren(targetNode, nodeChecked);
    toggleNodeParents(targetNode, nodeChecked);
  }
  let checkedIds = [],
    halfCheckedIds = [],
    unCheckedIds = [];
  for (let i = 0; i < checkedStatusList.length; i++) {
    let node = checkedStatusList[i];
    node.checked && checkedIds.push(node.id);
    node.halfChecked && halfCheckedIds.push(node.id);
    node.unCheckedIds && unCheckedIds.push(node.id);
  }
  return {
    checkedIds: checkedIds,
    halfCheckedIds: halfCheckedIds,
    unCheckedIds: unCheckedIds
  };
};
exports.updateTreeNodeToggleCheckedIds = updateTreeNodeToggleCheckedIds;
let exceptDomForZIndex = function (node) {
  return !node || node.style['background-color'] == 'transparent' || node.style['background'] == 'transparent';
};
const getDocumentNodeTopZIndex = function () {
  let documentNodes = Array.from(document.all);
  let zIndexCPMap = {};
  let zIndexList = documentNodes.map(node => {
    let zIndex = window.getComputedStyle(node, null).getPropertyValue('z-index');
    zIndex = parseInt(zIndex) || -1;

    // zIndex 大于一定阀值， 检查元素是否可见
    if (zIndex >= 99) {
      let rect = node.getBoundingClientRect();
      let visible = rect.width * rect.height > 0;
      let except = exceptDomForZIndex(node);
      zIndex = rect.width * rect.height > 0 && !except ? zIndex : -1;
    }
    // zIndex 大于 1999 直接忽略
    if (zIndex >= 1999) {
      zIndex = -1;
    }
    if (zIndex) {
      zIndexCPMap[zIndex] = node;
    }
    return zIndex;
  });
  let makeZIndex = Math.max.apply(null, zIndexList) || -1;
  console.log(zIndexCPMap);
  return makeZIndex;
};
exports.getDocumentNodeTopZIndex = getDocumentNodeTopZIndex;
const ArrToMatrix = function (arr, rowLength) {
  let matrix = [];
  let copyArr = [].concat(arr);
  while (copyArr.length) {
    matrix.push(copyArr.splice(0, rowLength));
  }
  return matrix;
};
exports.ArrToMatrix = ArrToMatrix;
const CCUtils = {
  classes,
  makeRandomID,
  getAbsolutePos,
  storageDB: _localStorageDB.default,
  extendNestedChildren,
  cloneExtendNestedChildren,
  getElementTextContent,
  getMatchedChildren,
  dataStructorGettterParse,
  managerOptionDataList,
  ArrToMap,
  ArrToMatrix,
  CrossJoinArr,
  RightJoinArr,
  avoidRepeatedPush,
  removeFromArray,
  findArrayValue,
  inheritDomAttr,
  sendDomToBody,
  receiveDomFromBody,
  notNU,
  arrayContentEqual,
  objectContentEqual,
  objectDeepContentEqual,
  checkEllipsis,
  ccThemeRoller: _themeRoller.default,
  deployTheme,
  addCssRule,
  getColorRgbNums,
  getOpacityColor,
  colors: _colors.default,
  colorAvailable,
  getThemeColors,
  easyDeepClone,
  translate,
  getTranslateLang,
  setTranslateLang,
  appendTranslatePool,
  bindTranslateLangChange,
  unBindTranslateLangChange,
  cookie,
  LimitAsyncGenerator: _limitAsyncHoc.default,
  getLimitAsyncManagerState: _limitAsyncHoc.getLimitAsyncManagerState,
  setLimitAsyncCount: _limitAsyncHoc.setLimitAsyncCount,
  bindLimitAsyncFinishedAll: _limitAsyncHoc.bindLimitAsyncFinishedAll
};
window['CCUtils'] = CCUtils;
var _default = exports.default = CCUtils;
//# sourceMappingURL=index.js.map