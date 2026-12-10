import React, { Component } from 'react';

import PropsTable from './PropsTable';
import SampleBox from './SampleBox';
import { componentCatalog, getCategory } from '../data/componentCatalog';

const normalizePath = pathname => {
    const basePath = '/xhm-ui-overview';
    if (!pathname) {
        return '';
    }

    return pathname.indexOf(basePath) === 0 ? pathname.slice(basePath.length) || '/' : pathname;
};

export default class DemoPage extends Component {
    constructor(props) {
        super(props);

        this.PropsInfoList = [];
        this.DemoTitle = '';
        this.SampleList = [];
    }

    renderPageComments() {
        return null;
    }

    renderSamples(sampleList) {
        return (sampleList || this.SampleList || []).map((sample, index) => (
            <SampleBox key={sample.key || sample.title || index} {...sample} />
        ));
    }

    renderApi(propsList) {
        return <PropsTable data={propsList || this.PropsInfoList || []} />;
    }

    getSectionHref(sectionId) {
        if (typeof window === 'undefined') {
            return `#${sectionId}`;
        }

        // index.html declares a site-level <base>. A bare "#section" would therefore
        // resolve against the site root instead of the current component route.
        return `${window.location.pathname}${window.location.search}#${sectionId}`;
    }

    getComponentMeta() {
        if (this.ComponentMeta) {
            return this.ComponentMeta;
        }

        const routePath = normalizePath(
            this.props.location && this.props.location.pathname
                ? this.props.location.pathname
                : typeof window !== 'undefined'
                    ? window.location.pathname
                    : ''
        );
        const routeMeta = componentCatalog.find(component => component.path === routePath);
        if (routeMeta) {
            return routeMeta;
        }

        const title = String(this.DemoTitle || '').toLowerCase();
        return componentCatalog
            .slice()
            .sort((left, right) => right.name.length - left.name.length)
            .find(component => title.indexOf(component.name.toLowerCase()) === 0);
    }

    render() {
        const meta = this.getComponentMeta();
        const category = meta && getCategory(meta.categoryId);
        const title = meta ? `${meta.name} ${meta.title}` : this.DemoTitle;
        const samples = this.SampleList || [];
        const propsList = this.PropsInfoList || [];

        return (
            <article className="page docs-component-page">
                <header className="docs-component-header">
                    <h1 className="page-title">{title}</h1>
                    {meta && <p className="docs-page-lead">{meta.summary}{ meta.status == 'bug' && <span style={{ color: 'red' }}>【存在Bug，暂不开放】</span> }</p>}
                    {meta && (
                        <div className="docs-page-meta" aria-label="组件信息">
                            {category && <span>{category.title}</span>}
                            <span>{meta.source}</span>
                            {meta.exports.map(exportName => (
                                <span className="docs-export-token" key={exportName}>{exportName}</span>
                            ))}
                        </div>
                    )}
                    <nav className="docs-anchor-nav" aria-label="页内导航">
                        <a href={this.getSectionHref('overview')}>概述</a>
                        <a href={this.getSectionHref('examples')}>功能 Demo</a>
                        <a href={this.getSectionHref('api')}>Options / API</a>
                    </nav>
                </header>

                <div className="page-description">
                    <section id="overview" className="docs-content-section">
                        <h2 className="page-content-title">概述</h2>
                        <div className="page-content-body">
                            <div className="content-pg">
                                {this.renderPageComments() || (meta && meta.summary) || '暂无补充说明。'}
                            </div>
                        </div>
                    </section>

                    <section id="examples" className="docs-content-section">
                        <h2 className="page-content-title">功能 Demo</h2>
                        <div className="page-content-body">
                            {samples.length ? (
                                <div className="content-pg">{this.renderSamples(samples)}</div>
                            ) : (
                                <div className="docs-empty-panel">当前组件暂无可运行示例。</div>
                            )}
                        </div>
                    </section>

                    <section id="api" className="docs-content-section">
                        <h2 className="page-content-title">Options / API</h2>
                        <div className="page-content-body">
                            <div className="props-desc-table">
                                {this.renderApi(propsList)}
                            </div>
                        </div>
                    </section>
                </div>
            </article>
        );
    }
}
