import React from 'react';
import ReactDom from 'react-dom';

import { WaterMark, Utils, ThemeRollerContainer, ThemeRollerWrapper } from 'xhm-ui';
import App from './modules/app';
import './assets/index.scss';

// import zhCNJSON from './l10n/zh-CN.json';
import enUSJSON from './l10n/en-US.json';
import zhHKJSON from './l10n/zh-HK.json';

Utils.appendTranslatePool('en-US', enUSJSON);
Utils.appendTranslatePool('zh-HK', zhHKJSON);
Utils.setTranslateLang(Utils.cookie.get('lang') || "zh-CN");

Utils.deployTheme({
    // 'primary-color': 'rgba(244, 156, 0, 1)',
    'warn-color': 'gold',
    'error-color': '#f08080',
    'primary-color': '#1890ff',
    // 'primary-color': '#000',
    "header-background-color": "rgb(0, 0, 0)",
    "primary-button-background-color": "#F5E003"
    // 'accent-color': '',
}, {
    '.favorite-tag': 'color: $primary-color; background: $primary-color-60;',
    '.page .page-content-body .content-important': 'color: $primary-color;',
    '.panel-operations .iconfont.active': 'color: $primary-color;',
    '.slider .selected': 'color: $primary-color; background-color: $primary-color-60;',
    '.overview-component-title': 'color: $primary-color;',
    // '.cc-btn.type-primary': 'background-color: $primary-button-background-color;'
});

// window['TEST_TYPE_INSTANCE'] = function () { return (<div>TTTT</div>); };
const T = class TC extends React.Component { render () { return <div>TA</div> } }
window['TEST_TYPE_INSTANCE'] = T; //<T />;
// window['TEST_TYPE_INSTANCE'] = function () { return (<div>TTTT</div>); };

const HighApp = ThemeRollerContainer(App);

ReactDom.render(
    <ThemeRollerWrapper>
        <App></App>
        <WaterMark content="admin" />
    </ThemeRollerWrapper>,

    document.getElementById('root')
);

// Utils.addCssRule('.favorite-tag', 'color: $primary-color; background: $primary-color-60;');
// Utils.addCssRule('.page .page-content-body .content-important', 'color: $primary-color;');
// Utils.addCssRule('.panel-operations .iconfont.active', 'color: $primary-color;');
// Utils.addCssRule('.slider .selected', 'color: $primary-color; background-color: $primary-color-60;');
// Utils.addCssRule('.overview-component-title', 'color: $primary-color;');

// Utils.addCssRule('', '');
// Utils.addCssRule('', '');
