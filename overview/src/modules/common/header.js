import React, { Component } from 'react';

import {withRouter}from "react-router-dom"

import localLogo from './../../assets/images/logo.png';

import { SuperSelect as Select, Utils, Input, TranslateWrapper as Tw } from 'xhm-ui';

export default withRouter(class Header extends Component {
    constructor(props) {
        super(props);

        this.state = {
            specialColor: '',
            themePrimaryColor: '#1890ff',
            lang: Utils.cookie.get('lang')
        };
        this.setThemeColor = this.setThemeColor.bind(this);
        this.setSpecialColor = this.setSpecialColor.bind(this);
        this.setLang = this.setLang.bind(this);
    }

    setThemeColor (color) {
        Utils.deployTheme({ 'primary-color': color });

        this.setState({
            themePrimaryColor: color,
            specialColor: color
        }, () => {

        });
    }

    setSpecialColor (color) {
        this.setState({
            specialColor: color
        }, () => {
            if (Utils.colorAvailable(this.state.specialColor)) {
                this.setThemeColor(this.state.specialColor);
            }
        });
    }

    setLang (langKey) {
        this.setState({
            lang: langKey
        }, () => {
            Utils.setTranslateLang(langKey);
            Utils.cookie.set('lang', langKey);
        })
    }

    render() {
        let themeColors = Utils.getThemeColors();

        return (
            <div className="header-container" style={{ backgroundColor: themeColors['primary-color-60'] }}>
                <span className="header-nav">
                    <div
                        className="header-logo"
                        onClick={() => {
                            // window.location = '/xhm-ui-overview/home';
                            // history.pushState({}, '', '/xhm-ui-overview/home')
                            this.props.history && this.props.history.push('/home')
                        }}
                    >
                        <span
                            className="iconfont cuicon-chiefclouds"
                            style={{
                                height: '30px',
                                lineHeight: '30px',
                                fontSize: '30px',
                                cursor: 'pointer',
                                color: themeColors['primary-color']
                            }}
                        ></span>
                    </div>
                    <span className="header-title" style={{ color: themeColors['primary-color'] }}>XHM-UI</span>
                    <span className="header-sub-title" ><Tw>通用组件集合</Tw>（ React ）</span>
                </span>
                <span style={{ paddingRight: '20px' }}>
                    {/*<Select
                        placeholder="请选择主题色"
                        value={this.state.themePrimaryColor}
                        options={[
                            'darkviolet',
                            'slateblue',
                            '#f08080',
                            'dodgerblue',
                            'rgb(43, 149, 179)',
                            'turquoise',
                            '#1790E4',
                            'gold',
                            'darkorange'
                        ]}
                        onChange={this.setThemeColor}
                    />*/}
                    <Select
                        placeholder="请选择主题色"
                        value={this.state.themePrimaryColor}
                        onChange={this.setThemeColor}
                    >
                        <Select.OptGroup label="HEX">
                        {
                            [
                                { value: '#1890ff', label: '新版驰骛蓝 - #1890ff' },
                                { value: '#f08080', label: 'Alert - #f08080' },
                                { value: '#1790E4', label: '哆来A梦 - #1790E4' }
                            ].map(color => (
                                <Select.Option key={color.value} value={color.value}><span style={{color: color.value}}>{color.label}</span></Select.Option>
                            ))
                        }
                        </Select.OptGroup>
                        <Select.OptGroup label="Color Name">
                        {
                            [
                                'darkviolet',
                                'slateblue',
                                'dodgerblue',
                                'turquoise',
                                'gold',
                                'darkorange'
                            ].map(color => (
                                <Select.Option key={color} value={color}><span style={{color: color}}>{color}</span></Select.Option>
                            ))
                        }
                        </Select.OptGroup>
                        <Select.OptGroup label="RGB">
                        {
                            [
                                { value: 'rgb(43, 149, 179)', label: '旧版驰骛蓝 - rgb(43, 149, 179)' },
                                { value: 'rgb(0, 0, 0)', label: 'rgb(0, 0, 0)' },
                            ].map(color => (
                                <Select.Option key={color.value} value={color.value}><span style={{color: color.value}}>{color.label}</span></Select.Option>
                            ))
                        }
                        </Select.OptGroup>
                    </Select>
                    <span style={{ 'verticalAlign': 'middle', 'fontSize': '12px', marginLeft: '10px' }}><Tw>或自定义主题色</Tw>： </span>
                    <Input debounce value={this.state.specialColor} onChange={this.setSpecialColor} style={{ 'verticalAlign': 'middle', width: '100px', }} />

                    <Select
                        placeholder="请选择语言"
                        value={this.state.lang}
                        options={[
                            'en-US',
                            'zh-CN',
                            'zh-HK'
                        ]}
                        onChange={this.setLang}
                        style={{ marginLeft: "20px" }}
                    />
                </span>
            </div>
        );
    }
})
