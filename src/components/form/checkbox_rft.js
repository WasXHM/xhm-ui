import React, { Component } from 'react';

import AnyMap from './../../core/anyMap';

import {
    classes,
    getMatchedChildren,
    dataStructorGettterParse,
    arrayContentEqual
} from './../../utils';

class Checkbox extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.selected = !!props.selected;
        this.state.disabled = !!props.disabled;
        this.state.indeterminate = !!props.indeterminate;

        this.onToggleValue = this.onToggleValue.bind(this);

        console.log('-- CONSTRUCTOR NEW CHECKBOX --');

        // 注册Checkbox实例， 用以极限效率下直接调用实例方法， 进行更新操作等...
        this.props.__injectInstance__ && this.props.__injectInstance__(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        console.log('-- RECEIVENEWPROPS --');
        if (newProps) {
            if (
                newProps.selected !== this.state.selected ||
                newProps.disabled !== this.state.disabled
            ) {
                this.state.selected = newProps.selected;
                this.state.disabled = newProps.disabled;
                this.setState({ selected: this.state.selected, disabled: this.state.disabled });
            }
        }
    }

    // 组件被动触发Toggle动作
    __injectTriggerToggle__(selected) {
        if (!!selected !== !!this.state.selected) {
            this.state.selected = selected;
            this.state.indeterminate = false;
            this.setState({
                selected: this.state.selected,
                indeterminate: this.state.indeterminate
            });
        }
    }

    // 组件主动触发Toggle动作
    onToggleValue() {
        if (!this.state.disabled) {
            this.state.selected = !this.state.selected;
            this.state.indeterminate = false;
            this.setState(
                { selected: this.state.selected, indeterminate: this.state.indeterminate },
                () => this.triggerOnSelect()
            );
        }
    }

    triggerOnSelect() {
        this.props.onChange &&
            typeof this.props.onChange == 'function' &&
            this.props.onChange(this.state.selected, this.props.value, this.state);
    }

    render() {
        let iconClass = '';
        let { selected, indeterminate, disabled } = this.state;
        if (selected) {
            // 选中 - 可选
            iconClass = 'cuicon-selected';
        } else if (!selected) {
            // 未选中 - 可选
            iconClass = 'cuicon-unselected';
        }
        if (indeterminate) {
            iconClass = 'cuicon-selectedsome';
        }
        disabled && (iconClass = iconClass + ' disabled');

        return (
            <div
                className={classes({ 'xhm-checkbox': true, selected: selected, disabled: disabled })}
                onClick={this.onToggleValue}
            >
                <span className={'iconfont check-icon ' + iconClass}></span>
                <span className="xhm-check-label-content">{this.props.children}</span>
            </div>
        );
    }
}

// 属性数据驱动
export class CheckboxGroup_DT extends Component {
    constructor(props) {
        super(props);

        this.state = {};

        this.state.options = this.props.options || [];
        this.state.value = this.props.value || [];

        this.state.disabled = this.props.disabled;

        // this.generateOptions();

        this.checkDataStructure();

        this.manageOptionStatus();
    }

    checkDataStructure() {
        let options = this.state.options;

        let optionItem = options[0];

        let defaultGetters = dataStructorGettterParse(optionItem);

        this.valueGetter = this.props.valueGetter || defaultGetters.valueGetter;
        this.labelGetter = this.props.labelGetter || defaultGetters.labelGetter;
        this.disabledGetter =
            this.props.disabledGetter ||
            defaultGetters.disabledGetter ||
            function () {
                return false;
            };
    }

    manageOptionStatus() {
        let selectedValues = this.state.value || [];

        this.optionStatusList = this.state.options.map(option => {
            let value = this.valueGetter(option);
            let label = this.labelGetter(option);
            let LabelCp = option.Label;
            let WrapperCp = option.Wrapper;
            let disabled = this.disabledGetter(option);
            let selected = selectedValues.indexOf(value) > -1;
            let onChange = selected => this.toggleOptionSelected(value, selected);

            return { value, label, LabelCp, WrapperCp, disabled, selected, onChange };
        });
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            let newValue = newProps.value;
            if (!arrayContentEqual(this.state.value, newValue)) {
                console.log('---- UPDATE VALUE ----');
                this.state.value = newValue;
                let selectedValues = this.state.value || [];
                this.optionStatusList.map(
                    option => (option.selected = selectedValues.indexOf(option.value) > -1)
                );
            }
        }
    }

    toggleOptionSelected(value, selected) {
        let selectedOptionStatus = this.optionStatusList.find(option => option.value == value);
        selectedOptionStatus.selected = selected;
        let selectedValues = this.optionStatusList
            .filter(option => option.selected)
            .map(option => option.value);
        this.state.value = selectedValues;

        this.triggerOnChange();
    }

    triggerOnChange() {
        this.props.onChange &&
            typeof this.props.onChange == 'function' &&
            this.props.onChange(this.state.value);
    }

    render() {
        return (
            <div className="xhm-checkbox-group">
                {this.optionStatusList.map((option, idx) => {
                    let LabelCp = option.LabelCp,
                        WrapperCp = option.WrapperCp;
                    let component = (
                        <Checkbox
                            key={option.value}
                            selected={option.selected}
                            value={option.value}
                            disabled={option.disabled}
                            onChange={option.onChange}
                        >
                            {LabelCp ? <LabelCp /> : option.label}
                        </Checkbox>
                    );
                    return WrapperCp ? (
                        <WrapperCp key={option.value} component={component} />
                    ) : (
                        component
                    );
                })}
            </div>
        );
    }
}

export class CheckboxGroup extends Component {
    constructor(props) {
        super(props);

        this.state = {};

        this.state.value = this.props.value || [];

        this.state.disabled = this.props.disabled;

        this.checkDataList = []; // 管理内部所有 Checkbox 状态
        this.checkDataMap = new AnyMap(); // 管理内部所有 Checkbox 状态

        // this.dataMode = this.props.options !== null && this.props.options !== undefined;

        this.manageDataCollection();
    }

    // 提取 Group 内的 Checkbox 状态， 整理成 collection 处理。
    manageDataCollection() {
        this.checkDataList = [];
        this.checkDataMap = new AnyMap();

        getMatchedChildren(
            this.props.children,
            childEle => childEle.type == Checkbox,
            (childEle, idx) => {
                let eleProps = childEle.props || {};
                let checkData = { value: eleProps.value, selected: !!eleProps.selected };
                this.checkDataList.push(checkData);
                this.checkDataMap.set(checkData.value, checkData);
            }
        );
    }
}

export default Checkbox;
