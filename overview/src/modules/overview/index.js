import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';

export default class Components extends Component {
    constructor(props) {
        super(props);

        this.state = {};
        this.state.componentList = [
            {
                name: 'Button',
                description: '基本按钮组件， 封装基本点击行为并且提供几种默认样式选择',
                href: '/button'
            },
            {
                name: 'DropDown',
                description: '下拉框容器',
                href: '/dropdown_v2'
            },
            {
                name: 'Calendar',
                description: '日历',
                href: '/calendar'
            },
            {
                name: 'Input',
                description: 'Input组件， 标准输入框',
                href: '/input'
            },
            {
                name: 'Checkbox',
                description:
                    'Checkbox组件， 触发多选选中行为， 同时支持 CheckBoxGroup 虚拟组件统一管理',
                href: '/checkbox'
            },
            {
                name: 'CheckboxGroup',
                description: 'Checkbox 分组管理容器',
                href: '/checkbox_group'
            },
            {
                name: 'Radiobox',
                description:
                    'Radiobox组件， 触发单选选中行为， 同一 RadioboxGroup 组件内选中行为互斥',
                href: '/radiobox'
            },
            {
                name: 'DatePicker',
                description: 'DatePicker组件， 选择日期',
                href: '/date-picker'
            },
            {
                name: 'DateRangePicker',
                description: '日期范围选择器',
                href: '/date-range-picker'
            },
            {
                name: 'DateTimePicker',
                description: '日期时间选择器',
                href: '/datetime-picker'
            },
            {
                name: 'TimePicker',
                description: '时刻选择器',
                href: '/timePicker'
            },
            {
                name: 'Select',
                description: '下拉选择组件',
                href: '/select'
            },
            {
                name: 'TransferBox',
                description: '穿梭框',
                href: '/transferBox'
            },
            {
                name: 'Pagination',
                description: '分页',
                href: '/pagination'
            },
            {
                name: 'ActiveTab',
                description: '分页',
                href: '/active-tab'
            },
            {
                name: 'Popup',
                description: '弹出气泡',
                href: '/popup'
            },
            {
                name: 'Tooltip',
                description: '悬浮提示',
                href: '/tooltip'
            },
            {
                name: 'Dialog',
                description: '对话框',
                href: '/dialog'
            },
            {
                name: 'Drawer',
                description: '抽屉',
                href: '/drawer'
            },
            {
                name: 'Message',
                description: '消息通知',
                href: '/message'
            },
            {
                name: 'Tree',
                description: 'Tree组件， 嵌套数据源表达方式',
                href: '/tree'
            },
            {
                name: 'Table',
                description: '表格组件， 二维数据结构表达方式',
                href: '/table'
            }
        ];
    }

    render() {
        return (
            <div style={{ padding: '10px' }}>
                {this.state.componentList.map((component, idx) => (
                    <div key={idx} style={{ padding: '10px' }}>
                        <div className="overview-component-title" style={{ fontSize: '14px', paddingBottom: '10px' }}>
                            {component.name}
                        </div>
                        <div style={{ fontSize: '12px' }}>
                            {component.description && (
                                <span style={{ paddingRight: '20px' }}>
                                    {component.description}
                                </span>
                            )}
                            <NavLink
                                style={{ fontSize: '12px', textDecoration: 'none' }}
                                to={component.href}
                            >
                                <span>详情 -></span>
                            </NavLink>
                        </div>
                        <div style={{}}></div>
                    </div>
                ))}
            </div>
        );
    }
}
