import React, { Component } from 'react';
import { classes, translate } from './../../../utils';
import CoreInput from './index';

export default class SearchInput extends CoreInput {
    constructor(props) {
        super(props);
    }

    onChange(event) {
        this.state.value = event.target.value;
        let invalidInfo = this.checkInvalid();
        this.state = Object.assign(this.state, invalidInfo);

        this.setState(this.state, () => {
            if (this.props.debounce) {
                window.clearTimeout(this.debounceFlag);
                this.debounceFlag = window.setTimeout(() => {
                    this.props.onChange &&
                        typeof this.props.onChange == 'function' &&
                        this.props.onChange(this.state.value);
                    this.props.__parentInjectChange__ &&
                        typeof this.props.__parentInjectChange__ == 'function' &&
                        this.props.__parentInjectChange__(this.state.value);
                }, 400);
            } else {
                this.props.onChange &&
                    typeof this.props.onChange == 'function' &&
                    this.props.onChange(this.state.value);
                this.props.__parentInjectChange__ &&
                    typeof this.props.__parentInjectChange__ == 'function' &&
                    this.props.__parentInjectChange__(this.state.value);
            }
        });
    }

    classesMap() {
        let superMap = CoreInput.prototype.classesMap.call(this);
        superMap['xhm-form-search-input-wrap'] = true;
        return superMap;
    }

    getDefaultPlaceHolder() {
        return translate('SEARCH');
    }

    render() {
        return (
            <div className={classes(this.classesMap())} style={this.props.style}>
                <span className="iconfont cuicon-search"></span>
                {this.renderInput()}
                {this.renderInvalid()}
            </div>
        );
    }
}
