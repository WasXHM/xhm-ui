import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Select from './../select/super-select';

import Tw from './../translate';

// ##### PROPS
//
// |  参数   | 说明  | 类型 | (可选)值(示例) |
// |  ----  | ----  | ---- | ---- |
// | total | 总条目数 | Number | 必填 |
// | pageSize  | 每页条目书 | Number | 必填 |
// | pageIndex | 当前页码 | Number | 非必填, 最小值“1” |
// | onChange | 分页改变回调 | Function | 接受两个参数， 分别是 pageIndex, pageSize。 示例： function (pageIndex, pageSize) {} |
// | disabled | 不可用状态 | Boolen | 默认 false |

const PageSizeOptions = [5, 10, 30, 50, 100];

const propTypes = {
    total: PropTypes.number,
    pageIndex: PropTypes.number,
    pageSize: PropTypes.number,
    onChange: PropTypes.func,
    disabled: PropTypes.bool
};

class Pagination extends Component {
    constructor (props) {
        super(props);

        this.state = {};
        this.state.pageIndex = this.props.pageIndex || 1;
        this.state.pageSize = this.props.pageSize || 10;

        this.pageSizeChangeHandler = this.pageSizeChangeHandler.bind(this);
        this.onPaginationChange = this.onPaginationChange.bind(this);
    }

    UNSAFE_componentWillReceiveProps (newProps) {
        if (newProps) {
            if (newProps.total !== this.props.total) {
                this.setState({
                    total: newProps.total
                });
            }
            if (newProps.pageIndex !== null && newProps.pageIndex !== undefined) {
                if (newProps.pageIndex !== this.state.pageIndex) {
                    // this.state.pageIndex = newProps.pageIndex;
                    this.setState({ pageIndex: newProps.pageIndex });
                }
            }
            if (newProps.pageSize !== null && newProps.pageSize !== undefined) {
                if (newProps.pageSize !== this.state.pageSize) {
                    this.setState({
                        pageSize: newProps.pageSize
                    });
                }
            }
        }
    }

    refreshPages(pageSize, total) {
        total = total || this.props.total;
        if (!total) {
            return [];
        }

        // 重新计算最大页面数
        let limit = pageSize || this.state.pageSize;

        const maxPage = Math.ceil(total / limit);
        let pagesArr = Array(maxPage).fill(1);

        let pagesArrNum = [];
        pagesArr.map((item, index) => {
            pagesArrNum.push(index + 1);
        });

        // this.state.pagesArrNum = pagesArrNum;
        return pagesArrNum;
    }

    triggerOnPaginate() {
        // debugger;
        this.props.onChange &&
            typeof this.props.onChange === 'function' &&
            this.props.onChange({ pageIndex: this.state.pageIndex, pageSize: this.state.pageSize });
    }
    hasNext() {
        return this.state.pageIndex * this.state.pageSize < this.props.total;
    }
    hasPrevious() {
        return this.state.pageIndex > 1;
    }
    // max() {
    //     return this.hasNext() ? this.state.pageIndex * this.state.pageSize : this.props.total;
    // }
    //
    // min() {
    //     return this.isPositive(this.props.total) ? this.state.pageIndex * this.state.pageSize - this.state.pageSize + 1 : 0;
    // }
    //
    // isPositive(number) {
    //     return parseInt(number, 10) > 0;
    // }
    onPaginationChange(pageIndex) {
        this.setState(
            {
                pageIndex: pageIndex
            },
            () => {
                this.triggerOnPaginate();
            }
        );
    }
    // pages() {
    //   return this.isPositive(this.props.total) ? Math.ceil(this.props.total / (this.isPositive(this.props.limit) ? this.props.limit : 1)) : 1;
    // }
    previous() {
        if (!this.hasPrevious()) {
            return;
        }
        this.setState(
            {
                pageIndex: this.state.pageIndex - 1
            },
            () => {
                this.triggerOnPaginate();
            }
        );
    }
    next() {
        if (!this.hasNext()) {
            return;
        }
        let pageIndex = this.state.pageIndex + 1;
        this.setState(
            {
                pageIndex: pageIndex
            },
            () => {
                this.triggerOnPaginate();
            }
        );
    }

    pageSizeChangeHandler(pageSize) {
        this.setState(
            {
                pageSize: pageSize,
                pageIndex: 1
            },
            () => {
                this.triggerOnPaginate();
            }
        );
    }

    render() {
        let pagesArrNum = this.refreshPages();

        return (
            <div className="xhm-pagination">
                <div className="total-current">
                    {/*共{this.props.total || '0'}条记录，当前为{*/}
                     {/*this.props.total ? (this.state.pageIndex - 1) * this.state.pageSize + 1 : 0*/}
                    {/*}-{*/}
                     {/*Math.min(this.state.pageIndex * this.state.pageSize,this.props.total)*/}
                    {/*}条*/}

                    <Tw>TOTAL_OF</Tw> {this.props.total || '0'} <Tw>UNIT_RECORDS</Tw>，<Tw>CURRENT_RECORDS</Tw> {
                     this.props.total ? this.state.pageIndex * this.state.pageSize - this.state.pageSize + 1 : 0
                    }-{
                     Math.min(this.state.pageIndex * this.state.pageSize,this.props.total)
                    }
                </div>
                {this.props.total && (
                    <div className="pagination-wrap">
                        <div className="custom-select-icon">
                            <Select
                                value={this.state.pageSize}
                                options={PageSizeOptions}
                                popupClassName="pagination"
                                onChange={this.pageSizeChangeHandler}
                                suffixIcon={() => {
                                   return (<i className="icon-drop iconfont cuicon-expand" />);
                                }}
                             />
                        </div>
                        <span className="terms-of-page"><Tw>EACH_PAGE_COUNT</Tw></span>
                        <div className="md-icon-button" onClick={() => this.previous()}>
                            <i className="iconfont cuicon-arrow-left" />
                        </div>
                        <div className="custom-select-icon page-size">
                            <Select
                                value={this.state.pageIndex}
                                options={pagesArrNum}
                                popupClassName="pagination"
                                onChange={this.onPaginationChange}
                                suffixIcon={() => {
                                    return (<i className="icon-drop iconfont cuicon-expand" />);
                                 }}
                             />
                        </div>
                        <div className="md-icon-button" onClick={() => this.next()}>
                            <i className="iconfont cuicon-arrow-right1" />
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

Pagination.propTypes = propTypes;

export default Pagination;
