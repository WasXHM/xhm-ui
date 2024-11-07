import React, { Component } from 'react';
import Header from './common/header';

import { BrowserRouter } from 'react-router-dom';
import RouterSwitcher from './routerSwitcher';
import RouterContainer from './routerContainer';

export default class App extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.todoVisible = false;
    }
    render() {
        return (
            <div className="flex-column">
                <BrowserRouter basename="/xhm-ui-overview/">
                    <Header></Header>
                    <div className="flex-column">
                        <div
                            className="flex-column"
                            style={{
                                paddingLeft: '200px',
                                position: 'relative',
                                flex: 1,
                                overflow: 'auto'
                            }}
                        >
                            <div
                                style={{
                                    position: 'absolute',
                                    width: '200px',
                                    left: 0,
                                    top: 0,
                                    bottom: 0,
                                    borderRight: '1px solid #ccc',
                                    overflow: 'auto'
                                }}
                            >
                                <RouterSwitcher />
                            </div>
                            <div style={{ height: '100%', overflow: 'auto' }}>
                                <RouterContainer />
                            </div>
                        </div>
                    </div>
                </BrowserRouter>
            </div>
        );
    }
}
