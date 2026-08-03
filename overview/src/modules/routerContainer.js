import React, { Component, Suspense, useEffect } from 'react';
import { renderRoutes } from 'react-router-config';
import { Link, useLocation } from 'react-router-dom';

import routes from './routes';

class RouteErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { error: null };
    }

    static getDerivedStateFromError(error) {
        return { error };
    }

    render() {
        if (this.state.error) {
            return (
                <div className="docs-route-error" role="alert">
                    <span>DEMO RUNTIME ERROR</span>
                    <h1>这个示例没有正常运行</h1>
                    <p>页面已被隔离，其他组件文档仍可继续访问。</p>
                    <code>{this.state.error.message || '未知运行时错误'}</code>
                    <Link className="docs-primary-link" to="/overview">返回组件总览</Link>
                </div>
            );
        }

        return this.props.children;
    }
}

export default function RouterContainer() {
    const location = useLocation();

    useEffect(() => {
        const main = document.querySelector('.docs-main');
        if (main) {
            main.scrollTop = 0;
            main.focus({ preventScroll: true });
        }
    }, [location.pathname]);

    return (
        <div className="docs-route-frame">
            <RouteErrorBoundary key={location.pathname}>
                <Suspense
                    fallback={(
                        <div className="docs-route-loading" role="status">
                            <span aria-hidden="true" />
                            正在载入组件文档…
                        </div>
                    )}
                >
                    {renderRoutes(routes)}
                </Suspense>
            </RouteErrorBoundary>
        </div>
    );
}
