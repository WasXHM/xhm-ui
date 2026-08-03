import React, { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';

import Header from './common/header';
import RouterContainer from './routerContainer';
import RouterSwitcher from './routerSwitcher';

export default function App() {
    const [navigationVisible, setNavigationVisible] = useState(false);

    useEffect(() => {
        if (!navigationVisible) {
            return undefined;
        }

        const closeOnEscape = event => {
            if (event.key === 'Escape') {
                setNavigationVisible(false);
            }
        };

        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, [navigationVisible]);

    return (
        <BrowserRouter basename="/xhm-ui-overview/">
            <div className="docs-app">
                <Header
                    navigationVisible={navigationVisible}
                    onMenuToggle={() => setNavigationVisible(visible => !visible)}
                />
                <div className="docs-shell">
                    <aside
                        className={`docs-sidebar ${navigationVisible ? 'is-visible' : ''}`}
                        aria-label="组件文档导航"
                    >
                        <RouterSwitcher onNavigate={() => setNavigationVisible(false)} />
                    </aside>
                    <button
                        className={`docs-sidebar-backdrop ${navigationVisible ? 'is-visible' : ''}`}
                        type="button"
                        aria-label="关闭导航"
                        onClick={() => setNavigationVisible(false)}
                    />
                    <main className="docs-main" id="main-content" tabIndex="-1">
                        <RouterContainer />
                    </main>
                </div>
            </div>
        </BrowserRouter>
    );
}
