import React, { Component } from 'react';
import PropTypes from 'prop-types';

const propTypes = {
    currentStepId: PropTypes.number,
    stepDataList: PropTypes.arrayOf(PropTypes.object)
};

class Steps extends Component {
    constructor(props) {
        super(props);
        this.state = {};
        this.state.arrowFlag = '999999';
        this.state.arrowLengthPer = 4;
        this.state.currentStepId = this.props.currentStepId;
    }
    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            this.setState({
                currentStepId: newProps.currentStepId
            });
        }
    }
    widthCalculter() {
        let length = this.props.stepDataList.length;
        return (100 - (length - 1) * this.state.arrowLengthPer) / length;
    }

    render() {
        return (
            <div className="xhm-steps">
                {this.props.stepDataList.map((item, index) => {
                    return (
                        <div
                            key={index}
                            className={
                                (index !== this.state.arrowFlag ? 'xhm-step-wrap' : '') +
                                (index === this.state.arrowFlag ? 'xhm-step-arrow' : '')
                            }
                            style={{
                                width:
                                    index !== this.state.arrowFlag
                                        ? this.widthCalculter() + '%'
                                        : this.state.arrowLengthPer + '%'
                            }}
                        >
                            <div
                                className={`xhm-step ${
                                    index + 1 === this.state.currentStepId ? 'current' : ''
                                } ${index + 1 < this.state.currentStepId ? 'finished' : ''} ${
                                    index + 1 > this.state.currentStepId ? 'behind' : ''
                                }`}
                            >
                                {index + 1 < this.state.currentStepId ? (
                                    <span className="xhm-step-num">
                                        {' '}
                                        <i className="iconfont cuicon-Submission"></i>
                                    </span>
                                ) : (
                                    <span className="xhm-step-num">{index + 1}</span>
                                )}
                                <span className="xhm-step-name">{item.name}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    }
}

Steps.propTypes = propTypes;

export default Steps;
