import React, { Component } from 'react';

import AnyMap from './../../../core/anyMap';

import {
    dataStructorGettterParse,
    arrayContentEqual,
    extendNestedChildren,
    updateExtendNestedChildren
} from './../../../utils';

import Checkbox from './checkbox';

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

export class CheckboxGroup_CP extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        // console.log(this);

        this.childInstanceList = [];
        this.childInstanceMap = new AnyMap();

        // this.props.__injectInstance__ && this.props.__injectInstance__()
    }

    __parentInjectChange__() {
        this.state.value = [];
        // this.childInstanceMap
        let values = this.childInstanceMap.getKeys();
        this.state.value = values.filter(
            value => !!this.childInstanceMap.get(value).state.selected
        );
        // console.log(this.state.value);

        this.triggerOnChange();

        this.props.__parentInjectChange__ &&
            typeof this.props.__parentInjectChange__ == 'function' &&
            this.props.__parentInjectChange__(this.state.value);
    }

    injectCheckboxChildren(children) {
        // var childInstanceInject = childInstance => this.childInstanceList.push(childInstance);

        let injectedCheckboxChildren = updateExtendNestedChildren(
            children,
            childEle => childEle.type == Checkbox,
            (childEle, idx) => {
                return {
                    __injectInstance__: instance => {
                        this.childInstanceMap.set(childEle.props.value, instance);
                    },
                    selected:
                        this.props.value && this.props.value.indexOf(childEle.props.value) > -1,
                    __parentInjectChange__: () => this.__parentInjectChange__()
                };
            }
        );

        return injectedCheckboxChildren;
    }

    triggerOnChange() {
        this.props.onChange &&
            typeof this.props.onChange == 'function' &&
            this.props.onChange(this.state.value);
    }

    render() {
        // var children = this.props.children;
        // console.log(this.props.children);

        let children = this.injectCheckboxChildren(this.props.children);

        return <div className="xhm-checkbox-group">{children}</div>;
    }
}

const CheckboxGroup = function (props) {
    // TODO Switcher
    if (props.options && props.options.length > 0) {
        return <CheckboxGroup_DT {...props} />;
    }

    return <CheckboxGroup_CP {...props} />;
};

export default CheckboxGroup;
