import React from 'react';
import PropTypes from 'prop-types';
import { classes } from './../../utils';

const Piece = function (props) {
    const { className, children, onDelete, ...reset } = props;

    return (
        <span className={classes({ [className]: true, 'cc-piece': true })} {...reset}>
            {children}
            {onDelete && (
                <span className="cc-piece-delete" onClick={onDelete}>
                    <span className="iconfont cuicon-cancel"></span>
                </span>
            )}
        </span>
    );
};

Piece.propTypes = {
    className: PropTypes.string,
    onDelete: PropTypes.func,
    children: PropTypes.node.isRequired
};

export default Piece;
