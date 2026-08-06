import Utils from './../utils';

class DynamicCSSGenerater {
    constructor (id, rollerStylesMap) {
        this.CSS_DOM_ID = id || 'CCANT_THEME';
        this.rollerStylesMap = rollerStylesMap || {};

        this.config = {
            'primary-color-600': '',
            'primary-color-60': '',
            'primary-color': '',
            'accent-color-600': '',
            'accent-color-60': '',
            'accent-color': '',
            'warn-color': '',
            'error-color': ''
        };

        this.cssNodeStore = {};
    }

    deploy (config, customRollerStylesMap) {
        this.config = Object.assign({}, this.config, config || {});
        this.config['primary-color'] = Utils.getOpacityColor(this.config['primary-color'], 1) || this.config['primary-color'];
        this.config['primary-color-60'] = (Utils.getOpacityColor(this.config['primary-color'], 0.06));
        this.config['primary-color-600'] = (Utils.getOpacityColor(this.config['primary-color'], 0.6));
        this.config['accent-color'] = Utils.getOpacityColor(this.config['accent-color'], 1) || this.config['accent-color'];
        this.config['accent-color-60'] = (Utils.getOpacityColor(this.config['accent-color'], 0.06));
        this.config['accent-color-600'] = (Utils.getOpacityColor(this.config['accent-color'], 0.6));
        this.config['warn-color'] = Utils.getOpacityColor(this.config['warn-color'], 1) || this.config['warn-color'];
        this.config['error-color'] = Utils.getOpacityColor(this.config['error-color'], 1) || this.config['error-color'];

        this.styleDom = document.getElementById(this.CSS_DOM_ID);
        if (!this.styleDom) {
            this.styleDom = document.createElement('style');
            this.styleDom.setAttribute('id', this.CSS_DOM_ID);
            this.styleDom.setAttribute('type', 'text/css');
            let headDom = document.head || document.getElementsByTagName('head')[0];
            headDom.appendChild(this.styleDom);
        }
        this.styleDom.innerHTML = '';

        let rollerStylesMap = Object.assign(this.rollerStylesMap, customRollerStylesMap || {});

        Object.keys(rollerStylesMap).map(tRSClass => {
            this.append(tRSClass, rollerStylesMap[tRSClass]);
        });
    }

    formatCSSContext (cssName, styles) {
        if (!styles) { return null; }

        let stylesContext = '';

        if (typeof styles === 'string') {
            stylesContext = styles;
            // return `${cssName} {${styles}}`;
        }
        if (typeof styles === 'object') {
            let keys = Object.keys(styles);

            stylesContext = keys.map(function (prop) { return `${prop}: ${styles[prop]};`; }).join('');
            // return `${cssName} {${stylesContext}}`;
        }

        return stylesContext;
    }

    generateCSSContext (cssName, styles) {
        if (!styles) { return null; }

        let stylesContext = this.formatCSSContext(cssName, styles);

        this.rollerStylesMap[cssName] = stylesContext;

        stylesContext = this.replaceVariables(stylesContext);
        if (!stylesContext) { return null; }

        return `${cssName} {${stylesContext}}`;
    }

    append (cssName, styles) {
        if (!this.styleDom) {
            let stylesContext = this.formatCSSContext(cssName, styles);
            this.rollerStylesMap = this.rollerStylesMap || {};
            this.rollerStylesMap[cssName] = stylesContext;
            return;
        }

        let cssContext = this.generateCSSContext(cssName, styles);

        if (!cssContext) {
            return null;
        }

        let cssTextNode = document.createTextNode(cssContext);
        this.styleDom.appendChild(cssTextNode);

        return cssTextNode;
    }

    replaceVariables (context) {
        let stylesContext = context;
        let variableKeys = Object.keys(this.config);
        for (let i = 0; i < variableKeys.length; i++) {
            let vKey = variableKeys[i];
            let vValue = this.config[vKey] || '';
            stylesContext = stylesContext.replace(new RegExp(`\\$${vKey}`, 'gm'), vValue);
        }
        return stylesContext;
    }
}

export default DynamicCSSGenerater;
