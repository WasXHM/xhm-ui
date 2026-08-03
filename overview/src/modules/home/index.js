import React from 'react';
import { Link } from 'react-router-dom';

import {
    componentCatalog,
    componentCategories
} from '../../data/componentCatalog';

const installCommand = 'npm install @was_xhm/xhm-ui';

const usageExample = `import React from 'react';
import { Button } from '@was_xhm/xhm-ui';

export default function SaveAction() {
    return <Button type="primary">保存更改</Button>;
}`;

const publicExports = Array.from(
    new Set(
        componentCatalog.reduce(
            (result, component) => result.concat(component.exports),
            []
        )
    )
);

const getComponentsByCategory = categoryId =>
    componentCatalog.filter(component => component.categoryId === categoryId);

export default function Home() {
    return (
        <div className="docs-page docs-home-page">
            <section className="docs-home-hero" aria-labelledby="home-title">
                <div className="docs-home-hero-copy">
                    <p className="docs-eyebrow">REACT COMPONENT LIBRARY</p>
                    <h1 id="home-title" className="docs-home-title">
                        从可运行示例开始，快速理解每一个组件。
                    </h1>
                    <p className="docs-home-lead">
                        XHM UI 是一套基于 React 的通用界面组件集合。本站将组件说明、交互示例、公开导出与
                        Options 集中在同一处，方便开发时查询，也方便在接入前验证行为。
                    </p>
                    <div className="docs-home-actions">
                        <Link className="docs-primary-link" to="/overview">
                            浏览全部组件
                        </Link>
                        <a className="docs-secondary-link" href="#quick-start">
                            查看接入方式
                        </a>
                    </div>
                </div>

                <aside className="docs-home-install" aria-label="安装命令">
                    <span>INSTALL</span>
                    <code>{installCommand}</code>
                    <p>组件库通过 peerDependencies 使用项目已有的 React 与 React DOM。</p>
                </aside>
            </section>

            <dl className="docs-home-facts" aria-label="组件目录概况">
                <div>
                    <dt>{componentCatalog.length}</dt>
                    <dd>组件条目</dd>
                </div>
                <div>
                    <dt>{componentCategories.length}</dt>
                    <dd>能力分类</dd>
                </div>
                <div>
                    <dt>{publicExports.length}</dt>
                    <dd>目录内公开导出</dd>
                </div>
            </dl>

            <section className="docs-home-section" aria-labelledby="browse-by-use">
                <div className="docs-home-section-heading">
                    <div>
                        <p className="docs-eyebrow">BROWSE BY PURPOSE</p>
                        <h2 id="browse-by-use">按使用场景查找</h2>
                    </div>
                    <Link to="/overview">打开完整索引</Link>
                </div>

                <div className="docs-home-category-grid">
                    {componentCategories.map(category => {
                        const components = getComponentsByCategory(category.id);
                        const componentNames = components
                            .slice(0, 4)
                            .map(component => component.name)
                            .join(' · ');

                        return (
                            <Link
                                className="docs-home-category-card"
                                key={category.id}
                                to={`/overview?category=${category.id}`}
                            >
                                <span className="docs-home-category-count">
                                    {String(components.length).padStart(2, '0')}
                                </span>
                                <h3>{category.title}</h3>
                                <p>{category.description}</p>
                                <small>{componentNames}</small>
                            </Link>
                        );
                    })}
                </div>
            </section>

            <section
                className="docs-home-section docs-home-quick-start"
                id="quick-start"
                aria-labelledby="quick-start-title"
            >
                <div className="docs-home-section-heading">
                    <div>
                        <p className="docs-eyebrow">QUICK START</p>
                        <h2 id="quick-start-title">两步接入</h2>
                    </div>
                    <p>示例使用 ES Module 语法。</p>
                </div>

                <div className="docs-home-code-grid">
                    <article className="docs-home-code-card">
                        <header>
                            <span>01</span>
                            <h3>安装依赖</h3>
                        </header>
                        <pre>
                            <code>{installCommand}</code>
                        </pre>
                    </article>
                    <article className="docs-home-code-card">
                        <header>
                            <span>02</span>
                            <h3>按需引入组件</h3>
                        </header>
                        <pre>
                            <code>{usageExample}</code>
                        </pre>
                    </article>
                </div>
            </section>

            <section className="docs-home-section" aria-labelledby="how-to-read">
                <div className="docs-home-section-heading">
                    <div>
                        <p className="docs-eyebrow">REFERENCE MODEL</p>
                        <h2 id="how-to-read">如何阅读组件文档</h2>
                    </div>
                </div>
                <ol className="docs-home-reference-list">
                    <li>
                        <span>01</span>
                        <div>
                            <h3>先确认用途</h3>
                            <p>总览说明组件解决的问题、公开导出以及对应源码位置。</p>
                        </div>
                    </li>
                    <li>
                        <span>02</span>
                        <div>
                            <h3>再验证交互</h3>
                            <p>功能示例直接运行真实组件，可用于确认状态变化和组合方式。</p>
                        </div>
                    </li>
                    <li>
                        <span>03</span>
                        <div>
                            <h3>最后核对 Options</h3>
                            <p>API 表列出参数含义、类型、默认值与使用限制，便于落地实现。</p>
                        </div>
                    </li>
                </ol>
            </section>
        </div>
    );
}
