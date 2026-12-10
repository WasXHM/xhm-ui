import React, { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';

import { componentCatalog, componentCategories } from '../data/componentCatalog';

const normalize = value => (value || '').trim().toLocaleLowerCase();

export default function RouterSwitcher({ onNavigate }) {
    const [query, setQuery] = useState('');
    const searchInput = useRef(null);
    const normalizedQuery = normalize(query);

    useEffect(() => {
        const focusSearch = event => {
            const targetName = event.target && event.target.tagName;
            const isTyping = targetName === 'INPUT' || targetName === 'TEXTAREA';
            if (event.key === '/' && !isTyping) {
                event.preventDefault();
                searchInput.current && searchInput.current.focus();
            }
        };

        window.addEventListener('keydown', focusSearch);
        return () => window.removeEventListener('keydown', focusSearch);
    }, []);

    const filteredComponents = useMemo(() => {
        if (!normalizedQuery) {
            return componentCatalog;
        }

        return componentCatalog.filter(component =>
            normalize(
                [
                    component.name,
                    component.title,
                    component.summary,
                    component.tags.join(' '),
                    component.exports.join(' ')
                ].join(' ')
            ).includes(normalizedQuery)
        );
    }, [normalizedQuery]);

    return (
        <div className="docs-navigation">
            <div className="docs-sidebar-intro">
                <span>组件目录</span>
                <strong>{componentCatalog.length}</strong>
            </div>

            <label className="docs-search">
                <span className="sr-only">搜索组件</span>
                <input
                    ref={searchInput}
                    type="search"
                    value={query}
                    placeholder="搜索组件或能力"
                    onChange={event => setQuery(event.target.value)}
                />
                <kbd>/</kbd>
            </label>

            <nav className="docs-nav" aria-label="文档章节">
                {!normalizedQuery && (
                    <div className="docs-nav-group docs-nav-group-primary">
                        <span className="docs-nav-label">文档</span>
                        <NavLink exact to="/" activeClassName="is-active" onClick={onNavigate}>
                            <span>开始使用</span>
                        </NavLink>
                        <NavLink to="/overview" activeClassName="is-active" onClick={onNavigate}>
                            <span>组件总览</span>
                            <small>{componentCatalog.length}</small>
                        </NavLink>
                    </div>
                )}

                {componentCategories.map(category => {
                    const components = filteredComponents.filter(
                        component => component.categoryId === category.id
                    );

                    if (!components.length) {
                        return null;
                    }

                    return (
                        <div className="docs-nav-group" key={category.id}>
                            <span className="docs-nav-label">
                                {category.title}
                                <small>{components.length}</small>
                            </span>
                            {components.map(component => {
                                return <NavLink
                                    key={component.id}
                                    to={component.path}
                                    activeClassName="is-active"
                                    onClick={onNavigate}
                                >
                                    <span>{component.name}</span>
                                    {component.status === 'bug' && <span className='iconfont cuicon-info' style={{ color: 'red', fontSize: '13px' }}></span>}
                                    <small>{component.title}</small>
                                </NavLink>
                            })}
                        </div>
                    );
                })}

                {!filteredComponents.length && (
                    <div className="docs-nav-empty">
                        <strong>没有匹配项</strong>
                        <span>尝试组件名称、中文用途或能力关键词。</span>
                        <button type="button" onClick={() => setQuery('')}>
                            清除搜索
                        </button>
                    </div>
                )}
            </nav>
        </div>
    );
}
