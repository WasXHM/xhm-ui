import React, { useEffect, useMemo, useState } from 'react';
import { Link, useHistory, useLocation } from 'react-router-dom';

import {
    componentCatalog,
    componentCategories,
    getCategory
} from '../../data/componentCatalog';

const ALL_CATEGORIES = 'all';

const normalize = value => (value || '').trim().toLocaleLowerCase();

const getCategoryFromSearch = search => {
    const categoryId = new URLSearchParams(search).get('category');
    return componentCategories.some(category => category.id === categoryId)
        ? categoryId
        : ALL_CATEGORIES;
};

const matchesQuery = (component, query) => {
    if (!query) {
        return true;
    }

    const category = getCategory(component.categoryId);
    const searchableContent = [
        component.name,
        component.title,
        component.summary,
        component.source,
        category && category.title,
        component.exports.join(' '),
        component.tags.join(' ')
    ].join(' ');

    return normalize(searchableContent).includes(query);
};

export default function Overview() {
    const history = useHistory();
    const location = useLocation();
    const [query, setQuery] = useState('');
    const [categoryId, setCategoryId] = useState(() =>
        getCategoryFromSearch(location.search)
    );
    const normalizedQuery = normalize(query);

    useEffect(() => {
        setCategoryId(getCategoryFromSearch(location.search));
    }, [location.search]);

    const filteredComponents = useMemo(
        () =>
            componentCatalog.filter(component => {
                const categoryMatches =
                    categoryId === ALL_CATEGORIES ||
                    component.categoryId === categoryId;
                return categoryMatches && matchesQuery(component, normalizedQuery);
            }),
        [categoryId, normalizedQuery]
    );

    const visibleCategories = componentCategories.filter(category =>
        filteredComponents.some(component => component.categoryId === category.id)
    );

    const selectCategory = nextCategoryId => {
        setCategoryId(nextCategoryId);
        history.replace({
            pathname: '/overview',
            search:
                nextCategoryId === ALL_CATEGORIES
                    ? ''
                    : `?category=${nextCategoryId}`
        });
    };

    const clearFilters = () => {
        setQuery('');
        selectCategory(ALL_CATEGORIES);
    };

    return (
        <div className="docs-page docs-overview-page">
            <header className="docs-overview-header">
                <p className="docs-eyebrow">COMPONENT INDEX</p>
                <h1 className="docs-page-title">组件总览</h1>
                <p className="docs-page-lead">
                    以能力分类浏览全部 {componentCatalog.length} 个组件条目，或通过中英文名称、用途、公开导出与标签快速定位。
                </p>
            </header>

            <section className="docs-overview-controls" aria-label="筛选组件">
                <label className="docs-overview-search">
                    <span>搜索组件</span>
                    <input
                        type="search"
                        value={query}
                        placeholder="例如：Select、日期、异步"
                        onChange={event => setQuery(event.target.value)}
                    />
                </label>

                <div className="docs-overview-filters" aria-label="按分类筛选">
                    <button
                        className={categoryId === ALL_CATEGORIES ? 'is-active' : ''}
                        type="button"
                        aria-pressed={categoryId === ALL_CATEGORIES}
                        onClick={() => selectCategory(ALL_CATEGORIES)}
                    >
                        全部
                        <span>{componentCatalog.length}</span>
                    </button>
                    {componentCategories.map(category => {
                        const categoryCount = componentCatalog.filter(
                            component => component.categoryId === category.id
                        ).length;

                        return (
                            <button
                                className={categoryId === category.id ? 'is-active' : ''}
                                key={category.id}
                                type="button"
                                aria-pressed={categoryId === category.id}
                                onClick={() => selectCategory(category.id)}
                            >
                                {category.title}
                                <span>{categoryCount}</span>
                            </button>
                        );
                    })}
                </div>
            </section>

            <div className="docs-overview-result-bar" aria-live="polite">
                <span>
                    显示 <strong>{filteredComponents.length}</strong> 个组件条目
                </span>
                {(normalizedQuery || categoryId !== ALL_CATEGORIES) && (
                    <button type="button" onClick={clearFilters}>
                        清除筛选
                    </button>
                )}
            </div>

            {visibleCategories.map(category => {
                const categoryComponents = filteredComponents.filter(
                    component => component.categoryId === category.id
                );

                return (
                    <section
                        className="docs-overview-category"
                        key={category.id}
                        aria-labelledby={`category-${category.id}`}
                    >
                        <div className="docs-overview-category-heading">
                            <div>
                                <h2 id={`category-${category.id}`}>
                                    {category.title}
                                </h2>
                                <p>{category.description}</p>
                            </div>
                            <span>{categoryComponents.length}</span>
                        </div>

                        <div className="docs-overview-grid">
                            {categoryComponents.map(component => (
                                <article
                                    className="docs-component-card"
                                    key={component.id}
                                >
                                    <div className="docs-component-card-heading">
                                        <div>
                                            <h3>{component.name}</h3>
                                            <span>{component.title}</span>
                                        </div>
                                        <span className="docs-component-card-index">
                                            {String(
                                                componentCatalog.findIndex(
                                                    item => item.id === component.id
                                                ) + 1
                                            ).padStart(2, '0')}
                                        </span>
                                    </div>

                                    <p>{component.summary}</p>

                                    <div className="docs-component-card-tags">
                                        {component.tags.map(tag => (
                                            <span key={tag}>{tag}</span>
                                        ))}
                                    </div>

                                    <dl className="docs-component-card-meta">
                                        <div>
                                            <dt>Exports</dt>
                                            <dd>{component.exports.join(', ')}</dd>
                                        </div>
                                        <div>
                                            <dt>Source</dt>
                                            <dd>{component.source}</dd>
                                        </div>
                                    </dl>

                                    <Link to={component.path}>
                                        查看说明、示例与 Options
                                    </Link>
                                </article>
                            ))}
                        </div>
                    </section>
                );
            })}

            {!filteredComponents.length && (
                <div className="docs-overview-empty" role="status">
                    <span>NO MATCH</span>
                    <h2>没有找到匹配的组件</h2>
                    <p>尝试缩短关键词，或切换到“全部”分类后重新搜索。</p>
                    <button type="button" onClick={clearFilters}>
                        查看全部组件
                    </button>
                </div>
            )}
        </div>
    );
}
