import React, { Component } from 'react';
// import Input from './../form/input';
import DropDown from './../dropdown/index_v2';

import { getAbsolutePos } from './../../utils';

import { classes, cloneExtendNestedChildren, getElementTextContent } from './../../utils';

import Checkbox from './../form/checkbox/checkbox';
import Tw from './../translate';

/**
    PROPS: {
        dataList: 可选范围列表,
        value: 选中值,
        valueGetter: 从可选列表元素中取得value的方法
        labelGetter: 从可选列表元素中取得label的方法
        searchAble: 是否支持搜索
        disabled: 不可用状态
        name: Form表单标识name(非必填)
        multi: 是否多选模式 默认 false
    },

    dataList: [{ // 默认 支持 value，label 结构 ( 在 valueGetter 没有设置的情况下， 默认给到 valueGetter = item => item.value )
        value: 'boboChicken',
        label: '钵钵鸡',
        disabled: true
    }, {
        value: 'fish',
        label: '烤鱼'
    }]
    dataList: [ // 默认 支持 简单字符串 结构
        'boboChicken',
        'fish'
    ]

**/
class Select extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.dataList = this.props.dataList;
        this.state.value = this.props.value;
        this.state.searchAble = !!this.props.searchAble;
        this.state.multi = this.props.multi;
        this.state.disabled = !!this.props.disabled;
        this.valueGetter = this.props.valueGetter;
        this.labelGetter = this.props.labelGetter;

        this.children = this.props.children;

        this.dataMode = !!this.state.dataList;

        if (this.dataMode) {
            this.checkDataStructure();
        } else {
            this.manageOptionsDataMap();
        }

        this.state.dropToggle = false;
        this.state.dropPosition = 'bottom';
        this.toggleDropDown = this.toggleDropDown.bind(this);
        this.closeDropDown = this.closeDropDown.bind(this);
        this.state.predicate = '';
        this.state.delayPredicate = '';
        this.predicateChanged = this.predicateChanged.bind(this);

        this.trigerFromOptionChanged = this.trigerFromOptionChanged.bind(this);

        this.selectAll = this.selectAll.bind(this);
        this.cancelSelectAll = this.cancelSelectAll.bind(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            if (newProps.dataList) {
                if (this.state.dataList !== newProps.dataList) {
                    this.state.dataList = newProps.dataList;
                    this.dataMode = !!this.state.dataList;

                    this.checkDataStructure();
                    this.setState({ dataList: this.state.dataList });
                }
            }
        }
        if (!this.dataMode) {
            this.manageOptionsDataMap();
        }
        if (newProps && newProps.value) {
            this.setState({
                value: newProps.value
            });
        }
    }

    checkDataStructure() {
        let dataList = this.state.dataList || [];
        let dataItem = dataList && dataList[0];
        let valueGetter = this.valueGetter;
        let labelGetter = this.labelGetter;
        let disabledGetter = this.disabledGetter;
        if (dataItem) {
            if (typeof dataItem == 'string' || typeof dataItem == 'number') {
                !valueGetter &&
                    (valueGetter = function (dataItem) {
                        return dataItem;
                    });
                !labelGetter &&
                    (labelGetter = function (dataItem) {
                        return dataItem;
                    });
            }
            if (typeof dataItem == 'object') {
                if (!valueGetter && (dataItem.value || dataItem.key)) {
                    valueGetter = function (dataItem) {
                        return dataItem.value || dataItem.key;
                    };
                }
                if (!labelGetter && (dataItem.label || dataItem.name)) {
                    labelGetter = function (dataItem) {
                        return dataItem.label || dataItem.name;
                    };
                }
                !disabledGetter &&
                    (disabledGetter = function (dataItem) {
                        return dataItem.disabled;
                    });
            }
        }
        this.valueGetter = valueGetter;
        this.labelGetter = labelGetter;
        this.disabledGetter = disabledGetter;
    }

    manageOptionsDataMap() {
        this.children = this.props.children;
        let children = this.children || [];
        let dataList = [];

        children = cloneExtendNestedChildren(
            children,
            childEle => childEle.type == Option,
            (childEle, idx) => {
                let childProps = childEle.props || {};
                let textContent = getElementTextContent(childEle);

                dataList.push({ value: childProps.value, label: textContent });
            }
        );

        this.state.dataList = dataList;
        this.checkDataStructure();
    }

    checkValueSelected(value) {
        let selected = false;
        if (this.state.value) {
            if (this.state.multi) {
                let selectedValues = Array.isArray(this.state.value)
                    ? this.state.value
                    : [this.state.value];
                selected = selectedValues.indexOf(value) > -1;
            } else {
                selected = this.state.value == value;
            }
        }
        return selected;
    }

    manageSelectOptionsChildren() {
        this.manageOptionsDataMap();
        let children = this.children || [];

        children = cloneExtendNestedChildren(
            children,
            childEle => childEle.type == Option,
            (childEle, idx) => {
                let childProps = childEle.props || {};

                let selected = this.state.value
                    ? this.checkValueSelected(childProps.value)
                    : !!childProps.selected;

                let __parentInjectChange__ = (value, checked) =>
                    this.trigerFromOptionChanged(value, checked);
                let textContent = getElementTextContent(childEle);
                let visible =
                    !this.state.delayPredicate ||
                    textContent.indexOf(this.state.delayPredicate) > -1;

                return Object.assign({}, childProps, {
                    selected,
                    __parentInjectChange__,
                    visible,
                    __multi__: this.state.multi
                });
            }
        );

        this.children = children;
    }

    renderDataListItems() {
        return this.props.loading ? (
            <div>Loading...</div>
        ) : (
            <div>
                {this.state.dataList &&
                    this.state.dataList.map((data, idx) => (
                        <Option
                            key={idx}
                            selected={this.checkValueSelected(this.valueGetter(data))}
                            value={this.valueGetter(data)}
                            visible={
                                !this.state.delayPredicate ||
                                this.labelGetter(data).indexOf(this.state.delayPredicate) > -1
                            }
                            onChange={this.trigerFromOptionChanged}
                            disabled={this.disabledGetter && this.disabledGetter(data)}
                            __multi__={this.state.multi}
                        >
                            {this.labelGetter(data)}
                        </Option>
                    ))}
            </div>
        );
    }

    renderOptionListItems() {
        // this.manageSelectOptionsChildren();

        return <div>{this.children}</div>;
    }

    toggleDropDown() {
        if (this.state.disabled) {
            return;
        }

        this.state.dropToggle = true;

        // console.log()
        let isCloseToBottom = this.checkPostionCloseToBottom();
        this.state.dropPosition = isCloseToBottom ? 'top' : 'bottom';

        this.setState({ dropToggle: this.state.dropToggle, dropPosition: this.state.dropPosition });
    }

    closeDropDown() {
        this.state.dropToggle = false;

        this.setState({ dropToggle: this.state.dropToggle });
    }

    trigerFromOptionChanged(value, selected) {
        if (this.state.multi) {
            // this.state.value = [];
            let selectedValues = this.state.value
                ? Array.isArray(this.state.value)
                    ? this.state.value
                    : [this.state.value]
                : [];
            if (selected) {
                selectedValues.indexOf(value) == -1 && selectedValues.push(value);
            } else {
                let idx = selectedValues.indexOf(value);
                selectedValues.splice(idx, 1);
            }
            this.state.value = selectedValues;

            this.setState({ value: this.state.value }, () => {
                this.props.onChange &&
                    typeof this.props.onChange == 'function' &&
                    this.props.onChange(this.state.value);
                this.props.__parentInjectChange__ &&
                    typeof this.props.__parentInjectChange__ == 'function' &&
                    this.props.__parentInjectChange__(this.state.value);
            });
        } else {
            this.state.value = value;
            this.setState({ value: this.state.value }, () => {
                this.state.dropToggle = false;
                this.setState({ dropToggle: this.state.dropToggle });
                this.props.onChange &&
                    typeof this.props.onChange == 'function' &&
                    this.props.onChange(this.state.value);
                this.props.__parentInjectChange__ &&
                    typeof this.props.__parentInjectChange__ == 'function' &&
                    this.props.__parentInjectChange__(this.state.value);
            });
        }
    }

    getSelectedValueLabel() {
        if (this.state.multi) {
            var value = this.state.value;
            if (!value || value.length == 0) {
                return '';
            }

            let maxTagCount =
                this.props.maxTagCount !== null && this.props.maxTagCount !== undefined
                    ? this.props.maxTagCount
                    : 100000;
            value = Array.isArray(value) ? value : [value];

            // var stringValues = value;
            // stringValues.length = Math.max(this.props.)
            // console.log(value)
            return value
                .map(v => {
                    let selectedItem = this.state.dataList.find(
                        item => this.valueGetter(item) == v
                    );
                    return selectedItem && this.labelGetter(selectedItem);
                })
                .join(' , ');
        } else {
            var value = this.state.value;
            if (!value) {
                return '';
            }

            if (this.state.dataList && this.state.dataList.length > 0) {
                let selectedItem = this.state.dataList.find(
                    item => this.valueGetter(item) == value
                );
                return selectedItem && this.labelGetter(selectedItem);
            }
        }
    }

    predicateChanged(event) {
        // console.log(event.target.value);
        let newValue = event.target ? event.target.value : event;
        // this.state.predicate = event.target.value;
        this.setState({ predicate: newValue }, () => {
            clearTimeout(this.searchDelayFlag);

            this.searchDelayFlag = setTimeout(() => {
                this.updateVisible();
            }, 400);
        });
    }

    updateVisible() {
        console.log(this.state.predicate);
        this.state.delayPredicate = this.state.predicate;
        this.setState({ delayPredicate: this.state.delayPredicate });
    }

    renderSearch() {
        return (
            <div className="search-ipt-container-wrap">
                <div className="cc-form-input-wrap">
                    <span className="iconfont cuicon-search"></span>
                    <input
                        type="text"
                        placeholder="SEARCH"
                        defaultValue={this.state.predicate}
                        onChange={this.predicateChanged}
                    />
                </div>
            </div>
        );
    }

    renderMultiOperations() {
        return (
            <div
                className="multi-operations-wrap"
                style={{ paddingTop: this.state.searchAble ? 0 : '6px' }}
            >
                <span className="multi-selectall" onClick={this.selectAll}>
                <Tw>CHOOSE_ALL</Tw>
                </span>
                <span className="multi-cancelselectall" onClick={this.cancelSelectAll}>
                <Tw>CLEAR_ALL</Tw>
                </span>
            </div>
        );
    }

    selectAll() {
        if (!this.state.multi) {
            return;
        }

        if (this.dataMode) {
            this.state.value =
                this.state.dataList && this.state.dataList.map(data => this.valueGetter(data));
        } else {
            let children = this.children || [];
            let selectedValues = [];
            cloneExtendNestedChildren(
                children,
                childEle => childEle.type == Option,
                (childEle, idx) => {
                    let childProps = childEle.props || {};
                    selectedValues.push(childProps.value);
                }
            );
            this.state.value = selectedValues;
        }
        this.setState({ value: this.state.value }, () => {
            this.props.onChange &&
                typeof this.props.onChange == 'function' &&
                this.props.onChange(this.state.value);
            this.props.__parentInjectChange__ &&
                typeof this.props.__parentInjectChange__ == 'function' &&
                this.props.__parentInjectChange__(this.state.value);
        });
    }

    cancelSelectAll() {
        if (!this.state.multi) {
            return;
        }

        this.state.value = [];
        this.setState({ value: this.state.value }, () => {
            this.props.onChange &&
                typeof this.props.onChange == 'function' &&
                this.props.onChange(this.state.value);
            this.props.__parentInjectChange__ &&
                typeof this.props.__parentInjectChange__ == 'function' &&
                this.props.__parentInjectChange__(this.state.value);
        });
    }

    renderSelectedValueLabel() {}

    render() {
        !this.dataMode && this.manageSelectOptionsChildren();

        let selectedValueLabel = this.getSelectedValueLabel();

        return (
            <div
                ref={element => (this.refEle = element)}
                className={classes({
                    'cc-select-wrapper': true,
                    disabled: this.state.disabled,
                    'pos-top': this.state.dropPosition == 'top'
                })}
            >
                <DropDown
                    visible={this.state.dropToggle}
                    trigger={['click']}
                    onVisibleChange={visible => this.setState({ dropToggle: visible })}
                    style={{ width: '100%' }}
                    offset={{ left: 1 }}
                >
                    <div className="cc-form-input-wrap">
                        <span
                            className={classes({
                                'cc-select-value': true,
                                'cc-select-value-empty': !selectedValueLabel,
                                'multi-mode': this.state.multi
                            })}
                        >
                            {selectedValueLabel || this.props.placeholder}
                        </span>
                        <span className="icon-drop iconfont cuicon-expand"></span>
                    </div>
                    <div className="cc-select-dropdown popup-container" style={{ width: '100%' }}>
                        {this.state.searchAble && this.renderSearch()}
                        {this.state.multi && this.renderMultiOperations()}
                        <div className="cc-select-options-container">
                            {this.dataMode
                                ? this.renderDataListItems()
                                : this.renderOptionListItems()}
                        </div>
                    </div>
                </DropDown>
            </div>
        );
    }

    componentDidMount() {}

    checkPostionCloseToBottom() {
        // console.log(this.refEle);

        if (this.refEle) {
            let pos = getAbsolutePos(this.refEle);

            let bodyOffsetHeight = document.body.offsetHeight;

            return bodyOffsetHeight - pos.top < 180;
        }
        return false;
    }

    getMaxTagCount() {
        return this.props.maxTagCount !== null && this.props.maxTagCount !== undefined
            ? this.props.maxTagCount
            : 100000;
    }
}

