import React, { Component } from 'react';
import { Utils } from 'xhm-ui';
const classes = Utils.classes;

export default class DescTabPanel extends Component {
    constructor(props) {
        super(props);
        this.state = {
            panels: [
                { id: 'info', icon: 'cuicon-info' },
                { id: 'code', icon: 'cuicon-code' }
            ],
            activeId: 'info'
        };
    }

    togglePanel(activeId) {
        this.state.activeId = this.state.activeId == activeId ? null : activeId;
        this.setState({ activeId: this.state.activeId });
    }

    render() {
        var panels = this.state.panels;
        var activeId = this.state.activeId;

        return (
            <div>
                <div className="panel-operations">
                    {panels.map(panel => (
                        <i
                            key={panel.id}
                            className={classes({
                                iconfont: true,
                                [panel.icon]: true,
                                active: panel.id == activeId
                            })}
                            onClick={() => this.togglePanel(panel.id)}
                        ></i>
                    ))}
                </div>
                <div style={{ display: activeId == 'info' ? '' : 'none' }}>{this.props.info}</div>
                <div style={{ display: activeId == 'code' ? '' : 'none' }}>{this.props.code}</div>
            </div>
        );
    }
}
