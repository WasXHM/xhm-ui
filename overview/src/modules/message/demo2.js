import React, { Component } from 'react';

import ReactDom from 'react-dom';

import { Button, Message } from 'xhm-ui';

export default class Lzf extends Component {
    constructor(props) {
        super(props);

        this.state = {
            toggle: false,
            toggle2: false,
            toggle4: false,
        };
    }

    render() {
        return (
            <div style={{ padding: '10px' }}>
                <Button onClick={() => this.setState({ toggle: true })}>维持1秒</Button>
                <Button onClick={() => this.setState({ toggle2: true })}>维持2秒</Button>
                <Button onClick={() => this.setState({ toggle4: true })}>维持4秒</Button>

                <Message toggle={this.state.toggle} displayTime={1000} onClosed={() => this.setState({ toggle: false })}>
                    <div>维持1秒...</div>
                </Message>
                <Message toggle={this.state.toggle2} displayTime={2000} onClosed={() => this.setState({ toggle2: false })}>
                    <div>维持2秒...</div>
                </Message>
                <Message toggle={this.state.toggle4} displayTime={4000} onClosed={() => this.setState({ toggle4: false })}>
                    <div>维持4秒...</div>
                </Message>
            </div>
        );
    }
}
