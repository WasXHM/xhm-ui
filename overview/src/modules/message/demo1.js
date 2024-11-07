import React, { Component } from 'react';

import ReactDom from 'react-dom';

import { Button, Message } from 'xhm-ui';

export default class Lzf extends Component {
    constructor(props) {
        super(props);

        this.state = {
            toggle: false
        };
    }

    render() {
        return (
            <div style={{ padding: '10px' }}>
                <Button onClick={() => this.setState({ toggle: true })}>Toggle</Button>

                <Message toggle={this.state.toggle} displayTime={2000} onClosed={() => this.setState({ toggle: false })}>
                    <div>消息文本...</div>
                </Message>
            </div>
        );
    }
}
