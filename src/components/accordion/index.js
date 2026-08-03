import React, { useCallback, useState } from 'react';
import classNames from 'classnames';
import PropTypes from 'prop-types';

import AccordionItem, { ItemTriggerClickHandlerClass } from './AccordionItem';

const propTypes = {
    isMulti: PropTypes.bool,
    activeIndex: PropTypes.number,
    activeIndexes: PropTypes.arrayOf(PropTypes.number),
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

/**
 * @example
 * <Accordion isMulti>
 *     <Accordion.Item title="AccordionTitle1" />
 * </Accordion>
 */
function Accordion(props) {
    const { isMulti, children } = props;
    const [activeIndexes, setActiveIndexes] = useState(props.activeIndexes || []);
    const [activeIndex, setActiveIndex] = useState(props.activeIndex);

    const checkIsActive = useCallback(
        idx => {
            return isMulti ? activeIndexes?.includes(idx) : activeIndex > -1 && activeIndex === idx;
        },
        [isMulti, activeIndex, activeIndexes]
    );

    const toggleActive = useCallback(
        idx => {
            if (isMulti) {
                setActiveIndexes(
                    activeIndexes.includes(idx)
                        ? activeIndexes.filter(index => index !== idx)
                        : [...activeIndexes, idx]
                );
                return;
            }
            setActiveIndex(idx);
        },
        [activeIndexes, isMulti]
    );

    const clickAccordion = useCallback(
        (e, idx) => {
            if (e.target?.className?.includes(ItemTriggerClickHandlerClass)) {
                toggleActive(idx);
            }
        },
        [toggleActive]
    );

    const filterChildren = () => {
        return React.Children.toArray(children).filter(
            childEle => childEle?.type === AccordionItem
        );
    };

    return (
        <div className="xhm-accordion">
            {filterChildren().map((childEle, idx) => (
                <div
                    key={idx}
                    className={classNames('xhm-accordion-item-wrap', {
                        active: checkIsActive(idx)
                    })}
                    onClick={e => clickAccordion(e, idx)}
                >
                    {childEle}
                </div>
            ))}
        </div>
    );
}

Accordion.propTypes = propTypes;

Accordion.Item = AccordionItem;

export default Accordion;
