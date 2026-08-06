import React, { Component } from 'react';
import Button from './../button';
import PropTypes from 'prop-types';

const propTypes = {
    placeholder: PropTypes.string,
    url: PropTypes.string,

    sizeLimit: PropTypes.number,
    extsLimit: PropTypes.arrayOf(PropTypes.string),

    onChange: PropTypes.func,
    onSuccess: PropTypes.func,
    onFail: PropTypes.func
};

const UploadStatusMap = {
    'INVALID': 'INVALID',
    'START': 'START',
    'INPROGRESS': 'INPROGRESS',
    'SUCCESS': 'SUCCESS',
    'FAILED': 'FAILED'
};

class Upload extends Component {
    constructor(props) {
        super(props);

        this.state = {
            url: props.url,
            status: '',
            statusMessage: '',
            loading: false
        };

        this.state.placeholder = this.props.placeholder || '上传文件';

        this.uploadIpt = null;
        this.clickIpt = this.clickIpt.bind(this);
        this.iptOnChange = this.iptOnChange.bind(this);
    }

    clickIpt () {
        this.uploadIpt && this.uploadIpt.click();
    }

    iptOnChange (e) {
        this.updateState();
    }

    updateState () {
        let statusInfo = this.checkFileStatus();
        this.setState(statusInfo, () => {
            this.triggerOnChange();

            if (this.state.status === UploadStatusMap.START) {
                this.submitUpload();
            }
        });
    }

    checkFileStatus () {
        let file = this.uploadIpt.files[0];
        let filePath = this.uploadIpt.value;

        if (file && filePath) {
            if (this.props.sizeLimit !== null && this.props.sizeLimit !== undefined) {
                if (file.size > (this.props.sizeLimit * 1000)) {
                    return {
                        status: UploadStatusMap.INVALID,
                        statusMessage: '文件大小超过' + this.props.sizeLimit + 'M'
                    };
                }
            }
            if (this.props.extsLimit !== null && this.props.extsLimit !== undefined) {
                let ext = filePath.split('.').pop();
                if (this.props.extsLimit.indexOf(ext) === -1) {
                    return {
                        status: UploadStatusMap.INVALID,
                        statusMessage: '文件格式需符合' + this.props.extsLimit.join(',')
                    };
                }
            }
            return {
                status: UploadStatusMap.START,
                statusMessage: '开始上传'
            };
        }

        return {
            status: '',
            statusMessage: ''
        };
    }

    submitUpload () {
        this.setState({
            status: 'INPROGRESS', statusMessage: '上传中',
            loading: true
        }, () => {
            this.triggerOnChange();

            (new Promise(function (resolve, reject) {
                setTimeout(function () {
                    resolve({ data: 'XAHKFHAUFEKAFHUEAKF' });
                }, 2000);
            })).then(response => {
                this.setState({
                    status: 'SUCCESS',
                    statusMessage: '上传成功',
                    loading: false
                }, () => {
                    this.triggerOnChange();
                });
            });
        });
    }

    render() {
        return (
            <Button
                {...this.props}
                onClick={this.clickIpt}
                icon="order-upload"
                loading={this.state.loading}
            >
                上传文件
                <span style={{'display': 'none'}}>
                    <input
                        ref={element => (this.uploadIpt = element)}
                        type="file"
                        name="dataFile"
                        defaultValue=""
                        onChange={this.iptOnChange}
                    />
                </span>
            </Button>
        );
    }

    triggerOnChange (statusInfo) {
        statusInfo = statusInfo || {
            status: this.state.status,
            statusMessage: this.state.statusMessage
        };

        this.props.onChange && typeof this.props.onChange === 'function' && this.props.onChange(statusInfo);
    }
}

Upload.propTypes = propTypes;

export default Upload;
