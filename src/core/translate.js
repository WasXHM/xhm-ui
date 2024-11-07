/**
    Translate Instance

    国际化翻译工具
**/

import enUSJSON from './../assets/langs/en-US.json';
import zhCNJSON from './../assets/langs/zh-CN.json';
import zhHKJSON from './../assets/langs/zh-HK.json';

import ObserverService from './observerService';

// import cookie from './cookie';

const TRANSLATE_LANG_CHANGED = 'TRANSLATE_LANG_CHANGED';

class Translate extends ObserverService {
    constructor () {
        super();
        this.langJSONMap = {
            'en-US': enUSJSON,
            'zh-CN': zhCNJSON,
            'zh-HK': zhHKJSON
        };

        // this.setCurrentLang('zh-CN');
        this.defaultCurrentLang = 'zh-CN';
        this.currentLang = this.defaultCurrentLang;
        this.currentLangPool = this.langJSONMap[this.currentLang];
    }

    appendPool (langKey, jsonMap) {
        this.langJSONMap[langKey] = Object.assign({}, this.langJSONMap[langKey], jsonMap);
    }

    getLang () {
        return this.currentLang;
    }

    setLang (lang) {
        if (this.currentLang !== lang && this.langJSONMap[this.currentLang]) {
            this.currentLang = lang;
            this.currentLangPool = this.langJSONMap[this.currentLang] || { };
            this.triggerEvent(TRANSLATE_LANG_CHANGED, this.currentLang);
        }
    }

    get (contentKey, params) {
        this.currentLangPool = this.langJSONMap[this.currentLang] || {};
        let text = this.currentLangPool[contentKey];
        if(text === null || text === undefined) {
            const defaultCurrentLangPool = this.langJSONMap[this.defaultCurrentLang] || {};
            text = defaultCurrentLangPool[contentKey];
            if(text === null || text === undefined) {
                text = contentKey;
            }
        }
        if(params) {
            Object.keys(params).forEach(key => {
                const reg = new RegExp(`{${key}}`, 'g');
                text = text.replace(reg, params[key]);
            })
        }

        return text;
    }

    bindChanged (callback) {
        this.bindEvent(TRANSLATE_LANG_CHANGED, callback);
    }

    unBindChanged (callback) {
        this.unbindEvent(TRANSLATE_LANG_CHANGED, callback);
    }
}

export default new Translate();
