import React from 'react';
import PropTypes from 'prop-types';
import { classes } from '../../../utils';
import { statusEnum } from '../constant';

const contentPropTypes = {
    tabId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    className: PropTypes.oneOfType([PropTypes.string]),
    status: PropTypes.oneOf(statusEnum),
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

const Content = ({ children, className }) => {
    return (
        <div
            className={classes({
                'xhm-active-tabs-content': true,
                className
            })}
        >
            {children}
        </div>
    );
};

Content.propTypes = contentPropTypes;

export default Content;
