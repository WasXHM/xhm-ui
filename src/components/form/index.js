import React, { Component } from 'react';
// import { RadioboxGroup } from './radiobox';
import Radiobox, { RadioboxGroup } from './radiobox/radiobox';
// import Checkbox, { CheckboxGroup } from './checkbox';
import Checkbox from './checkbox/checkbox';
import CheckboxGroup from './checkbox/checkbox-group';
import Select from './../select';
import SuperSelect from './../select/super-select';
import DatePicker from './../date-picker';
import DateTimePicker from './../datetime-picker';
import DateRangePicker from './../date-range-picker';
import TimePicker from './../time-picker';
import Input from './input';
import SearchInput from './input/searchInput';

import Button from './../button';

import { cloneExtendNestedChildren, updateExtendNestedChildren } from './../../utils';

/**
    PROPS:
    onChange: formData => {  } // FormData 变化回调
*/
export default class Form extends Component {
    constructor(props) {
        super(props);

        this.children = this.props.children;

        // this.manageFormElementsData();
    }

    UNSAFE_componentWillReceiveProps (newProps, newStatus) {
        Component.prototype.UNSAFE_componentWillReceiveProps.call(this, newProps, newStatus)
    }

    manageFormElements() {
        let children = this.children;

        return children;
    }

    manageFormElementsData() {
        let children = this.props.children;
        let formData = this.formData || {};

        // children = updateExtendNestedChildren(children, (childEle) => (
        children = cloneExtendNestedChildren(
            children,
            childEle =>
                childEle.type == RadioboxGroup ||
                childEle.type == Radiobox ||
                childEle.type == CheckboxGroup ||
                childEle.type == Checkbox ||
                childEle.type == Input ||
                childEle.type == 'input' ||
                childEle.type == SearchInput ||
                childEle.type == Select ||
                childEle.type == SuperSelect ||
                childEle.type == DatePicker ||
                childEle.type == DateTimePicker ||
                childEle.type == DateRangePicker ||
                childEle.type == TimePicker ||
                childEle.type == Button ||
                (childEle.props && childEle.props.name),
            childEle => {
                let childProps = childEle.props || {};
                let name = childProps.name;
                if (name) {
                    if (
                        childEle.type == RadioboxGroup ||
                        childEle.type == CheckboxGroup ||
                        childEle.type == Input ||
                        childEle.type == Select ||
                        childEle.type == SuperSelect ||
                        childEle.type == DatePicker ||
                        childEle.type == DateTimePicker ||
                        childEle.type == DateRangePicker ||
                        childEle.type == TimePicker ||
                        childEle.type == SearchInput
                    ) {
                        name = name || this.generateFormName(childEle);
                        formData[name] = formData[name] || {};
                        formData[name].value = childProps.value;
                        // {
                        //     value: childProps.value
                        // };
                        return Object.assign({}, childProps, {
                            name: name,
                            __parentInjectChange__: (newValue, invalidInfo) =>
                                this.triggerFormEleChanged(name, newValue, invalidInfo)
                        });
                    }
    
                    if (childEle.type == Checkbox) {
                        name = name || childProps.value || this.generateFormName(childEle);
    
                        formData[name] = formData[name] || {};
                        formData[name].value = childProps.selected;
    
                        // TODO
                        return Object.assign({}, childProps, {
                            name: name,
                            __parentInjectChange__: (newValue, invalidInfo) =>
                                this.triggerFormEleChanged(name, newValue)
                        });
                    }
    
                    if (childEle.type == Radiobox) {
                        name = name || childProps.value || this.generateFormName(childEle);
                        formData[name] = formData[name] || {};
                        formData[name].value = childProps.selected;
    
                        // TODO
                        return Object.assign({}, childProps, {
                            name: name,
                            __parentInjectChange__: (newValue, invalidInfo) =>
                                this.triggerFormEleChanged(name, newValue)
                        });
                    }
    
                    name = name || this.generateFormName(childEle);
    
                    if (childEle.type == 'input' && childProps.type == 'text') {
                        
    
                        formData[name] = formData[name] || {};
                        formData[name].value = childProps.value || childProps.defaultValue;
    
                        let orgOnChange = childProps.onChange;
                        let __parentInjectChange__ = newValue =>
                            this.triggerFormEleChanged(name, newValue);
                        let onChange = function (e) {
                            childProps.onChange &&
                                typeof childProps.onChange == 'function' &&
                                childProps.onChange(e);
                            __parentInjectChange__(e.target.value);
                        };
    
                        return Object.assign({}, childProps, { name: name, onChange: onChange });
                    }
    
                    if (childEle.type === Button) {
                        // debugger
                        if (childProps.onSubmit && typeof childProps.onSubmit === 'function') {
                            let formSelf = this;
                            let origOnClick = childProps.onClick;
    
                            let onClick = function () {
                                origOnClick &&
                                    typeof origOnClick === 'function' &&
                                    origOnClick.apply(this, arguments);
    
                                childProps.onSubmit.call(this, formSelf.formatFormData());
                            };
    
                            return Object.assign({}, childProps, { onClick: onClick });
                        }
                    }
    
                    if (childProps.name) {
                        formData[name] = {
                            value: childProps.value
                        };
                        return Object.assign({}, childProps, {
                            name: name,
                            __parentInjectChange__: (newValue, invalidInfo) =>
                                this.triggerFormEleChanged(name, newValue)
                        });
                    }
                }
                // if (childEle.type == Select) {
                //     formData[name] = {
                //         value: childProps.value,
                //         required: !!childProps.required,
                //     };
                //     return Object.assign({}, childProps, { name: name, __parentInjectChange__: (newValue) => this.triggerFormEleChanged(name, newValue) })
                // }
            }
        );

        this.children = children;

        this.formData = formData;
    }

    triggerFormEleChanged(name, value, invalidInfo) {
        this.formData[name] = this.formData[name] || {};
        this.formData[name].value = value;
        this.formData[name].invalidInfo = invalidInfo;

        this.props.onChange &&
            typeof this.props.onChange == 'function' &&
            this.props.onChange(this.formatFormData(), this.formatInvalidInfo());
    }

    formatFormData() {
        let data = {};
        Object.keys(this.formData).map(name => (data[name] = this.formData[name].value));
        return data;
    }

    formatInvalidInfo() {
        // console.log(this.formData);
        let data = null;
        Object.keys(this.formData).map(name => {
            let invalidInfo = this.formData[name].invalidInfo;
            if (invalidInfo && invalidInfo.invalid) {
                data = data || {};
                data[name] = invalidInfo;
            }
        });
        return data;
    }

    generateFormName(childEle) {
        let randomId = (Math.random() * 100).toFixed() + '_' + Date.now();
        let prefix = 'formField';
        if (childEle.type == RadioboxGroup) {
            prefix = 'radioField';
        } else if (childEle.type == CheckboxGroup) {
            prefix = 'checkboxField';
        }
        return prefix + randomId;
    }

    render() {
        this.manageFormElementsData();

        return <div className={this.props.className || ''} style={this.props.style}>{this.children}</div>;
    }
}
