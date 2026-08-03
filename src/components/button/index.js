import React, { useCallback, useState } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';

import './theme/default.scss';

const propTypes = {
    loading: PropTypes.bool,
    disabled: PropTypes.bool,
    onClick: PropTypes.func,
    type: PropTypes.string,
    size: PropTypes.string,
    style: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.string, PropTypes.number])),
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
    onSubmit: PropTypes.func,
    icon: PropTypes.string
};

const Button = props => {
    const {
        type,
        disabled,
        loading: isLoading,
        size,
        className,
        onClick,
        children,
        icon,
        ...reset
    } = props;
    const [stateLoading, setStateLoading] = useState(false);
    const loading = stateLoading || isLoading;

    const handleClick = useCallback(
        e => {
            if (disabled || loading) {
                return;
            }
            if (!onClick || typeof onClick !== 'function') return;
            // TODO 感觉这段没必要写在这儿，直接写个 HOC 或者 hooks 封装一下就好
            const result = onClick(e);
            if (result && result instanceof Promise) {
                setStateLoading(true);
                result.finally(() => {
                    setStateLoading(false);
                });
            }
            return result;
        },
        [disabled, loading, onClick]
    );

    const classes = classNames(
        'xhm-btn',
        ['tiny', 'large'].includes(size) ? `size-${size}` : null,
        ['primary', 'cancel', 'text'].includes(type) ? `type-${type}` : null,
        {
            disabled,
            loading: stateLoading
        },
        className
    );

    return (
        <div {...reset} className={classes} onClick={handleClick}>
            {loading ? <div className="iconfont cuicon-loadingOuter" /> : null}
            { icon ? <span className={`xhm-btn-left-icon iconfont cuicon-${icon}`}></span> : null }
            <span className="label">{children}</span>
        </div>
    );
};

Button.propTypes = propTypes;

export default Button;
