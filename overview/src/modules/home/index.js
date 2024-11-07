import React, { Component } from 'react';

import { LoadingDimmer, Utils } from 'xhm-ui';

export default class Home extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    let primaryColor = Utils.getThemeColors('primary-color');
    console.log('PrimaryColor', primaryColor);
    return (
        <div style={{ height: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ paddingBottom: '480px', textAlign: 'center' }}>
                <div style={{ color: primaryColor, fontSize: '30px', paddingBottom: '10px' }}>XHM-UI</div>
                <div>通用组件集合， 基于React实现</div>
            </div>
        </div>
    );
  }
}
