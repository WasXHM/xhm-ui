/**

*** config 配置 全部非必填 ***
{
    content: 'XHM', // 文本内容
    fontSize: '16px', // 字体大小
    opacity: 0.5, // 透明度
    rotate: '-10', // 偏转角度
    color: '#ADADAD', // 字体颜色
    modalId: 'J_waterMarkModalByXHMAndDHL' // 浮层DomId
}

*** 使用方式 ***
页面引入 waterMark.js 文件
执行 waterMark(特定配置参数) 方法

每次调用会生成新的 DOM 实例， 支持传入新配置， 动态创建新实例
*/

window.waterMark = function (config) {
    // var defaultConfig = {
    //     content: '',
    //     fontSize: '16px',
    //     opacity: 0.5,
    //     rotate: '-30',
    //     color: '#E9ECF0',
    //     modalId: 'J_waterMarkModalByXHMAndDHL'
    // };

    config = config || {}; //Object.assign({}, defaultConfig, config);
    config = {
        content: config.content || '',
        fontSize: config.fontSize || '16px',
        opacity: config.opacity || 0.5,
        rotate: config.rotate || '-30',
        color: config.color || 'rgba(133,141,149,0.24)',
        modalId: config.modalId || 'J_waterMarkModalByXHMAndDHL'
    };

    var existMarkModalDom = document.getElementById(config.modalId);
    if (existMarkModalDom) {
        // return;
        document.body.removeChild(existMarkModalDom);
    }

    var markModalDom = document.createElement('div');
    markModalDom.setAttribute('id', config.modalId);
    markModalDom.style['position'] = 'fixed';
    markModalDom.style['top'] = 0;
    markModalDom.style['left'] = 0;
    markModalDom.style['bottom'] = 0;
    markModalDom.style['right'] = 0;
    markModalDom.style['background-color'] = 'transparent';
    markModalDom.style['pointer-events'] = 'none';
    markModalDom.style['z-index'] = 9999;
    markModalDom.style['overflow'] = 'hidden';

    var markContentDom = document.createElement('span');

    markContentDom.style['position'] = 'relative';
    markContentDom.style['display'] = 'inline-block';
    // markContentDom.style['max-width'] = '33%';
    // markContentDom.style['min-width'] = '400px';
    markContentDom.style['padding'] = '80px 0';
    markContentDom.style['height'] = '120px';
    markContentDom.style['width'] = '240px';
    markContentDom.style['text-align'] = 'center';

    markContentDom.style['opacity'] = config.opacity;
    markContentDom.style['pointer-events'] = 'none';

    var markContentTxtDom = document.createElement('span');
    markContentTxtDom.innerHTML = config.content;
    markContentTxtDom.style['position'] = 'absolute';
    markContentTxtDom.style['display'] = 'inline-block';
    markContentTxtDom.style['pointer-events'] = 'none';
    markContentTxtDom.style['top'] = '50%';
    markContentTxtDom.style['left'] = '50%';
    markContentTxtDom.style['transform'] = 'translate(-50%, -50%) rotate(' + config.rotate + 'deg)';
    markContentTxtDom.style['font-size'] = config.fontSize;
    markContentTxtDom.style['color'] = config.color;

    markContentDom.appendChild(markContentTxtDom);

    // return

    var contentHtml = markContentDom.outerHTML;
    var rowContentHtml = '';
    for (var i = 0; i < 40; i++) {
        rowContentHtml += contentHtml;
    }
    var rowContentDom = document.createElement('div');
    rowContentDom.innerHTML = rowContentHtml;
    rowContentDom.style['overview'] = 'hidden';
    rowContentDom.style['white-space'] = 'nowrap';

    var allContentHtml = '';
    for (var j = 0; j < 40; j++) {
        // j % 2 && (rowContentDom.style['padding-left'] = '40px');
        rowContentDom.style['padding-left'] = j % 2 ? '120px' : '0px';

        allContentHtml += rowContentDom.outerHTML;
    }

    markModalDom.innerHTML = allContentHtml;

    document.body.appendChild(markModalDom);
};
