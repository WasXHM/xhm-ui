import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Button from './../button';
import DropDown from './../dropdown/index_v2';
import Select from './../select/super-select';
import Tree, { CheckableTree } from './../tree';
import DateRangePicker, { DateRangePickerWithHoldPanel } from './../date-range-picker';

import { classes } from './../../utils';

import CoreTable from './sort';

class Table extends CoreTable {
    constructor(props) {
        super(props);
    }

    /** RENDER METHODS **/

    renderOperations(column, idx) {
        return [
            CoreTable.prototype.renderOperations.call(this, column, idx),
            this.renderFilter(column, idx)
        ];
    }

    renderFilter(column, idx) {
        let filter = column.filter;

        if (filter && filter.enable !== false) {
            let triggerFilterChange = function (value) {
                // debugger;
                filter.value = value;
                filter.onChange &&
                    typeof filter.onChange === 'function' &&
                    filter.onChange(filter.value);
            };

            return (
                <ColumnFilter
                    key={idx}
                    type={filter.type}
                    search={filter.search}
                    bulk={filter.bulk}
                    value={filter.value}
                    dataSource={filter.dataSource}
                    render={filter.render}
                    onChange={triggerFilterChange}
                />
            );
        }
        return null;
    }
}

const propTypes = {
    value: PropTypes.any,
    dataSource: PropTypes.arrayOf(PropTypes.object),
    onChange: PropTypes.func,
    rowSelection: PropTypes.arrayOf(PropTypes.object),
    type: PropTypes.string,
    render: PropTypes.func,
    search: PropTypes.bool,
    bulk: PropTypes.bool
};

class ColumnFilter extends Component {
    constructor(props) {
        super(props);

        this.state = {
            dropToggle: false,
            value: this.props.value,
            search: this.props.search,
            bulk: this.props.bulk
        };
        this.openToggle = this.toggleDrop.bind(this, true);
        this.closeToggle = this.toggleDrop.bind(this, false);
        this.valueChanged = this.valueChanged.bind(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            if (newProps.value !== this.state.value) {
                this.setState({ value: newProps.value });
            }
        }
    }

    toggleDrop(toggle) {
        if (toggle !== this.state.dropToggle) {
            this.setState({ dropToggle: toggle });
        }
    }

    valueChanged(value) {
        this.setState({ value: value }, () => {
            this.props.onChange &&
                typeof this.props.onChange === 'function' &&
                this.props.onChange(this.state.value);
        });
    }

    filterComponentSwitcher() {
        if (this.props.render && typeof this.props.render === 'function') {
            return this.props.render;
        }
        if (this.props.dataSource) {
            return DataSourceFilterComponent;
        }
        if (this.props.type === 'date-range') {
            // TODO: DateRange FilterComponent
            return DateRangeFilterComponent;
            // return null;
        }
    }

    render() {
        let dataSource = this.props.dataSource;
        let ColumnFilterComponent = this.filterComponentSwitcher();

        let isActive = Array.isArray(this.state.value) ? this.state.value.length > 0 : !!this.state.value;

        return (
            <span
                className={classes({
                    'xhm-column-filter-container': true,
                    active: isActive
                })}
                onClick={this.setDirection}
            >
                {ColumnFilterComponent ? (
                    <DropDown
                        trigger={['click']}
                        visible={this.state.dropToggle}
                        onClosed={this.closeToggle}
                        onVisibleChange={visible => this.setState({dropToggle: visible})}
                        withArrow
                        offset={{ left: -13 }}
                    >
                        <i className="iconfont cuicon-filter1 filter" onClick={this.openToggle} />
                        <div className="xhm-table-column-filter-popup-container popup-container" style={{ padding: this.props.type === 'date-range' ? '0 1px' : '0 4px' }}>
                            <ColumnFilterComponent
                                search={this.state.search}
                                bulk={this.state.bulk}
                                value={this.state.value}
                                dataSource={dataSource}
                                close={this.closeToggle}
                                onChange={this.valueChanged}
                            />
                        </div>
                    </DropDown>
                ) : null}
            </span>
        );
    }
}
ColumnFilter.propTypes = propTypes;

const dataSourceFilterComponentPropTypes = {
    search: PropTypes.bool,
    bulk: PropTypes.bool,
    value: PropTypes.any,
    dataSource: PropTypes.arrayOf(PropTypes.object),
    onChange: PropTypes.func,
    close: PropTypes.func
};

class DataSourceFilterComponent extends Component {
    constructor(props) {
        super(props);
        this.state = {
            selectedValue: [].concat(this.props.value || []),
            search: this.props.search,
            bulk: this.props.bulk
        };

        this.selectData = this.selectData.bind(this);
        this.submit = this.submit.bind(this);
        this.cancel = this.cancel.bind(this);
    }

    selectData(value, checked) {
        let selectedValue = this.state.selectedValue;

        if (checked) {
            selectedValue.avoidRepeatedPush(value);
        } else {
            selectedValue.remove(value);
        }

        this.setState({ selectedValue: selectedValue });
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            if (!Array.prototype.contentEqual(newProps.value, this.state.selectedValue)) {
                this.setState({ selectedValue: newProps.value });
            }
        }
    }

    submit() {
        let selectedValue =
            this.state.selectedValue && this.state.selectedValue.length > 0
                ? this.state.selectedValue
                : null;
        this.props.onChange &&
            typeof this.props.onChange === 'function' &&
            this.props.onChange(selectedValue);
        this.props.close && typeof this.props.close === 'function' && this.props.close();
    }

    cancel() {
        this.props.close && typeof this.props.close === 'function' && this.props.close();
    }

    render() {
        let dataSource = this.props.dataSource || [];

        return (
            <div>
                <div className="xhm-table-filter-selector">
                    {false && dataSource.map(data => (
                        <div key={data.name}>
                            <Select.Option
                                value={data.value}
                                multi
                                visible
                                selected={!!(this.state.selectedValue.indexOf(data.value) > -1)}
                                onCheckChanged={checked => this.selectData(data.value, checked)}
                            >
                                {data.name}
                            </Select.Option>
                        </div>
                    ))}
                    <CheckableTree
                        bulk={this.state.bulk}
                        search={this.state.search}
                        list={dataSource.map(data => ({ id: data.value, name: data.name }))}
                        checkedIds={this.state.selectedValue}
                        onCheckChanged={checkedIds => this.setState({ selectedValue: checkedIds })}
                     />
                </div>
                <div className="xhm-table-filter-btn-container">
                    <Button type="cancel" size="tiny" onClick={this.cancel}>
                        取消
                    </Button>
                    <Button size="tiny" onClick={this.submit}>
                        确定
                    </Button>
                </div>
            </div>
        );
    }
}
DataSourceFilterComponent.propTypes = dataSourceFilterComponentPropTypes;

class DateRangeFilterComponent extends Component {
    constructor(props) {
        super(props);

        this.submit = this.submit.bind(this);
    }

    submit (value) {
        console.log('SUBMIT VALUE', value);
        this.props.onChange &&
            typeof this.props.onChange === 'function' &&
            this.props.onChange(value);

        this.props.close && typeof this.props.close === 'function' && this.props.close();
    }

    render() {
        return (
            <div className="xhm-table-filter-date-range-pick">
                <DateRangePickerWithHoldPanel calendarVisible value={this.props.value} onChange={this.submit}/>
            </div>
        );
    }
}

DateRangeFilterComponent.propTypes = {
    value: PropTypes.any,
    onChange: PropTypes.func,
    close: PropTypes.func
};



export default Table;
