import React from 'react';

import Checkbox from './../form/checkbox/checkbox';

import CoreNode from './node';

class CheckableNode extends CoreNode {
    constructor(props) {
        super(props);
    }

    init() {
        CoreNode.prototype.init.call(this);

        this.state = this.state || {};
        this.state.checked = this.props.checked;
    }

    dataDiff(prevData, nextData) {
        return (
            CoreNode.prototype.dataDiff.call(this, prevData, nextData) ||
            prevData.checked !== nextData.checked ||
            prevData.halfChecked !== nextData.halfChecked
        );
    }

    bindEvents() {
        CoreNode.prototype.bindEvents.call(this);

        this.checkedChanged = () => this.updateState();

        this.bindEvent('nodeCheckedChanged', this.checkedChanged);
    }

    clickNode() {
        if (!this.state.data.disabled) {
            this.service.selectNode(this.id);
        }

        if (this.state.data.checkAble !== false && !this.state.data.disabled) {
            this.service.checkNode(this.id);
        }
    }

    renderNodeWrapperClassMap () {
        return Object.assign({}, CoreNode.prototype.renderNodeWrapperClassMap.call(this), {
            checked: this.state.data && this.state.data.checked
        });
    }

    renderItemPrefix() {
        return this.state.data.checkAble !== false ? (
            <Checkbox
                disabled={(this.state.data.checkAble === false || this.state.data.disabled)}
                selected={this.state.data.checked}
                indeterminate={this.state.data.halfChecked}
            ></Checkbox>
        ) : null;
    }
}

export default CheckableNode;
