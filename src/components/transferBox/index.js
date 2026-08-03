import React, { Component, useState, useEffect, useMemo, Fragment } from 'react';
import Utils from './../../utils';
import Tooltip from './../tooltip';
import SearchInput from './../form/input/searchInput';

const classes = Utils.classes;
const managerOptionDataList = Utils.managerOptionDataList;

export default function TransferBox (props) {
    let [ value, setValue ] = useState(props.value);
    let [ options, setOptions ] = useState(props.options || []);
    let [ keyword, setKeyword ] = useState("");

    useEffect(function () {
        props.value !== value && setValue(props.value);
        props.options !== options && setValue(props.options);
    }, [ props.value, props.options ]);

    useEffect(function () {
        if (value !== props.value) {
            props.onChange && typeof props.onChange === 'function' && props.onChange(value);
        }
    }, [ value ]);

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
        <div className="xhm-transfer-box" style={props.style}>
            <div className="xhm-transfer-left">
                { (props.searchAble !== false) &&
                    <div style={{ margin: "8px" }}>
                        <SearchInput style={{ width: "100%" }} value={keyword} onChange={setKeyword} placeholder="搜索"/>
                    </div> }
                <div className="xhm-transfer-options-container">
                {
                    managedOptions.map(opt => (
                        <Fragment key={opt.id}>
                        <div
                            className={classes({ "option-item hover-highlighter": true, "disabled": value && value.indexOf(opt.id) > -1 })}
                            style={{ display: (!keyword || (opt.name.indexOf(keyword) > -1)) ? 'block' : 'none' }}
                        >
                            {opt.name}
                            <span className="iconfont cuicon-add_form operator-icon" onClick={function () { selectOption(opt); }}></span>
                        </div>
                        <Tooltip mode="auto">{opt.name}</Tooltip>
                        </Fragment>
                    ))
                }
                </div>
            </div>
            <div className="xhm-transfer-split"></div>
            <div className="xhm-transfer-right">
                <div style={{ margin: "8px", color: "#919da3" }}>已选内容</div>
                <div className="xhm-transfer-options-container">
                {
                    managedOptions.map(opt => (
                        <Fragment key={opt.id}>
                        <div className="option-item hover-highlighter" style={{ display: (value && value.indexOf(opt.id) > -1) ? 'block' : 'none' }}>
                            {opt.name}
                            <span className="iconfont cuicon-remove_form operator-icon" onClick={function () { unSelectOption(opt); }}></span>
                        </div>
                        <Tooltip mode="auto">{opt.name}</Tooltip>
                        </Fragment>
                    ))
                }
                </div>
            </div>
        </div>
    )
}
