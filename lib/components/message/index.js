"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.message = exports.default = void 0;
var _extends2 = _interopRequireDefault(require("@babel/runtime/helpers/extends"));
var _react = _interopRequireWildcard(require("react"));
var _reactDom = _interopRequireDefault(require("react-dom"));
var _utils = require("./../../utils");
var _anyMap = _interopRequireDefault(require("./../../core/anyMap"));
var _propTypes = _interopRequireDefault(require("prop-types"));
var _index_v = _interopRequireDefault(require("./../dialog/index_v3"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
const propTypes = {
  title: _propTypes.default.string,
  toggle: _propTypes.default.bool,
  onCancel: _propTypes.default.func,
  onClosed: _propTypes.default.func,
  onConfirm: _propTypes.default.func,
  confirmEnable: _propTypes.default.bool,
  children: _propTypes.default.oneOfType([_propTypes.default.arrayOf(_propTypes.default.node), _propTypes.default.node]),
  className: _propTypes.default.string,
  confirmText: _propTypes.default.string,
  cancelText: _propTypes.default.string,
  hideTitleBar: _propTypes.default.bool,
  hideBarLine: _propTypes.default.bool,
  hideFooter: _propTypes.default.bool
};
const MessageVerticalMargin = 20; // 多消息体垂直间距
const DefaultDisplayTime = 3000; // 显示维持时间， 默认 3 秒
const CommonIconTypeClassNameMap = {
  'success': 'cuicon-restart1',
  'warn': 'cuicon-info',
  'error': 'cuicon-remove2'
};
class GlobalMessageManager {
  constructor(props) {
    this.instanceMap = new _anyMap.default();
    this.instanceList = [];
    this.map = {};
    this.list = [];
    this.updateTimeoutFlag = null;
  }
  register(messageId, data) {
    this.map[messageId] = this.map[messageId] || {
      messageId: messageId,
      visibleIndex: -1
    };
    this.map[messageId] = Object.assign(this.map[messageId], data);
    this.list.indexOf(messageId) == -1 && this.list.push(messageId);
  }
  unRegister(messageId) {
    // this.map[messageId] = null;
    delete this.map[messageId];
    let targetIdx = this.list.indexOf(messageId);
    this.list.splice(targetIdx, 1);
  }
  updateToggle(targetMessageId, toggle) {
    // this.map[targetMessageId] && (this.map[targetMessageId].toggle = toggle);
    if (this.map[targetMessageId]) {
      if (toggle) {
        let visibleIndexList = this.list.map(messageId => this.map[messageId]).map(data => parseInt(data.visibleIndex));
        let maxVisibleIndex = Math.max.apply(null, visibleIndexList);
        this.map[targetMessageId].visibleIndex = maxVisibleIndex + 1;
      } else {
        let visibleIndex = this.map[targetMessageId].visibleIndex;
        for (let i = 0; i < this.list.length; i++) {
          let messageId = this.list[i];
          let data = this.map[messageId];
          this.map[messageId].visibleIndex > visibleIndex && this.map[messageId].visibleIndex--;
        }
        this.map[targetMessageId].visibleIndex = -1;
      }
      this.map[targetMessageId].toggle = toggle;
      window.clearTimeout(this.updateTimeoutFlag);
      this.updateTimeoutFlag = window.setTimeout(() => {
        let visibleMessageDataList = this.list.map(messageId => this.map[messageId]).filter(data => data.toggle).sort(function (l, r) {
          return l.visibleIndex < r.visibleIndex ? -1 : 1;
        });
        // console.log(visibleMessageDataList.map(data => document.getElementById(data.messageId)));

        let marginTopOffset = 0;
        for (let i = 0; i < visibleMessageDataList.length; i++) {
          let data = visibleMessageDataList[i];
          let messageDom = document.getElementById(data.messageId);
          if (messageDom) {
            messageDom.style.transition = `margin-top 200ms`;
            messageDom.style['margin-top'] = marginTopOffset + 'px';
            let currentRect = messageDom.getBoundingClientRect();
            marginTopOffset = marginTopOffset + currentRect.height + MessageVerticalMargin;
          }
        }
        ;
      }, 0);
    }
  }
  commonAlert(messageContent, type, displayTime) {
    let newNode = document.createElement('DIV');
    document.body.appendChild(newNode);
    let messageComponent = /*#__PURE__*/_react.default.createElement(Message, {
      toggle: true,
      type: type,
      displayTime: displayTime || DefaultDisplayTime,
      onClosed: function () {
        document.body.removeChild(newNode);
      }
    }, messageContent);
    return _reactDom.default.render(messageComponent, newNode);
  }
  alert(messageContent, displayTime) {
    return this.commonAlert(messageContent, null, displayTime);
  }
  success(messageContent, displayTime) {
    return this.commonAlert(messageContent, 'success', displayTime);
  }
  warn(messageContent, displayTime) {
    return this.commonAlert(messageContent, 'warn', displayTime);
  }
  error(messageContent, displayTime) {
    return this.commonAlert(messageContent, 'error', displayTime);
  }
}
const globalMessageManager = new GlobalMessageManager();
window['globalMessageManager'] = globalMessageManager;
function getMessageId() {
  let randomId = (Math.random() * 1000).toFixed() + '_' + Date.now();
  return 'J_CC_Message_' + randomId;
}
const Message = function (props) {
  let domRef = (0, _react.useRef)(null);
  let hideFooter = props.hideFooter !== false; // ? true : false;
  let hideBarLine = props.hideBarLine !== false;
  let hideTitleBar = props.hideTitleBar !== false;
  let displayTime = props.displayTime || DefaultDisplayTime;
  let type = props.type;
  let [toggle, setToggle] = (0, _react.useState)(props.toggle);
  const messageId = (0, _react.useMemo)(() => getMessageId(), []);
  const onVisibleChangeFromGlobal = (0, _react.useCallback)(function () {}, []);
  (0, _react.useEffect)(function () {
    globalMessageManager.register(messageId, {
      onVisibleChange: onVisibleChangeFromGlobal
    });
    return function () {
      globalMessageManager.unRegister(messageId);
    };
  }, []);
  (0, _react.useEffect)(function () {
    if (props.toggle !== toggle) {
      setToggle(props.toggle);
    }
  }, [props.toggle]);
  (0, _react.useEffect)(function () {
    if (toggle) {
      setTimeout(function () {
        setToggle(false);
      }, displayTime);
    }
    globalMessageManager.updateToggle(messageId, toggle);
  }, [toggle]);
  let iconClassName = null;
  type && CommonIconTypeClassNameMap[type] && (iconClassName = CommonIconTypeClassNameMap[type]);
  return /*#__PURE__*/_react.default.createElement(_index_v.default, (0, _extends2.default)({
    id: messageId
  }, props, {
    modelClassName: "xhm-message-model",
    className: (0, _utils.classes)({
      "xhm-message": true,
      [type]: !!type
    }),
    toggle: toggle,
    hideFooter: hideFooter,
    hideBarLine: hideBarLine,
    hideTitleBar: hideTitleBar
  }), /*#__PURE__*/_react.default.createElement("div", {
    className: "message-wrap"
  }, iconClassName && /*#__PURE__*/_react.default.createElement("span", {
    className: (0, _utils.classes)({
      'message-icon iconfont': true,
      [iconClassName]: !!iconClassName
    })
  }), /*#__PURE__*/_react.default.createElement("span", {
    className: "message-content"
  }, props.children)));
};
const message = exports.message = globalMessageManager;
Message.alert = function (messageContent, displayTime) {
  globalMessageManager.alert(messageContent, displayTime);
};
Message.success = function (messageContent, displayTime) {
  globalMessageManager.success(messageContent, displayTime);
};
Message.warn = function (messageContent, displayTime) {
  globalMessageManager.warn(messageContent, displayTime);
};
Message.error = function (messageContent, displayTime) {
  globalMessageManager.error(messageContent, displayTime);
};
var _default = exports.default = Message;
//# sourceMappingURL=index.js.map