import React, { Component } from 'react';

import DropDown from './../dropdown/index_v2';
import Tree, { CheckableTree } from './../tree';
import Tooltip from './../tooltip';
import Empty from './../empty';
import SearchInput from './../form/input/searchInput';
import HilightTextWrapper from './../hilightTextWrapper';

import {
    classes,
    cloneExtendNestedChildren, getElementTextContent,
    avoidRepeatedPush, removeFromArray, notNU, objectContentEqual,
    translate, bindTranslateLangChange, unBindTranslateLangChange,
    makeRandomID, updateTreeNodeToggleCheckedIds, getMatchedChildren,
    inheritDomAttr
} from './../../utils';
import Tw from './../translate';

import Checkbox from './../form/checkbox/checkbox';
import LoadingDimmer from './../loadingDimmer';

class Option extends Component {
    constructor(props) {
        super(props);
    }

    getWrapperClassesMap () {
        let props = this.props;
        // console.log(props.className);

        return {
            [props.className] : !!props.className,
            "xhm-select-option-wrapper": true,
            "multi-mode": props.multi,
            selected: props.selected,
            checked: props.checked,
            disabled: props.disabled,
            hide: props.visible === false
        };
    }

    render() {
        let props = this.props;
        let attrs = inheritDomAttr(this.props);


        let wrapperClasses = classes(this.getWrapperClassesMap());
        // console.log(wrapperClasses)

        if (props.multi) {
            return <div { ...attrs } className={wrapperClasses} onClick={props.onClick}><span className="xhm-select-option"><Checkbox selected={props.checked} disabled={props.disabled} readonly={true}><HilightTextWrapper keyword={props.searchKeyword}>{props.children}</HilightTextWrapper></Checkbox></span></div>;
        }

        return <div { ...attrs } className={wrapperClasses} onClick={props.onClick} ><span className="xhm-select-option"><HilightTextWrapper keyword={props.searchKeyword}>{props.children}</HilightTextWrapper></span></div>;
    }
}

class OptGroup extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        let props = this.props;
        return (
            <div className="xhm-select-option-group">
                <div className="group-option-label">{ props.label || props.name }</div>
                <div className="select-group-option-container">{props.children}</div>
            </div>
        );
    }
}

// Maybe need this component to contain all the sub options component instance
class SubOptions extends Component {
    constructor (props) {

    }
}

const LABEL_KEYS = ['label', 'name', 'text', 'content'];
const VALUE_KEYS = ['value', 'id', 'key'];



