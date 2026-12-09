// import dynamicCSSGenerater from './'

const ThemeRollerStylesMap = {
    // accordion
    '.xhm-accordion .xhm-accordion-item-title': 'background-color: $primary-color-60; color: $primary-color;',

    // active-tabs
    '.active-tabs-nav .wrapper .nav-underline': 'background-color: $primary-color;',
    '.active-tabs-nav .item .status': 'color: $primary-color;',
    '.active-tabs-nav .item-actions .button:hover': 'color: $primary-color;',
    '.active-tabs-dropdown-list .item:hover': 'background: $primary-color-60;',

    // button
    '.xhm-btn:not(.type-primary):not(.disabled):hover': 'color: $primary-color;',
    '.xhm-btn:not(.type-text):not(.disabled):not(.loading):hover': 'border-color: $primary-color;',
    '.xhm-btn.type-primary': 'background: $primary-color;',
    '.xhm-btn.type-text': 'color: $primary-color;',
    '.xhm-btn.type-text:hover': 'color: $primary-color;',
    '.xhm-btn.type-primary:not(.disabled):hover': 'background: $primary-color;',

    // calendar
    '.xhm-calendar .xhm-calendar-header .xhm-calendar-header-month-label:hover': 'color: $primary-color;',
    '.xhm-calendar .xhm-calendar-date-week-row .xhm-calendar-date-day-piece:not(.week-label):not(.selected).not(.disabled):hover .date-number-wrap': 'color: $primary-color; background: $primary-color-60;',
    '.xhm-calendar .xhm-calendar-date-week-row .xhm-calendar-date-day-piece.is-today .date-number-wrap': 'border: 1px solid $primary-color; color: $primary-color;',
    '.xhm-calendar .xhm-calendar-date-week-row .xhm-calendar-date-day-piece.current.selected .date-number-wrap': 'background: $primary-color; border: 1px solid $primary-color;',
    '.xhm-calendar .xhm-calendar-date-month-row .xhm-calendar-date-month-piece:not(.selected):hover .month-label-wrap': 'color: $primary-color;',
    '.xhm-calendar .xhm-calendar-date-month-piece.selected .month-label-wrap': 'background: $primary-color;',
    '.xhm-calendar .xhm-calendar-today-btn': 'color: $primary-color;',
    '.xhm-calendar .xhm-calendar-date-week-row .xhm-calendar-date-day-piece.current.covered .xhm-calendar-date-day-piece-rect' : 'background: $primary-color-60;',
    '.xhm-calendar .xhm-calendar-date-week-row .xhm-calendar-date-day-piece.current.hover-covered .xhm-calendar-date-day-piece-rect': 'border-color: $primary-color-600;',

    // date-picker
    '.xhm-time-picker .xhm-time-now-btn': 'color: $primary-color;',
    '.xhm-time-picker .xhm-time-submit-btn': 'background: $primary-color;',
    '.xhm-datetime-picker-drops-footer .xhm-datetime-now-btn': 'color: $primary-color;',
    '.xhm-datetime-picker-drops-footer .xhm-datetime-submit-btn': 'background: $primary-color;',

    // dialog
    '.xhm-dialog .xhm-dialog-footer .xhm-dialog-confirm-btn': 'border: 1px solid $primary-color; background: $primary-color;',

    // form
    '.xhm-form-input-wrap:not(.invalid).focus': 'border-color: $primary-color;',
    '.xhm-radiobox.selected .radio-icon': 'color: $primary-color;',
    '.xhm-checkbox.selectedsome,.xhm-checkbox.selected .check-icon': 'color: $primary-color;',

    // piece
    '.xhm-piece': 'background: $primary-color-60;',

    // select
    '.xhm-select-option-wrapper:not(.disabled) .xhm-select-option.selected': 'color: $primary-color;',
    '.xhm-select-option-wrapper:not(.disabled):hover': 'background: $primary-color-60;',
    '.xhm-select-option-wrapper.selected': 'background: $primary-color-60;',
    '.xhm-select-option-wrapper.selected .xhm-select-option': 'color: $primary-color; font-weight: 500;',
    '.multi-operations-wrap .multi-selectall,.multi-cancelselectall': 'color: $primary-color;',
    '.xhm-select-dropdown.popup-container .super-tree-wrapper .group-tree-node .tree-node-content.selected': 'border-left-color: transparent;',

    // table
    '.xhm-table .xhm-column-filter-container.active .filter': 'color: $primary-color;',

    // tab
    '.xhm-tabs .tabs-nav .tabs-nav-title.active:after': 'background: $primary-color;',
    '.xhm-tabs .tabs-nav .tabs-nav-title.active': 'color: $primary-color;',

    // timer
    '.xhm-timer .xhm-time-row:not(.selected):hover': 'background: $primary-color-60; color: $primary-color;',
    '.xhm-timer .xhm-time-row.selected': 'background: $primary-color;',

    // tree
    '.super-tree-wrapper .group-tree-node .tree-node-content.selected .tree-node-name': 'color: $primary-color;',
    [`.super-tree-wrapper .group-tree-node .tree-node-content.selected .other-info,
    .super-tree-wrapper .group-tree-node .tree-node-content.selected .tree-icon-a-d,
    .super-tree-wrapper .group-tree-node .tree-node-content.selected .tree-icon-a-r,
    .super-tree-wrapper .group-tree-node .tree-node-content.selected .tree-node-name,
    .super-tree-wrapper .group-tree-node .tree-node-content.selected .tree-icon-a-folder,
    .super-tree-wrapper .group-tree-node .tree-node-content.selected .icon-folder1`]: 'color: $primary-color;',
    '.super-tree-wrapper .group-tree-node .tree-node-content.selected': 'border-left: 2px solid $primary-color; background: $primary-color-60;',
    '.tree-node-name span.matched': 'color: $primary-color;',
    '.super-tree-wrapper .group-tree-node .tree-node-content:not(.disabled):hover,.tree-node-content:not(.disabled).active': 'background-color: $primary-color-60;',
    '.xhm-select-wrapper.xhm-form-input-wrap.actived': 'border: 1px solid $primary-color-600; box-shadow: 0px 0px 2px 0px $primary-color;',

    // loadingDimmer
    '.loading-dimmer .loading-icon': 'color: $primary-color;',

    // common highlighter
    '.hover-highlighter:not(.disabled):hover': 'color: $primary-color; background-color: $primary-color-60;',

    // message
    '.xhm-dialog.xhm-message.success': 'color: $primary-color; box-shadow: 0px 0px 4px 0px $primary-color;',
    '.xhm-dialog.xhm-message.warn': 'color: $warn-color; box-shadow: 0px 0px 4px 0px $warn-color;',
    '.xhm-dialog.xhm-message.error': 'color: $error-color; box-shadow: 0px 0px 4px 0px $error-color;',
}

export default ThemeRollerStylesMap;
