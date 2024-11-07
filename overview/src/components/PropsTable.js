import React, { Component } from 'react';

import { Table, TranslateWrapper as Tw, Utils } from 'xhm-ui';
let translate = Utils.translate;
let bindTranslateLangChange = Utils.bindTranslateLangChange;
let unBindTranslateLangChange = Utils.unBindTranslateLangChange;

export default class PropsTable extends Component {
    constructor(props) {
        super(props);

        this.state = {
            columns: this.makeColumns()
        };

        this.setColumns = (function () {
            this.setState({ columns: this.makeColumns() });
        }).bind(this);
    }

    makeColumns () {
        return [
            {
                name: translate('参数'),
                dataIndex: 'propsName'
            },
            {
                name: translate('说明'),
                dataIndex: 'desc',
                percentWidth: 20,
                render: function (data) {
                    return <span style={{ textAlign: 'left', display: 'block' }}><Tw>{data.desc}</Tw></span>;
                },
                cellStyle: { textAlign: 'left' }
            },
            {
                name: translate('类型'),
                dataIndex: 'instancetType',
                render: function (data) {
                    return (
                        <span style={{ textAlign: 'left', display: 'block' }}>
                            {data.instancetType}
                        </span>
                    );
                },
                cellStyle: { textAlign: 'left' }
            },
            {
                name: translate('(可选)值(示例)'),
                dataIndex: 'codeExamples',
                percentWidth: 50,
                render: function (data) {
                    return data.todo ? (
                        <span style={{ color: 'red' }}>{data['codeExamples']}(TODO)</span>
                    ) : (
                        <span
                            style={{
                                textAlign: 'left',
                                display: 'block',
                                paddingLeft: '20px',
                                whiteSpace: 'pre-line'
                            }}
                        >
                            <Tw>{data['codeExamples']}</Tw>
                        </span>
                    );
                }
            }
        ];
    }

    componentDidMount () {
        bindTranslateLangChange(this.setColumns);
    }
    componentWillUnmount () {
        unBindTranslateLangChange(this.setColumns);
    }

    render() {
        var propsData = this.props.data;

        return (
            <div style={{ border: '1px solid #e0e0e0' }}>
                <Table dataSource={propsData} columns={this.state.columns}></Table>
            </div>
        );
    }
}