/**
    PROPS: {
        options: 可选范围列表,
        value: 选中值,
        search: 是否支持搜索
        disabled: 不可用状态
        name: Form表单标识name(非必填)
        multi: 是否多选模式 默认 false
        onChange: value值改变触发事件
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
class SelectCore extends Component {
    constructor (props) {
        super(props);

        this.state = {};
        this.state.value = this.props.value;
        this.state.search = !!this.props.search;

        this.state.multi = !!this.props.multi;
        this.state.dropToggle = !!this.props.toggle;

        this.state.placeholder = this.props.placeholder || translate('CHOOSE');

        // this.generateDataGetter(this.props.options);
        if (this.props.options !== null && this.props.options !== undefined) {
            this.state.dataSourceList = this.generateDataSource(this.props.options);
        } else if (this.props.children) {
            this.state.dataSourceList = this.generateDataSourceListFromOptionComponents();
        }

        this.state.currentSelectedValue = this.props.currentSelectedValue;


        this.selectAll = this.selectAll.bind(this);
        this.cancelSelectAll = this.cancelSelectAll.bind(this);

        this.triggerValueChange = this.triggerValueChange.bind(this);
        this.suffixIcon = this.props.suffixIcon || false; // return ReactNode
    }

    UNSAFE_componentWillReceiveProps (newProps, newState) {
        if (newProps) {
            if (!notNU(newProps.options) && newProps.children) {
                this.state.dataSourceList = this.generateDataSourceListFromOptionComponents(newProps.children);
            }

            if (notNU(newProps.options) && !objectContentEqual(newProps.options, this.props.options)) {
            // if (notNU(newProps.options) && (newProps.options !== this.props.options)) {
                this.generateDataSource(newProps.options);
                this.setState({ dataSourceList: this.generateDataSource(newProps.options) });
            }
            if ((notNU(newProps.value) || notNU(this.state.value)) && (newProps.value !== this.state.value)) {
                this.setState({ value: newProps.value });
            }
            if (notNU(newProps.toggle) && (newProps.toggle !== this.state.dropToggle)) {
                this.setState({ dropToggle: newProps.toggle });
            }
        }
    }

    shouldComponentUpdate (nextProps, nextState) {
        // console.log(this.state, nextState);
        if (!objectContentEqual(this.props, nextProps)) { return true; }
        if (!objectContentEqual(this.state, nextState)) { return true; }

        return false;
    }

    componentDidMount() {
        this.changeLanguageCallback = (function () {
            let placeholder = this.props.placeholder || translate('CHOOSE');
            if (placeholder !== this.state.placeholder) {
                this.setState({ placeholder: placeholder });
            }
        }).bind(this);

        bindTranslateLangChange(this.changeLanguageCallback);
    }
    componentWillUnmount() {
        unBindTranslateLangChange(this.changeLanguageCallback);
    }

    generateDataSource (options) {
        return this.dataSourceList = this.managerOptionDataList(options);
    }

    managerOptionDataList (sourceList) {
        return (sourceList || [])
            .map(data => {
                if (typeof data == 'string' || typeof data == 'number') {
                    return { label: data, value: data, name: data, id: data };
                }
                if (typeof data == 'object') {
                    let label = LABEL_KEYS.map(key => data[key]).find(labelValue => labelValue !== null && labelValue !== undefined);
                    let value = VALUE_KEYS.map(key => data[key]).find(value => value !== null && value !== undefined);
                    return Object.assign({}, data, {
                        label: label,
                        value: value,
                        name: label,
                        id: data.id || value,
                        icon: data.icon || this.props.icon,
                        // checkAble: !data.disabled
                    });
                }
                return null;
            })
            .filter(data => !!data);
    }

    getSelectedValueLabel(dataSourceList) {
        let selectedValueLabelComponent = this.defalutGetSelectedValueLabel(dataSourceList);

        if (this.props.customRenderer && this.props.customRenderer.selectedValue) {
            if (typeof this.props.customRenderer.selectedValue == 'function') {
                return this.props.customRenderer.selectedValue.call(this, selectedValueLabelComponent, dataSourceList);
            }
            return this.props.customRenderer.selectedValue;
        }
        return selectedValueLabelComponent;
    }

    defalutGetSelectedValueLabel(dataSourceList) {
        let multi = !!this.state.multi;
        let mode = this.props.mode;
        dataSourceList = dataSourceList || this.state.dataSourceList || [];

        if (multi) {
            let values = Array.isArray(this.state.value) ? this.state.value : ( this.state.value ? [ this.state.value ] : [] );
            let checkedDataItems = dataSourceList.filter(
                data => values && (values.indexOf(data.value) > -1)
            );
            let allCheckableItems = dataSourceList.filter(item => (item.checkAble !== false));

            if (checkedDataItems.length > 2 && (checkedDataItems.length === allCheckableItems.length)) {
                return <Tw>ALL</Tw>;
            }

            if (mode === 'tag') {
                return checkedDataItems.length > 0 ? this.renderSelectedValueTag(dataSourceList) : null;
            } else {
                return checkedDataItems.map(data => data.label).join(' , ');
            }
        } else {
            let value = this.state.value;
            let selectedData = notNU(value) && dataSourceList.find(data => (data.value === value));
            // if (selectedData)
            return selectedData && selectedData.label ? selectedData.label : '';
        }
    }

    renderSelectedValueTag (dataSourceList) {
        dataSourceList = dataSourceList || this.state.dataSourceList || [];
        let values = Array.isArray(this.state.value) ? this.state.value : ( this.state.value ? [ this.state.value ] : [] );
        let checkedDataItems = dataSourceList.filter(data => values && values.indexOf(data.value) > -1);

        return checkedDataItems.map(data => (
            <span className="xhm-selected-value-tag" key={data.value}>
                <span>{data.label}</span>
                <span className="remove-icon iconfont cuicon-cancel" onClick={(e) => this.removeSelectedValue(data, e)}></span>
            </span>
        ));
    }

    removeSelectedValue (data, e) {
        e.stopPropagation();

        if (this.props.checkStrictly) {
            let values = Array.isArray(this.state.value) ? this.state.value : ( this.state.value ? [ this.state.value ] : [] );
            let targetValue = values.find(value => value === data.value);
            let targetValueIndex = values.indexOf(targetValue);
            // console.log(values);
            values = [].concat(values);
            values.splice(targetValueIndex, 1);
            // console.log(values);
            this.state.dataSourceList.forEach(data => (data.checked = (values.indexOf(data.id) > -1)));

            this.setState({ value: values, dataSourceList: this.state.dataSourceList, invalid: this.checkInvalid(values) }, this.triggerValueChange);
        } else {
            // export const updateTreeNodeToggleCheckedIds = function (treeList, targetNodeId, nodeChecked) {

            let dataSourceList = (this.state.dataSourceList || []).map(data => ({ id: data.value || data.id, parentId: data.parentId, checked: data.checked }));
            let statusData = updateTreeNodeToggleCheckedIds(dataSourceList, data.value, false);
            let checkedIds = statusData.checkedIds;
            let values = checkedIds || [];

            this.state.dataSourceList.forEach(data => (data.checked = (values.indexOf(data.id) > -1)));

            this.setState({ value: values, dataSourceList: this.state.dataSourceList, invalid: this.checkInvalid(values) }, this.triggerValueChange);
        }
    }

    renderLoading () {
        return (
            <LoadingDimmer></LoadingDimmer>
        );
    }

    renderSuffixIcon () {
        if (this.props.suffixIcon) {
            if (typeof this.props.suffixIcon === 'function') {
                return this.props.suffixIcon();
            }
            if (typeof this.props.suffixIcon === 'string') {
                return <span className={`icon-drop iconfont ${this.props.suffixIcon}`}></span>;
            }
            return this.props.suffixIcon;
        }
        // return <span className="icon-drop iconfont cuicon-expand_filled"></span>;
        return <span className="icon-drop iconfont cuicon-expand"></span>;
    }

    classesMap() {
        let classNameMap = {
            'xhm-form-input-wrap': true,
            'xhm-select-wrapper': true,
            'actived': this.state.dropToggle,
            'tag-mode': this.props.mode === 'tag',
            'disabled': this.props.disabled,
            'invalid': this.state.invalid
        };

        this.props.className && (classNameMap[this.props.className] = true);

        return classNameMap;
    }

    render () {
        let disabled = !!this.props.disabled;
        let dataSourceList = this.state.dataSourceList || [];

        // if (!dataMode) {
        //     dataSourceList = this.generateDataSourceListFromOptionComponents();
        // }

        let selectedValueLabel = this.getSelectedValueLabel(dataSourceList);

        return (
            <DropDown
                disabled={disabled}
                visible={this.state.dropToggle}
                trigger={['click']}
                onVisibleChange={visible => this.setState({ dropToggle: visible }, () => this.triggerOnVisibleChange())}
                offset={{ left: 1 }}
                inheritWidth={this.props.inheritWidth !== false}
                refInstance={instance => (this.dropDownInstahce = instance)}
            >
                <div
                    ref={element => (this.refEle = element)}
                    className={classes(this.classesMap())}
                    style={this.props.style}
                >
                    {this.props.loading && <span className='xhm-select-value xhm-select-value-empty'>
                        {translate('LOADING')}...
                        {this.renderLoading()}
                    </span>}
                    {!this.props.loading && <span
                        className={classes({
                            'xhm-select-value': true,
                            'xhm-select-value-empty': !selectedValueLabel,
                            'multi-mode': this.props.multi
                        })}
                    >
                        {selectedValueLabel || this.state.placeholder}
                    </span>}
                    {
                        !this.props.loading && selectedValueLabel && <Tooltip mode="auto">{selectedValueLabel}</Tooltip>
                    }
                    {/* {
                        this.isPagination ? <span className="icon-drop iconfont cuicon-expand"></span> :
                        <span className="icon-drop iconfont cuicon-expand_filled"></span>
                    } */}
                    {
                        this.renderSuffixIcon()
                    }
                </div>
                <div
                    // className="xhm-select-dropdown popup-container"
                    className={classes({
                        'xhm-select-dropdown': true,
                        'popup-container': true,
                        [this.props.popupClassName]: true
                    })}
                >
                    { this.renderOptionsPanel(dataSourceList) }
                </div>
            </DropDown>
        );
    }

    renderOptionsPanel (dataSourceList) {
        let defalutOptionsPanelComponent = this.defaultRenderOptionsPanel(dataSourceList);

        if (this.props.customRenderer && this.props.customRenderer.options) {
            if (typeof this.props.customRenderer.options == 'function') {
                return this.props.customRenderer.options.call(this, defalutOptionsPanelComponent, dataSourceList);
            }
            return this.props.customRenderer.options;
        }
        return defalutOptionsPanelComponent;
    }

    defaultRenderOptionsPanel (dataSourceList) {
        // let dataMode = this.props.options && this.props.options.length > 0;
        let dataMode = this.props.options !== undefined && this.props.options !== null;
        return (
            <>
                <div className="xhm-select-options-container">
                    {dataMode
                        ? this.renderDataListItems(dataSourceList)
                        : this.renderComponentMode()}

                </div>
                {this.props.loading && this.renderLoading()}
            </>
        )
    }

    renderDataListItems (dataSourceList) {
        dataSourceList = dataSourceList || this.state.dataSourceList || [];
        if (dataSourceList.length === 0) {
            if (!this.props.loading) { return <Empty message={this.props.noDataDescription || translate('NO_DATA')} icon />; }
            return null;
        }

        let multi = !!this.state.multi;
        let treeProps = this.props.treeProps || {};

        if (multi) {
            let values = Array.isArray(this.state.value) ? this.state.value : ( this.state.value ? [ this.state.value ] : [] );
            let checkedIds = dataSourceList
                .filter(data => values && values.indexOf(data.value) > -1)
                .map(data => data.id);
            let bulk = !!this.props.bulk;
            return (
                <div>
                    <CheckableTree
                        {...treeProps}
                        loading={this.props.loading}
                        search={!!this.props.search}
                        bulk={bulk}
                        list={dataSourceList}
                        checkedIds={checkedIds}
                        checkStrictly={this.props.checkStrictly}
                        onCheckChanged={checkedIds =>
                            {
                                let values = dataSourceList
                                    .filter(data => checkedIds && checkedIds.indexOf(data.id) > -1)
                                    .map(data => data.value);
                                this.setState({
                                    value: values,
                                    invalid: this.checkInvalid(values)
                                }, this.triggerValueChange)
                            }
                        }
                        onRenderFinsihed={() => {
                            this.selectTreeRenderFindished();
                        }}
                    ></CheckableTree>
                </div>
            );
        } else {
            let selectedData = dataSourceList.find(
                data => this.state.value && data.value === this.state.value
            );
            let selectedId = selectedData && selectedData.id;

            return (
                <div>
                    <Tree
                        {...treeProps}
                        loading={this.props.loading}
                        search={!!this.props.search}
                        selectedId={selectedId}
                        list={dataSourceList}
                        onSelect={selectedData => {
                            if (selectedData && selectedData.value !== this.state.value) {
                                let newState = {
                                    value: selectedData.value,
                                    invalid: this.checkInvalid(selectedData.value),
                                };
                                !this.props.selectedHold && (newState['dropToggle'] = false);

                                this.setState(newState, () => {
                                    this.triggerValueChange();
                                    !this.props.selectedHold && this.triggerOnVisibleChange();
                                });
                            }
                        }}
                        onRenderFinsihed={() => {
                            this.selectTreeRenderFindished();
                        }}
                        >
                    </Tree>
                </div>
            );
        }
    }

    selectAll () {
        if (!this.state.dataSourceList) { return ; }

        let values = this.state.dataSourceList.map(data => data.value);
        this.setState({ value: values, invalid: this.checkInvalid(values) }, this.triggerValueChange);
    }

    cancelSelectAll () {
        this.setState({ value: [], invalid: this.checkInvalid([]) }, this.triggerValueChange);
    }

    checkInvalid(value) {
        let invalid = false, invalidProp = '', invalidMsg = '';

        if (this.props.require) {
            if (this.props.multi) {
                invalid = !notNU(value) || value.length === 0;
            } else {
                invalid = !notNU(value);
            }
            invalidMsg = invalid ? this.props.invalidMsg || 'Should Not Be Empty !!' : null;
            invalidProp = invalid && 'require';
        }

        return invalid ? {
            invalid: invalid,
            invalidProp: invalidProp,
            invalidMsg: invalidMsg
        } : null;
    }

    generateDataSourceListFromOptionComponents (newPropsChildren) {
        let children = newPropsChildren || this.props.children;

        let dataList = [];
        // let dealWithChildEle = function (child, idx) {
        //     if (child.type === Option) {
        //         let childProps = child.props || {};
        //         let textContent = getElementTextContent(child);
        //         let label = childProps.label || childProps.name || textContent;
        //         let value = childProps.value || childProps.id || label;
        //
        //         dataList.push({
        //             label: label, name: label, value: value, id: value,
        //             disabled: childProps.disabled,
        //             // checkAble: !childProps.disabled,
        //
        //             render: childProps.children,
        //             // innerStyle: childProps.style,
        //             // innerClassName: childProps.className
        //             className: childProps.className,
        //             style: childProps.style
        //         });
        //     } else if (child.type === OptGroup) {
        //         let childProps = child.props || {};
        //         let label = childProps.label || childProps.name;
        //         let group = childProps.id || label;
        //         let id = group + '_' + idx;
        //
        //         dataList.push({
        //             id: id,
        //             name: label,
        //             parentId: null,
        //             static: true,
        //             selectAble: false,
        //             checkAble: false,
        //             addAble: false,
        //             updateAble: false,
        //             deleteAble: false,
        //             disabled: true,
        //             className: 'select-option-group'
        //         });
        //         childProps.children && React.Children.map(childProps.children, (subChild, subIdx) => {
        //             dealWithChildEle(subChild, subIdx);
        //         });
        //     }
        // };

        //
        // React.Children.map(children, (child, idx) => {
        //     let data = dealWithChildEle(child, idx);
        //     // data && dataList.push(data);
        // });

        let optionAndGroupComponentList = getMatchedChildren(children, child => (child.type === Option || child.type === OptGroup));
        let groupLabel = null;
        for (let i = 0; i < optionAndGroupComponentList.length; i++) {
            let optionComponent = optionAndGroupComponentList[i];
            let props = optionComponent.props || {};

            if (optionComponent.type == OptGroup) {
                groupLabel = props.label || props.name;
            } else if (optionComponent.type === Option) {
                let label = props.label || props.name || getElementTextContent(optionComponent);
                let id = this.getOptionComponentValueId(optionComponent);
                let componetId = id;

                let optionData = {
                    id: id, componetId: componetId,
                    disabled: props.disabled,
                    name: label,
                    label: label,
                    beloneGroup: groupLabel
                };

                if (this.props.multi) {
                    let values = Array.isArray(this.state.value) ? this.state.value : ( this.state.value ? [ this.state.value ] : [] );
                    optionData.checked = values.indexOf(id) > -1;
                } else {
                    optionData.selected = id === this.state.value;
                }

                dataList.push(optionData);
            }
        }

        let dataSourceList = this.managerOptionDataList(dataList);

        // console.log('Component DatasourceList: ', dataSourceList);

        return dataSourceList;
    }

    getOptionComponentValueId (optionComponent) {
        let props = optionComponent.props || {};
        let id = props.value || props.id || props.label || props.name || getElementTextContent(optionComponent);
        return id;
    }

    // {this.props.search && this.renderSearch()}
    // {this.props.multi && this.renderMultiOperations()}

    search (keyword) {
        this.setState({ keyword: keyword });
    }

    renderSearch () {
        return (
            <div className="search-ipt-container-wrap">
                <SearchInput value={this.state.keyword} onChange={this.search.bind(this)} />
            </div>
        );
    }

    bulkToggleOptions (toggle) {
        if (this.props.multi) {
            let dataSourceList = this.state.dataSourceList || [];
            dataSourceList.forEach(data => ((data.checked = toggle))); // 需要考虑是否忽略隐藏节点

            let values = dataSourceList.filter(data => data.checked).map(data => data.id);
            this.setState({ value: values, dataSourceList: dataSourceList }, () => {
                this.triggerValueChange();
            });
        }
    }

    renderMultiOperations () {
        return <div className="multi-operations-wrap"><span className="multi-selectall" onClick={() => this.bulkToggleOptions(true)}><Tw>CHOOSE_ALL</Tw></span><span className="multi-cancelselectall" onClick={() => this.bulkToggleOptions(false)}><Tw>CLEAR_ALL</Tw></span></div>;
    }

    renderComponentMode () {
        return (
            <>
                {this.props.search && this.renderSearch()}
                {this.props.multi && this.props.bulk && this.renderMultiOperations()}
                {this.renderOptionChildrenItems()}
            </>
        );
    }

    renderOptionChildrenItems () {
        // let dataSourceList = this.generateDataSourceListFromOptionComponents();
        //
        // return this.renderDataListItems(dataSourceList);
        let multi = !!this.state.multi;
        let value = this.state.value;
        let keyword = this.state.keyword;
        let currentSelectedValue = this.state.currentSelectedValue;

        let extendNestedOptionChild = function (childEle, idx) {
            if (childEle.type === Option) {
                let childValue = this.getOptionComponentValueId(childEle);
                let childProps = childEle.props || {};
                let label = childProps.label || childProps.name || getElementTextContent(childEle);

                let visible = !keyword || (label.indexOf(keyword) > -1);

                if (multi) {
                    // let values = Array.isArray(this.state.value) ? this.state.value : ( this.state.value ? [ this.state.value ] : [] );
                    let optionData = this.state.dataSourceList.find(data => (data.value == childValue));

                    // console.log(childProps);
                    return Object.assign({}, childProps, {
                        multi: true,
                        selected: currentSelectedValue == childValue,
                        checked: optionData.checked,
                        visible: visible,
                        searchKeyword: keyword,
                        onClick: () => {
                            !childProps.disabled && this.toggleSelectOption(childValue);
                            childProps.onClick && typeof childProps.onClick === 'function' && childProps.onClick.apply(this, arguments);
                        }
                    });
                } else {
                    return {
                        multi: false,
                        selected: childValue === value,
                        visible: visible,
                        searchKeyword: keyword,
                        onClick: () => {
                            !childProps.disabled && this.toggleSelectOption(childValue);
                            childProps.onClick && typeof childProps.onClick === 'function' && childProps.onClick.apply(this, arguments);
                        }
                    };
                }
            } else if (childEle.type === OptGroup) {
                // TODO : 针对 Group 类型的元素进行封装
                // 增强 Util 里包装ReactEle 的能力， 用入栈出栈的方式实现 Group 包裹 Options 的结构
                return {
                    children: cloneExtendNestedChildren(childEle.props.children, childEle => (childEle.type === Option || childEle.type === OptGroup), extendNestedOptionChild.bind(this))
                };
            }
        }

        let managedChildren = cloneExtendNestedChildren(
            this.props.children,
            childEle => (childEle.type === Option || childEle.type === OptGroup),
            extendNestedOptionChild.bind(this)
        );

        return managedChildren;
    }

    renderOptionChildrenItemsBak() {
        let dataList = [];
        let multi = !!this.state.multi;

        cloneExtendNestedChildren(
            this.props.children,
            childEle => childEle.type === Option,
            (childEle, idx) => {
                let childProps = childEle.props || {};
                let textContent = getElementTextContent(childEle);

                dataList.push({ value: childProps.value, label: textContent });
            }
        );
        this.generateDataSource(dataList);


        if (multi) {
            let values = Array.isArray(this.state.value) ? this.state.value : ( this.state.value ? [ this.state.value ] : [] );
            let bluk = !!this.props.bulk;

            let managedChildren = cloneExtendNestedChildren(
                this.props.children,
                childEle => childEle.type === Option,
                (childEle, idx) => {
                    let childProps = childEle.props || {};

                    return {
                        multi,
                        selected: values.indexOf(childProps.value) > -1,
                        onCheckChanged: checked => {
                            // console.log(checked, childProps.value)
                            let values = Array.isArray(this.state.value) ? this.state.value : ( this.state.value ? [ this.state.value ] : [] );
                            checked && avoidRepeatedPush(values, childProps.value);
                            !checked && removeFromArray(values, childProps.value);
                            this.setState({
                                value: values,
                                invalid: this.checkInvalid(values)
                            }, this.triggerValueChange);
                        }
                    };
                }
            );

            return (
                <div>
                    { bluk && <div className="multi-operations-wrap" style={{paddingTop: '8px'}}>
                        <span className="multi-selectall" onClick={this.selectAll}><Tw>CHOOSE_ALL</Tw></span><span className="multi-cancelselectall" onClick={this.cancelSelectAll}><Tw>CLEAR_ALL</Tw></span>
                    </div> }
                    {managedChildren}
                </div>
            );
        } else {
            let managedChildren = cloneExtendNestedChildren(
                this.props.children,
                childEle => childEle.type === Option,
                (childEle, idx) => {
                    let childProps = childEle.props || {};

                    return {
                        multi,
                        selected: childProps.value === this.state.value
                    };
                }
            );

            return (
                <div>

                    {managedChildren}
                </div>
            );
        }
    }

    triggerValueChange () {
        let dataSourceList = this.state.dataSourceList || [];
        let selectedData = null;
        if (dataSourceList && dataSourceList.length > 0) {
            if (this.state.multi) {
                let value = this.state.value || [];
                selectedData = dataSourceList.filter(data => (value.indexOf(data.id) > -1));
            } else {
                selectedData = dataSourceList.find(data => (data.id === this.state.value));
            }
        }

        let onChangeResult = this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(this.state.value, selectedData);
        Promise.resolve(onChangeResult).then(() => {
            this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ === 'function' && this.props.__parentInjectChange__(this.state.value, this.state.invalid);
        });
        // this.props.__parentInjectChange__ && typeof this.props.__parentInjectChange__ === 'function' && this.props.__parentInjectChange__(this.state.value);
    }

    toggleSelectOption (value) {
        if (this.props.multi) {
            let dataSourceList = this.state.dataSourceList || [];

            let findOptionData = dataSourceList.find(data => data.id === value);
            findOptionData.checked = !findOptionData.checked;

            let values = dataSourceList.filter(data => data.checked).map(data => data.id);

            this.setState({ value: values, currentSelectedValue: value, dataSourceList: dataSourceList }, () => {
                this.triggerValueChange();
            });
        } else {
            this.setState({ value: value, currentSelectedValue: value, dropToggle: false }, () => {
                this.triggerValueChange();
                this.triggerOnVisibleChange();
            });
        }
    }

    triggerOnVisibleChange () {
        let toggle = this.state.dropToggle;

        this.props.onVisibleChange && typeof this.props.onVisibleChange === 'function' && this.props.onVisibleChange(toggle);
    }

    selectTreeRenderFindished () {
        this.dropDownInstahce && this.dropDownInstahce.adujstLayout && this.dropDownInstahce.adujstLayout();
    }
}

class MultiSelect extends Component {
    constructor(props) {
        super(props);
    }

    render() {}
}

class SingleSelect extends Component {
    constructor(props) {
        super(props);
    }

    render() {}
}

SelectCore.Option = Option;
SelectCore.OptGroup = OptGroup;

export default SelectCore;
