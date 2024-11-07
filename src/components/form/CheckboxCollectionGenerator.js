import React from 'react';

import CCCheckbox from './checkbox';

import AnyMap from './../../core/anyMap';
import ObserverService from './../../core/observerService';
import ObserverComponent from './../../core/observerComponent';

const OPTION_SELECTED_CHANGED = 'OPTION_SELECTED_CHANGED';
const OPTION_ALL_SELECTED_CHANGED = 'OPTION_ALL_SELECTED_CHANGED';

class CheckboxCollectionService extends ObserverService {
    constructor(options) {
        super();

        this.options = options || [];
        this.optionMap = new AnyMap();
        this.options.map(option => this.optionMap.set(option.value, option));
    }

    selectOption(value, selected) {
        let option = this.optionMap.get(value);
        option.selected = selected;

        this.triggerEvent(OPTION_SELECTED_CHANGED, option);
    }

    selectAllOption(selected) {
        this.options.map(option => (option.selected = selected));

        this.triggerEvent(OPTION_ALL_SELECTED_CHANGED, selected);
    }

    getStatus() {
        let allSelected = true,
            indeterminate = false;
        this.options.map(option => {
            allSelected = allSelected && option.selected;
            indeterminate = indeterminate || option.selected;
        });
        let allNotSeleted = !allSelected && !indeterminate; // 非全选 也 非半选 才代表 全未选中

        return {
            all: allSelected,
            indeterminate: indeterminate,
            allNot: allNotSeleted
        };
    }
}

const CheckboxCollectionGenerator = function (options) {
    let observer = new CheckboxCollectionService(options);

    class AllCheckbox extends ObserverComponent {
        constructor(props) {
            super(props);

            this.service = observer;

            this.state = { selected: this.props.selected };

            this.selectOption = this.selectOption.bind(this);
        }

        selectOption(selected) {
            this.state.selected = selected;
            this.service.selectAllOption(selected);
        }

        render() {
            return (
                <CCCheckbox
                    {...this.props}
                    selected={this.state.selected}
                    onChange={this.selectOption}
                ></CCCheckbox>
            );
        }

        componentDidMount() {
            this.bindEvent(OPTION_SELECTED_CHANGED, () => {
                let status = this.service.getStatus();
                if (this.state.selected !== status.all) {
                    this.state.selected = status.all;
                    this.setState({ selected: this.state.selected });
                }
            });
        }
    }

    class Checkbox extends ObserverComponent {
        constructor(props) {
            super(props);

            this.service = observer;

            this.state = {
                selected: this.props.selected
            };

            this.selectOption = this.selectOption.bind(this);
        }

        selectOption(selected) {
            this.state.selected = selected;
            this.service.selectOption(this.props.value, selected);
        }

        render() {
            return (
                <CCCheckbox
                    {...this.props}
                    selected={this.state.selected}
                    onChange={this.selectOption}
                ></CCCheckbox>
            );
        }

        componentDidMount() {
            // this.bindEvent(OPTION_SELECTED_CHANGED, console.log);
            this.bindEvent(OPTION_ALL_SELECTED_CHANGED, allSelected => {
                this.state.selected = allSelected;
                this.setState({ selected: this.state.selected });
            });
        }
    }

    return { AllCheckbox, Checkbox };
};

export default CheckboxCollectionGenerator;
