import classNames from 'classnames';
import PropTypes from 'prop-types';
import React from 'react';

export const ItemTriggerClickHandlerClass = 'J_accordion_item_handler';

const propTypes = {
    title: PropTypes.node,
    children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]).isRequired
};

function AccordionItem(props) {
    const { title, children } = props;
    return (
        <div className="cc-accordion-item">
            <div className={classNames('cc-accordion-item-title', ItemTriggerClickHandlerClass)}>
                {title}
            </div>
            <div className="cc-accordion-item-content">{children}</div>
        </div>
    );
}

AccordionItem.propTypes = propTypes;

export default AccordionItem;
