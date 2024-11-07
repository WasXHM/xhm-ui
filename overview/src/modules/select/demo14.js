import React, { Component, useState } from 'react';

import { SuperSelect as Select, Utils } from 'xhm-ui';

const MakeDataList = function () {
    return [
        {"id":10,"name":"浏览下单","objectName":"下单买家"},
        {"id":11,"name":"交易模型","objectName":"注册会员"},
        {"id":15,"name":"消费者模型","objectName":"消费者v3"},
        {"id":33,"name":"京东会员","objectName":"注册会员"},
        {"id":35,"name":"拼多多会员","objectName":"注册会员"}
    ];
};

const options = MakeDataList();

export default function (props) {
    let [action, setAction] = useState();

    let primaryColor = Utils.getThemeColors('primary-color');

    let selectedAction = options.find(function (opt) {
        return action && (action == opt.id)
    }); //.name;

    return (
        <div>
            <Select
                value={action} options={options} onChange={setAction}
                style={{ width: '300px' }}
                customRenderer={{
                    selectedValue: function (defaultComponent, dataSourceList) {
                        return selectedAction ? <>
                            {selectedAction.objectName && <span style={{ padding: '10px 4px', background: '#F3F6FB', borderRadius: '2px', marginRight: '4px', color: primaryColor }}>{selectedAction.objectName}</span>}
                            {defaultComponent}
                        </> : null
                    }
                }}
            ></Select>
        </div>
    );
}
