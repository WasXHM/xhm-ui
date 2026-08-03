import React, { useEffect, useMemo, useState } from 'react';

import '../assets/prism/prism.css';

const PrismImport = require('../assets/prism/prism');
const Prism = PrismImport.default || PrismImport;

const languageFromFile = file => {
    if (file.language) {
        return file.language;
    }

    const title = String(file.title || '').toLowerCase();
    if (title.endsWith('.css') || title.endsWith('.scss')) {
        return 'css';
    }
    if (title.endsWith('.html')) {
        return 'markup';
    }
    return 'javascript';
};

const normalizeCodeFiles = codeTxt => {
    if (Array.isArray(codeTxt)) {
        return codeTxt
            .filter(file => file && (file.codeTxt || file.code))
            .map((file, index) => ({
                title: file.title || `示例 ${index + 1}`,
                code: String(file.codeTxt || file.code || ''),
                language: languageFromFile(file)
            }));
    }

    if (typeof codeTxt === 'string' && codeTxt.trim()) {
        return [{ title: 'JSX', code: codeTxt, language: 'javascript' }];
    }

    return [];
};

const copyText = text => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text);
    }

    return new Promise((resolve, reject) => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();

        try {
            document.execCommand('copy');
            resolve();
        } catch (error) {
            reject(error);
        } finally {
            document.body.removeChild(textarea);
        }
    });
};

export default function SampleBox({ title, component, info, codeTxt }) {
    const codeFiles = useMemo(() => normalizeCodeFiles(codeTxt), [codeTxt]);
    const [activePanel, setActivePanel] = useState(info ? 'info' : codeFiles.length ? 'code' : null);
    const [activeFileIndex, setActiveFileIndex] = useState(0);
    const [copyState, setCopyState] = useState('idle');
    const activeFile = codeFiles[activeFileIndex] || codeFiles[0];

    useEffect(() => {
        if (activeFileIndex >= codeFiles.length) {
            setActiveFileIndex(0);
        }
    }, [activeFileIndex, codeFiles.length]);

    useEffect(() => {
        if (copyState === 'idle') {
            return undefined;
        }

        const timer = window.setTimeout(() => setCopyState('idle'), 1600);
        return () => window.clearTimeout(timer);
    }, [copyState]);

    const highlightedCode = useMemo(() => {
        if (!activeFile) {
            return '';
        }

        const grammar = Prism.languages[activeFile.language] || Prism.languages.javascript;
        return Prism.highlight(activeFile.code, grammar, activeFile.language);
    }, [activeFile]);

    const handleCopy = () => {
        if (!activeFile) {
            return;
        }

        copyText(activeFile.code)
            .then(() => setCopyState('copied'))
            .catch(() => setCopyState('failed'));
    };

    const hasDetails = Boolean(info) || codeFiles.length > 0;

    return (
        <section className="sample-box">
            <h3 className="sample-title">{title || '示例'}</h3>
            <div className="component-panel">
                {component || <span className="docs-demo-muted">暂无预览内容</span>}
            </div>

            {hasDetails && (
                <div className="sample-detail-tabs">
                    <div className="sample-detail-actions">
                        <div className="sample-detail-tab-list" role="tablist" aria-label={`${title || '示例'}详情`}>
                            {info && (
                                <button
                                    className={`sample-detail-tab ${activePanel === 'info' ? 'is-active' : ''}`}
                                    type="button"
                                    role="tab"
                                    aria-selected={activePanel === 'info'}
                                    onClick={() => setActivePanel(activePanel === 'info' ? null : 'info')}
                                >
                                    说明
                                </button>
                            )}
                            {codeFiles.length > 0 && (
                                <button
                                    className={`sample-detail-tab ${activePanel === 'code' ? 'is-active' : ''}`}
                                    type="button"
                                    role="tab"
                                    aria-selected={activePanel === 'code'}
                                    onClick={() => setActivePanel(activePanel === 'code' ? null : 'code')}
                                >
                                    代码
                                </button>
                            )}
                        </div>
                        {activePanel === 'code' && activeFile && (
                            <button className="sample-copy-button" type="button" onClick={handleCopy}>
                                {copyState === 'copied' ? '已复制' : copyState === 'failed' ? '复制失败' : '复制代码'}
                            </button>
                        )}
                    </div>

                    {activePanel === 'info' && info && (
                        <div className="sample-info-panel" role="tabpanel">{info}</div>
                    )}

                    {activePanel === 'code' && activeFile && (
                        <div className="sample-code-panel" role="tabpanel">
                            {codeFiles.length > 1 && (
                                <div className="sample-code-files" role="tablist" aria-label="代码文件">
                                    {codeFiles.map((file, index) => (
                                        <button
                                            className={`sample-code-file ${index === activeFileIndex ? 'is-active' : ''}`}
                                            type="button"
                                            role="tab"
                                            aria-selected={index === activeFileIndex}
                                            key={`${file.title}-${index}`}
                                            onClick={() => setActiveFileIndex(index)}
                                        >
                                            {file.title}
                                        </button>
                                    ))}
                                </div>
                            )}
                            <pre className={`language-${activeFile.language}`}>
                                <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
                            </pre>
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}
