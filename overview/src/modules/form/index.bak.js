import React, { useState } from 'react';

import { Radiobox, RadioboxGroup, Textarea } from 'xhm-ui';

export default function demo(props) {
    let [value, setValue] = useState(null);

    return (
        <div>
            <div className="xhm-form-input-container">
                <RadioboxGroup
                    value={value}
                    onChange={function (newValue) {
                        setValue(newValue);
                    }}
                    name="xkeaWantTime"
                >
                    <Radiobox value="morning">早上</Radiobox>
                    <Radiobox value="afternoon">中午</Radiobox>
                    <Radiobox value="evening">晚上</Radiobox>
                </RadioboxGroup>
            </div>

            <div>{value}</div>

            <div>
                <Textarea require style={{ width: '400px' }} />
            </div>
        </div>
    );
}
