import React, { Component } from 'react';

import { classes } from './../../../utils';

class Checkbox extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.selected = !!props.selected;
        this.state.disabled = !!props.disabled;
        this.state.indeterminate = !!props.indeterminate;

        this.onToggleValue = this.onToggleValue.bind(this);

        // console.log('-- CONSTRUCTOR NEW CHECKBOX --');

        // 注册 Checkbox 实例， 用以极限效率下直接调用实例方法， 进行更新操作等...
        this.props.__injectInstance__ && this.props.__injectInstance__(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        // console.log('-- RECEIVENEWPROPS --');
        if (newProps) {
            let newSelected = !!newProps.selected,
                newDisabled = !!newProps.disabled,
                newIndeterminate = !!newProps.indeterminate;
            if (
                newSelected !== this.state.selected ||
                newDisabled !== this.state.disabled ||
                newIndeterminate !== this.state.indeterminate
            ) {
                // this.state.selected = newProps.selected;
                // this.state.disabled = newProps.disabled;
                // console.log('-- UPDATE RECEIVENEWPROPS --');
                this.setState({
                    selected: newProps.selected,
                    disabled: newProps.disabled,
                    indeterminate: newProps.indeterminate
                });
            }
        }
    }

    shouldComponentUpdate(nextProps, nextState) {
        let newSelected = !!nextState.selected,
            newDisabled = !!nextState.disabled;
        // if (newSelected === this.state.selected && newDisabled === this.state.disabled) {
        //     return false;
        // }
        return true;
    }

    // 组件被动触发Toggle动作
    __injectTriggerToggle__(selected) {
        if (!!selected !== !!this.state.selected) {
            var selected = selected;
            let indeterminate = false;
            this.setState({ selected: selected, indeterminate: indeterminate });
        }
    }

    // 组件主动触发Toggle动作
    onToggleValue() {
        if (!this.state.disabled) {
            let selected = !this.state.selected;
            let indeterminate = false;
            this.setState({ selected: selected, indeterminate: indeterminate }, () =>
                this.triggerOnSelect()
            );
        }
    }

    triggerOnSelect() {
        this.props.onChange &&
            typeof this.props.onChange == 'function' &&
            this.props.onChange(this.state.selected, this.props.value, this.state);
        this.props.__parentInjectChange__ &&
            typeof this.props.__parentInjectChange__ == 'function' &&
            this.props.__parentInjectChange__(this.state.selected);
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

        // console.log('--rendered--')

        return (
            <div
                className={classes({
                    'xhm-checkbox': true,
                    selected: selected,
                    selectedsome: indeterminate,
                    disabled: disabled,
                    [this.props.className]: true
                })}
                onClick={this.onToggleValue}
            >
                <span className={'iconfont check-icon ' + iconClass}></span>
                <span className="xhm-check-label-content">{this.props.children}</span>
            </div>
        );
    }
}

export default Checkbox;
