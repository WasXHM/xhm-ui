import React, { useState } from 'react';
import PropTypes from 'prop-types';
import DropDown from '../../dropdown/index_v2';
import { classes } from '../../../utils';

const ButtonPropTypes = {
    onSelect: PropTypes.func,
    options: PropTypes.array // eg: [{name, value}]
};

// 阻止事件冒泡
function stopPropagation(e) {
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
}

const DropdownOverlay = ({ options, onSelect }) => {
    return (
        <div className="active-tabs-dropdown button-more-dropdown">
            <ul className="active-tabs-dropdown-list">
                {Array.isArray(options) &&
                    options.map((item, i) => {
                        const title = item.name || item.label || item.title;
                        return (
                            <li
                                title={title}
                                onClick={e => onSelect(e, item)}
                                key={i}
                                className="item"
                            >
                                {title}
                            </li>
                        );
                    })}
            </ul>
        </div>
    );
};

export default function ButtonMore({ onSelect, ...props }) {
    const [visible, setVisible] = useState(false);
    const count = props.options?.length;

    const handleSelect = (e, ...args) => {
        stopPropagation(e);
        setVisible(!visible);
        typeof onSelect === 'function' && onSelect(...args);
    };

    return (
        count && (
            <DropDown
                menu={<DropdownOverlay {...props} onSelect={handleSelect} />}
                onOpenChange={setVisible}
                open={visible}
                trigger={['click']}
            >
                <button
                    className={classes({
                        visible,
                        'text-button': true
                    })}
                >
                    <span className="text">{count}</span>
                    <span className="icon">
                        <i className="iconfont iconsortdown" />
                    </span>
                </button>
            </DropDown>
        )
    );
}

DropdownOverlay.propTypes = ButtonPropTypes;
ButtonMore.propTypes = ButtonPropTypes;
