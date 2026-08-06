import React from 'react';
import PropTypes from 'prop-types';

import Utils from './../../utils';

function HilightTextWrapper (props) {
    // 后续可支持渗透所有子元素文本
    let keyword = props.keyword;
    let childEle = props.children;
    let hilightStyle = props.hilightStyle || { fontWeight: 500, color: Utils.getThemeColors('primary-color') };

    if (
        childEle && typeof childEle === 'string'
        && keyword && (childEle.indexOf(keyword) > -1)
    ) {
        let splitTxtPieces = childEle.split(keyword);
        let splitElements = [];
        for (let i = 0; i < splitTxtPieces.length; i++) {
            splitElements.push(splitTxtPieces[i]);
            (i < (splitTxtPieces.length - 1)) && splitElements.push(<span style={hilightStyle}>{keyword}</span>);
        }

        return splitElements;
    }

    return childEle;
}

HilightTextWrapper.propTypes = {
    keyword: PropTypes.string,
    hilightStyle: PropTypes.object,
    children: PropTypes.node
};

export default HilightTextWrapper;
