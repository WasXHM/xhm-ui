// import dynamicCSSGenerater from './'

const ThemeRollerStylesMap = {
    // active-tabs
    '.active-tabs-nav .wrapper .nav-underline': 'background-color: $primary-color;',
    '.active-tabs-nav .item .status': 'color: $primary-color;',
    '.active-tabs-nav .item-actions .button:hover': 'color: $primary-color;',
    '.active-tabs-dropdown-list .item:hover': 'background: $primary-color-60;',

    // button
    '.cc-btn:not(.type-primary):not(.disabled):hover': 'color: $primary-color;',
    '.cc-btn:not(.type-text):not(.disabled):not(.loading):hover': 'border-color: $primary-color;',
    '.cc-btn.type-primary': 'background: $primary-color;',
    '.cc-btn.type-text': 'color: $primary-color;',
    '.cc-btn.type-text:hover': 'color: $primary-color;',
    '.cc-btn.type-primary:not(.disabled):hover': 'background: $primary-color;',

    // calendar
    '.cc-calendar .cc-calendar-header .cc-calendar-header-month-label:hover': 'color: $primary-color;',
    '.cc-calendar .cc-calendar-date-week-row .cc-calendar-date-day-piece:not(.week-label):not(.selected).not(.disabled):hover .date-number-wrap': 'color: $primary-color; background: $primary-color-60;',
    '.cc-calendar .cc-calendar-date-week-row .cc-calendar-date-day-piece.is-today .date-number-wrap': 'border: 1px solid $primary-color; color: $primary-color;',
    '.cc-calendar .cc-calendar-date-week-row .cc-calendar-date-day-piece.current.selected .date-number-wrap': 'background: $primary-color; border: 1px solid $primary-color;',
    '.cc-calendar .cc-calendar-date-month-row .cc-calendar-date-month-piece:not(.selected):hover .month-label-wrap': 'color: $primary-color;',
    '.cc-calendar .cc-calendar-date-month-piece.selected .month-label-wrap': 'background: $primary-color;',
    '.cc-calendar .cc-calendar-today-btn': 'color: $primary-color;',
    '.cc-calendar .cc-calendar-date-week-row .cc-calendar-date-day-piece.current.covered .cc-calendar-date-day-piece-rect' : 'background: $primary-color-60;',
    '.cc-calendar .cc-calendar-date-week-row .cc-calendar-date-day-piece.current.hover-covered .cc-calendar-date-day-piece-rect': 'border-color: $primary-color-600;',

    // date-picker
    '.cc-time-picker .cc-time-now-btn': 'color: $primary-color;',
    '.cc-time-picker .cc-time-submit-btn': 'background: $primary-color;',
    '.cc-datetime-picker-drops-footer .cc-datetime-now-btn': 'color: $primary-color;',
    '.cc-datetime-picker-drops-footer .cc-datetime-submit-btn': 'background: $primary-color;',

    // dialog
    '.cc-dialog .cc-dialog-footer .cc-dialog-confirm-btn': 'border: 1px solid $primary-color; background: $primary-color;',

    // form
    '.cc-form-input-wrap:not(.invalid).focus': 'border-color: $primary-color;',
    '.cc-radiobox.selected .radio-icon': 'color: $primary-color;',
    '.cc-checkbox.selectedsome,.cc-checkbox.selected .check-icon': 'color: $primary-color;',

    // piece
    '.cc-piece': 'background: $primary-color-60;',

    // select
    '.cc-select-option-wrapper:not(.disabled) .cc-select-option.selected': 'color: $primary-color;',
    '.cc-select-option-wrapper:not(.disabled):hover': 'background: $primary-color-60;',
    '.cc-select-option-wrapper.selected': 'background: $primary-color-60;',
    '.cc-select-option-wrapper.selected .cc-select-option': 'color: $primary-color; font-weight: 500;',
    '.multi-operations-wrap .multi-selectall,.multi-cancelselectall': 'color: $primary-color;',
    '.cc-select-dropdown.popup-container .super-tree-wrapper .group-tree-node .tree-node-content.selected': 'border-left-color: transparent;',

    // table
    '.cc-table .cc-column-filter-container.active .filter': 'color: $primary-color;',

    // tab
    '.cc-tabs .tabs-nav .tabs-nav-title.active:after': 'background: $primary-color;',
    '.cc-tabs .tabs-nav .tabs-nav-title.active': 'color: $primary-color;',

    // timer
    '.cc-timer .cc-time-row:not(.selected):hover': 'background: $primary-color-60; color: $primary-color;',
    '.cc-timer .cc-time-row.selected': 'background: $primary-color;',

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
    '.cc-select-wrapper.cc-form-input-wrap.actived': 'border: 1px solid $primary-color-600; box-shadow: 0px 0px 2px 0px $primary-color;',

    // loadingDimmer
    '.loading-dimmer .loading-icon': 'color: $primary-color;',

    // common highlighter
    '.hover-highlighter:not(.disabled):hover': 'color: $primary-color; background-color: $primary-color-60;',

    // message
    '.cc-dialog.cc-message.success': 'color: $primary-color; box-shadow: 0px 0px 4px 0px $primary-color;',
    '.cc-dialog.cc-message.warn': 'color: $warn-color; box-shadow: 0px 0px 4px 0px $warn-color;',
    '.cc-dialog.cc-message.error': 'color: $error-color; box-shadow: 0px 0px 4px 0px $error-color;',
}

export default ThemeRollerStylesMap;
