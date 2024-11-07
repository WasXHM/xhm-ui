import React from 'react';
import PropTypes from 'prop-types';
import DropDown from '../../dropdown/index_v2';

const ButtonPropTypes = {
    onClose: PropTypes.func,
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    closeActions: PropTypes.array
};

// 阻止事件冒泡
function stopPropagation(e) {
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
}

const DropdownOverlay = ({ id: tabId, closeActions }) => {
    return (
        <div className="active-tabs-dropdown">
            <ul className="active-tabs-dropdown-list">
                {Array.isArray(closeActions) &&
                    closeActions.map((action, i) => {
                        const show = action && typeof action.handler === 'function';
                        return (
                            show && (
                                <li
                                    onClick={e => {
                                        stopPropagation(e);
                                        action.handler(tabId);
                                    }}
                                    key={i}
                                    className="item"
                                >
                                    {action.label || action.name || action.title}
                                </li>
                            )
                        );
                    })}
            </ul>
        </div>
    );
};

export default function ButtonClose(props) {
    const { onClose, closeActions, id } = props;
    const handleClose = e => {
        stopPropagation(e);
        typeof onClose === 'function' && onClose(id);
    };
    return Array.isArray(closeActions) ? (
        <DropDown menu={<DropdownOverlay {...props} />} trigger={['click']}>
            <button onClick={e => stopPropagation(e)}>
                <i className="iconfont iconcancel" />
            </button>
        </DropDown>
    ) : (
        <button onClick={handleClose}>
            <i className="iconfont iconcancel" />
        </button>
    );
}

DropdownOverlay.propTypes = ButtonPropTypes;
ButtonClose.propTypes = ButtonPropTypes;
