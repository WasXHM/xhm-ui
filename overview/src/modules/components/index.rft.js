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
        name: 'Checkbox',
        description: 'Checkbox组件， 触发选中行为， 同时支持 CheckBoxGroup 虚拟组件统一管理',
        href: '/button'
      },
      {
        name: 'Radiobox',
        description: '',
        href: '/button'
      }
    ];
  }

  render() {
    return (
      <div style={{ padding: '10px' }}>
        {this.state.componentList.map((component, idx) => (
          <div key={idx} style={{ padding: '10px' }}>
            <div style={{ fontSize: '14px', paddingBottom: '10px', color: '#1890ff' }}>
              {component.name}
            </div>
            <div style={{ fontSize: '12px' }}>
              {component.description && (
                <span style={{ paddingRight: '20px' }}>{component.description}</span>
              )}
              <NavLink style={{ fontSize: '12px', textDecoration: 'none' }} to={component.href}>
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
