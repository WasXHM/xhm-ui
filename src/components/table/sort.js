import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { classes } from './../../utils';

import CoreTable from './index.core';

class Table extends CoreTable {
    constructor(props) {
        super(props);
    }

    /** RENDER METHODS **/

    renderOperations(column, idx) {
        // return column.name || column.title;
        return this.renderSort(column, idx);
    }

    renderSort(column, idx) {
        let columnSortEnable = column && column.sort && column.sort.enable !== false;
        if (!columnSortEnable) {
            return null;
        }

        let onChange = function (direction) {
            this.triggerSortChange(column, direction);
        }.bind(this);

        return <ColumnSort key={idx} direction={column.sort.direction} onChange={onChange} />;
    }

    triggerSortChange(targetColumn, direction) {
        this.props.columns.map(column => column.sort && (column.sort.direction = null));
        // this.state.columns.find()
        targetColumn.sort.direction = direction;

        if (targetColumn.sort.onChange &&
            typeof targetColumn.sort.onChange === 'function') {
            targetColumn.sort.onChange(direction);
        } else {
            this.defaultChangeDirection(targetColumn, direction);
        }
    }

    defaultChangeDirection (targetColumn, direction) {
        if (direction == 'asc' || direction == 'desc') {
            this.state.dataSource.forEach((data, idx) => {
                data.originalSortSeq = data.originalSortSeq == undefined || data.originalSortSeq == null ? idx : data.originalSortSeq;
            });
        }

        if (direction == 'asc') {
            this.state.dataSource.sort(function (l, r) {
              return l[targetColumn.key] - r[targetColumn.key];
            });
        } else if (direction == 'desc') {
            this.state.dataSource.sort(function (l, r) {
              return r[targetColumn.key] - l[targetColumn.key];
            });
        } else {
            this.state.dataSource.sort(function (l, r) {
              return l.originalSortSeq - r.originalSortSeq;
            });
            this.state.dataSource.forEach((data, idx) => {
                data.originalSortSeq = null;
            });
        }
        // this.state.dataSource.sort(function () {})
        this.setState({ dataSource: this.state.dataSource });
    }
}

const propTypes = {
    direction: PropTypes.string,
    onChange: PropTypes.func
};

class ColumnSort extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.direction = this.props.direction || null;
        this.setDirection = this.setDirection.bind(this);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps) {
            let newDirection = newProps.direction;
            if (this.state.direction !== newDirection) {
                // this.state.direction = newDirection;
                this.setState({ direction: this.state.direction });
            }
        }
    }

    setDirection() {
        let prevDirection = this.state.direction;
        let direction;
        switch (prevDirection) {
            case 'asc':
                direction = 'desc';
                break;
            case 'desc':
                direction = null;
                break;
            default:
                direction = 'asc';
                break;
        }
        this.setState({ direction: direction }, () => {
            this.triggerOnChange();
        });
    }

    triggerOnChange() {
        this.props.onChange &&
            typeof this.props.onChange === 'function' &&
            this.props.onChange(this.state.direction);
    }

    render() {
        return (
            <span
                className={classes({
                    'xhm-column-sort-container': true,
                    asc: this.state.direction === 'asc',
                    desc: this.state.direction === 'desc'
                })}
                onClick={this.setDirection}
            >
                <i className="iconfont cuicon-sortup asc"></i>
                <i className="iconfont cuicon-sortdown desc"></i>
            </span>
        );
    }
}

ColumnSort.propTypes = propTypes;

export default Table;
