import React, { Component } from 'react';

import { classes, notNU, updateExtendNestedChildren } from './../../../utils';

class Radiobox extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.selected = !!props.selected;
        this.state.disabled = !!props.disabled;
        this.onSelectValue = this.onSelectValue.bind(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            if (
                (notNU(newProps.selected) && newProps.selected !== this.state.selected) ||
                (notNU(newProps.disabled) && newProps.disabled !== this.state.disabled)
            ) {
                this.setState({ selected: newProps.selected, disabled: newProps.disabled });
            }
        }
    }

    onSelectValue() {
        if (this.state.disabled) {
            return;
        }

        if (this.state.selected) {
            return;
        }

        this.setState({ selected: true }, this.triggerOnSelect);
    }

    triggerOnSelect() {
        this.props.onSelect && typeof this.props.onSelect == 'function' && this.props.onSelect();
        this.props.__parentInjectChange__ &&
            typeof this.props.__parentInjectChange__ == 'function' &&
            this.props.__parentInjectChange__(true);
    }

    render() {
        let iconClass = '';
        let { selected, disabled } = this.state;
        if (selected) {
            // 选中 - 可选
            iconClass = 'cuicon-selected1';
        } else if (!selected) {
            // 未选中 - 可选
            iconClass = 'cuicon-unselected1';
        }
        disabled && (iconClass = iconClass + ' disabled');
        // console.log(iconClass);

        return (
            <div
                className={classes({ 'xhm-radiobox': true, selected: selected, disabled: disabled })}
                onClick={this.onSelectValue}
            >
                <span className={'iconfont radio-icon ' + iconClass}></span>
                <span className="xhm-radio-label-content">{this.props.children}</span>
            </div>
        );
    }
}

export class RadioboxGroup extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.value = this.props.value;
    }

    UNSAFE_componentWillReceiveProps (newProps) {
        // console.log('---- UPDATE VALUE ----');
        if (newProps) {
            // console.log('---- UPDATE VALUE ----');
            let newValue = newProps.value;
            if (this.state.value !== newValue) {
                // console.log('---- UPDATE VALUE ----');
                // this.state.value = newValue;
                // let selectedValues = this.state.value || [];
                // this.optionStatusList.map(
                //     option => (option.selected = selectedValues.indexOf(option.value) > -1)
                // );
                this.state.value = newValue;
            }
        }
    }

    __parentInjectChange__(value) {
        // debugger
        this.setState({ value: value }, () => {
            this.props.__parentInjectChange__ &&
                typeof this.props.__parentInjectChange__ === 'function' &&
                this.props.__parentInjectChange__(this.state.value);
            this.props.onChange &&
                typeof this.props.onChange === 'function' &&
                this.props.onChange(this.state.value);
        });
    }

    injectRadioboxChildren() {
        let children = this.props.children;

        let injectedChildren = updateExtendNestedChildren(
            children,
            childEle => childEle.type == Radiobox,
            (childEle, idx) => {
                return {
                    // __injectInstance__: instance => {
                    //     this.childInstanceMap.set(childEle.props.value, instance);
                    // },
                    selected: this.state.value !== undefined && this.state.value !== null && (this.state.value === childEle.props.value),
                    __parentInjectChange__: value =>
                        this.__parentInjectChange__(childEle.props.value)
                };
            }
        );

        return injectedChildren;
    }

    render() {
        let children = this.injectRadioboxChildren();

        return <div className="xhm-radiobox-group" style={this.props.style}>{children}</div>;
    }
}

export default Radiobox;
