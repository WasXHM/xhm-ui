// TODO
// 必要性貌似不大

import React, { Component } from 'react';
import PropTypes from 'prop-types';

const Label = function (props) {
    return <span></span>;
};

Label.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string
};

export default Label;
