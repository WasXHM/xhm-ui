import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Utils } from 'xhm-ui';
import packageInfo from '../../../../package.json';

const themeColors = ['#1890ff', '#147d73', '#b35f3f', '#6f6b62'];

const applyTheme = color => {
    if (!Utils.colorAvailable(color)) {
        return;
    }

    Utils.deployTheme({ 'primary-color': color });
    document.documentElement.style.setProperty('--docs-accent', color);
};

export default function Header(props) {
    const [themeColor, setThemeColor] = useState('#1890ff');

    useEffect(() => {
        applyTheme(themeColor);
    }, [themeColor]);

    return (
        <header className="docs-header">
            <div className="docs-header-brand-row">
                <button
                    className={`docs-menu-trigger ${props.navigationVisible ? 'is-active' : ''}`}
                    type="button"
                    aria-label={props.navigationVisible ? '关闭组件导航' : '打开组件导航'}
                    aria-expanded={props.navigationVisible}
                    onClick={props.onMenuToggle}
                >
                    <span />
                    <span />
                </button>
                <NavLink className="docs-brand" exact to="/" aria-label="XHM UI 首页">
                    <span className="docs-brand-mark" aria-hidden="true">
                        <span />
                    </span>
                    <span className="docs-brand-copy">
                        <strong>XHM UI</strong>
                        <small>React component reference</small>
                    </span>
                </NavLink>
                <span className="docs-version">v{packageInfo.version}</span>
            </div>

            <div className="docs-header-actions">
                <nav className="docs-header-links" aria-label="主导航">
                    <NavLink exact to="/" activeClassName="is-active">
                        开始
                    </NavLink>
                    <NavLink to="/overview" activeClassName="is-active">
                        组件索引
                    </NavLink>
                </nav>

                <div className="docs-theme-control" aria-label="主题色">
                    <span className="docs-theme-label">主题</span>
                    {themeColors.map(color => (
                        <button
                            key={color}
                            className={themeColor === color ? 'is-active' : ''}
                            type="button"
                            aria-label={`使用主题色 ${color}`}
                            title={color}
                            style={{ '--swatch-color': color }}
                            onClick={() => setThemeColor(color)}
                        />
                    ))}
                    <label className="docs-custom-color" title="自定义主题色">
                        <span className="sr-only">自定义主题色</span>
                        <input
                            type="color"
                            value={themeColor}
                            onChange={event => setThemeColor(event.target.value)}
                        />
                    </label>
                </div>
            </div>
        </header>
    );
}
