import React, { Component } from 'react';

import ReactDom from 'react-dom';

import { Popup } from 'xhm-ui';

export default class Lzf extends Component {
    constructor(props) {
        super(props);

        this.state = {};
    }

    render() {
        return (
            <div style={{ padding: '10px' }}>
                <span>TRIGGER</span>
                <Popup>
                    <div>This is Popup Container ~</div>
                </Popup>
            </div>
        );
    }
}
