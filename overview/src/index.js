import React from 'react';
import ReactDom from 'react-dom';

import { ThemeRollerWrapper, Utils, trackVisit } from 'xhm-ui';
import App from './modules/app';
import './assets/index.scss';

import enUSJSON from './l10n/en-US.json';
import zhHKJSON from './l10n/zh-HK.json';

Utils.appendTranslatePool('en-US', enUSJSON);
Utils.appendTranslatePool('zh-HK', zhHKJSON);
Utils.setTranslateLang(Utils.cookie.get('lang') || 'zh-CN');

Utils.deployTheme({
    'primary-color': '#1890ff',
    'warn-color': 'gold',
    'error-color': '#f08080'
});

ReactDom.render(
    <ThemeRollerWrapper>
        <App />
    </ThemeRollerWrapper>,
    document.getElementById('root')
);

void trackVisit(process.env.ANALYTICS_URL);
