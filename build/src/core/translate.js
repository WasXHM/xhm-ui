"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _enUS = _interopRequireDefault(require("./../assets/langs/en-US.json"));
var _zhCN = _interopRequireDefault(require("./../assets/langs/zh-CN.json"));
var _zhHK = _interopRequireDefault(require("./../assets/langs/zh-HK.json"));
var _observerService = _interopRequireDefault(require("./observerService"));
/**
    Translate Instance

    国际化翻译工具
**/

// import cookie from './cookie';

const TRANSLATE_LANG_CHANGED = 'TRANSLATE_LANG_CHANGED';
class Translate extends _observerService.default {
  constructor() {
    super();
    this.langJSONMap = {
      'en-US': _enUS.default,
      'zh-CN': _zhCN.default,
      'zh-HK': _zhHK.default
    };

    // this.setCurrentLang('zh-CN');
    this.defaultCurrentLang = 'zh-CN';
    this.currentLang = this.defaultCurrentLang;
    this.currentLangPool = this.langJSONMap[this.currentLang];
  }
  appendPool(langKey, jsonMap) {
    this.langJSONMap[langKey] = Object.assign({}, this.langJSONMap[langKey], jsonMap);
  }
  getLang() {
    return this.currentLang;
  }
  setLang(lang) {
    if (this.currentLang !== lang && this.langJSONMap[this.currentLang]) {
      this.currentLang = lang;
      this.currentLangPool = this.langJSONMap[this.currentLang] || {};
      this.triggerEvent(TRANSLATE_LANG_CHANGED, this.currentLang);
    }
  }
  get(contentKey, params) {
    this.currentLangPool = this.langJSONMap[this.currentLang] || {};
    let text = this.currentLangPool[contentKey];
    if (text === null || text === undefined) {
      const defaultCurrentLangPool = this.langJSONMap[this.defaultCurrentLang] || {};
      text = defaultCurrentLangPool[contentKey];
      if (text === null || text === undefined) {
        text = contentKey;
      }
    }
    if (params) {
      Object.keys(params).forEach(key => {
        const reg = new RegExp("{" + key + "}", 'g');
        text = text.replace(reg, params[key]);
      });
    }
    return text;
  }
  bindChanged(callback) {
    this.bindEvent(TRANSLATE_LANG_CHANGED, callback);
  }
  unBindChanged(callback) {
    this.unbindEvent(TRANSLATE_LANG_CHANGED, callback);
  }
}
var _default = exports.default = new Translate();
//# sourceMappingURL=translate.js.map