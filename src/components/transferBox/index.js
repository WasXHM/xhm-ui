import React, { Component, useState, useEffect, useMemo, useRef, Fragment } from 'react';
import PropTypes from 'prop-types';
import Utils from './../../utils';
import Tooltip from './../tooltip';
import SearchInput from './../form/input/searchInput';

const classes = Utils.classes;
const managerOptionDataList = Utils.managerOptionDataList;

export default function TransferBox (props) {
    const {
        value: propsValue,
        options: propsOptions,
        onChange,
        style,
        searchAble
    } = props;
    let [ value, setValue ] = useState(propsValue);
    let [ options, setOptions ] = useState(propsOptions || []);
    let [ keyword, setKeyword ] = useState('');
    const valueRef = useRef(value);
    valueRef.current = value;
    const optionsRef = useRef(options);
    optionsRef.current = options;
    const propsValueRef = useRef(propsValue);
    propsValueRef.current = propsValue;
    const onChangeRef = useRef(onChange);
    onChangeRef.current = onChange;

    useEffect(function () {
        propsValue !== valueRef.current && setValue(propsValue);
        propsOptions !== optionsRef.current && setOptions(propsOptions || []);
    }, [propsOptions, propsValue]);

    useEffect(function () {
        if (value !== propsValueRef.current) {
            const currentOnChange = onChangeRef.current;
            currentOnChange &&
                typeof currentOnChange === 'function' &&
                currentOnChange(value);
        }
    }, [value]);

    let selectOption = function (opt) {
        let newValue = value || [];
        newValue.avoidRepeatedPush(opt.id);
        setValue([...newValue]);
    };

    let unSelectOption = function (opt) {
        let newValue = value || [];
        newValue.remove(opt.id);
        setValue([...newValue]);
    };

    let managedOptions = useMemo(function () {
        return managerOptionDataList(options);
    }, [ options ]);

    return (
        <div className="xhm-transfer-box" style={style}>
            <div className="xhm-transfer-left">
                { (searchAble !== false) &&
                    <div style={{ margin: '8px' }}>
                        <SearchInput style={{ width: '100%' }} value={keyword} onChange={setKeyword} placeholder="搜索"/>
                    </div> }
                <div className="xhm-transfer-options-container">
                {
                    managedOptions.map(opt => (
                        <Fragment key={opt.id}>
                        <div
                            className={classes({ 'option-item hover-highlighter': true, 'disabled': value && value.indexOf(opt.id) > -1 })}
                            style={{ display: (!keyword || (opt.name.indexOf(keyword) > -1)) ? 'block' : 'none' }}
                        >
                            {opt.name}
                            <span className="iconfont cuicon-add_form operator-icon" onClick={function () { selectOption(opt); }} />
                        </div>
                        <Tooltip mode="auto">{opt.name}</Tooltip>
                        </Fragment>
                    ))
                }
                </div>
            </div>
            <div className="xhm-transfer-split" />
            <div className="xhm-transfer-right">
                <div style={{ margin: '8px', color: '#919da3' }}>已选内容</div>
                <div className="xhm-transfer-options-container">
                {
                    managedOptions.map(opt => (
                        <Fragment key={opt.id}>
                        <div className="option-item hover-highlighter" style={{ display: (value && value.indexOf(opt.id) > -1) ? 'block' : 'none' }}>
                            {opt.name}
                            <span className="iconfont cuicon-remove_form operator-icon" onClick={function () { unSelectOption(opt); }} />
                        </div>
                        <Tooltip mode="auto">{opt.name}</Tooltip>
                        </Fragment>
                    ))
                }
                </div>
            </div>
        </div>
    );
}

TransferBox.propTypes = {
    value: PropTypes.array,
    options: PropTypes.array,
    onChange: PropTypes.func,
    style: PropTypes.object,
    searchAble: PropTypes.bool
};
