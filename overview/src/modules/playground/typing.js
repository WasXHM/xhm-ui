import React, { Component } from 'react';

export default class Typing extends Component {
    constructor (props) {
        super(props);

        this.state = {};
        let content = this.props.content || '';
        this.charArr = content.split('');
        this.delay = this.props.delay || 300;

        this.state.currentContent = '';
    }

    startTyping () {
        this.currentLength = 1;

        this.intervalFlag = setInterval(() => {
            let currentContent = '';
            if (this.currentLength <= this.charArr.length) {
                for (let i = 0; i < this.currentLength; i++) {
                    currentContent += this.charArr[i];
                }
                this.currentLength += 1;
            } else {
                currentContent = ''
                this.currentLength = 1;
            }
            this.setState({ currentContent: currentContent });

        }, this.delay);
    }

    componentDidMount () {
        this.startTyping();
    }

    componentWillUnmount () {
        clearInterval(this.intervalFlag);
    }

    render () {
        return (
            <div style={{ color: 'rgb(94, 11, 13)', fontSize: '16px' }}>{ this.state.currentContent }</div>
        )
    }
}