// onChange
class Option extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.value = this.props.value;
        this.state.selected = this.props.selected;
        this.state.visible = this.props.visible !== false;
        this.state.disabled = !!this.props.disabled;

        this.onSelectValue = this.onSelectValue.bind(this);
        this.onCheckValue = this.onCheckValue.bind(this);

        this.state.__multi__ = this.props.__multi__ || this.props.multi;

        console.log('--- NEW CONST ---');
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        console.log('--- OPTIONS NEW PROPS ---');
        if (newProps) {
            if (newProps.visible !== this.state.visible) {
                // this.state.visible = newProps.visible;
                this.setState({ visible: newProps.visible });
            }
            if (newProps.selected !== this.state.selected) {
                // this.state.selected = newProps.selected;
                this.setState({ selected: newProps.selected });
            }
        }
    }

    onSelectValue() {
        if (this.state.disabled) {
            return;
        }

        this.state.selected = true;

        this.setState({ selected: this.state.selected }, () => {
            this.props.onChange &&
                typeof this.props.onChange == 'function' &&
                this.props.onChange(this.state.value);
            this.props.__parentInjectChange__ &&
                typeof this.props.__parentInjectChange__ == 'function' &&
                this.props.__parentInjectChange__(this.state.value);
        });
    }

    onCheckValue(checked) {
        if (this.state.disabled) {
            return;
        }

        this.state.selected = !!checked;

        this.setState({ selected: this.state.selected }, () => {
            this.props.onChange &&
                typeof this.props.onChange == 'function' &&
                this.props.onChange(this.state.value, checked);
            this.props.__parentInjectChange__ &&
                typeof this.props.__parentInjectChange__ == 'function' &&
                this.props.__parentInjectChange__(this.state.value, checked);
        });
    }

    render() {
        return this.props.visible !== false ? (
            <div
                className={classes({
                    'cc-select-option-wrapper': true,
                    disabled: this.props.disabled,
                    'multi-mode': this.props.__multi__
                })}
                onClick={this.props.__multi__ ? null : this.onSelectValue}
            >
                {this.state.__multi__ && (
                    <Checkbox
                        disabled={this.state.disabled}
                        selected={this.state.selected}
                        onChange={this.onCheckValue}
                    >
                        <div
                            className={classes({
                                'cc-select-option': true,
                                selected: this.state.selected
                            })}
                        >
                            {this.props.children}
                        </div>
                    </Checkbox>
                )}
                {!this.state.__multi__ && (
                    <div
                        className={classes({
                            'cc-select-option': true,
                            selected: this.state.selected
                        })}
                    >
                        {this.props.children}
                    </div>
                )}
            </div>
        ) : null;
    }
}

Select.Option = Option;

export default Select;
