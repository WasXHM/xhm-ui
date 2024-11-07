import React, { Component } from 'react';

import ReactDom from 'react-dom';

import { Button, Message } from 'xhm-ui';

export default function () {
    return (
        <div style={{ padding: '10px' }}>
            <Button onClick={() => Message.alert('COMMON ALERT...')}>ALERT</Button>
            <Button onClick={() => Message.success('SUCCESS ALERT...')}>SUCCESS</Button>
            <Button onClick={() => Message.warn('WARN ALERT...')}>WARN</Button>
            <Button onClick={() => Message.error('ERROR ALERT...')}>ERROR</Button>
        </div>
    );
}
//
// export default class Lzf extends Component {
//     constructor(props) {
//         super(props);
//
//         this.state = {
//             toggleSuccess: false,
//             toggleWarn: false,
//             toggleError: false
//         };
//     }
//
//     render() {
//         return (
//             <div style={{ padding: '10px' }}>
//                 <Button onClick={() => this.setState({ toggleSuccess: true })}>SUCCESS</Button>
//                 <Button onClick={() => this.setState({ toggleWarn: true })}>WARN</Button>
//                 <Button onClick={() => this.setState({ toggleError: true })}>ERROR</Button>
//
//                 <Message toggle={this.state.toggleSuccess} displayTime={10000} type="success" onClosed={() => this.setState({ toggleSuccess: false })}>
//                     <div style={{ height: "300px" }}>SUCCESS...</div>
//                 </Message>
//                 <Message toggle={this.state.toggleWarn} displayTime={10000} type="warn" onClosed={() => this.setState({ toggleWarn: false })}>
//                     <div>WARN...</div>
//                 </Message>
//                 <Message toggle={this.state.toggleError} displayTime={10000} type="error" onClosed={() => this.setState({ toggleError: false })}>
//                     <div>ERROR...</div>
//                 </Message>
//             </div>
//         );
//     }
// }
