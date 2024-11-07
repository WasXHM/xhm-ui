import React, { Component } from 'react';
import { ActiveTabs, Tabs, TranslateWrapper as Tw } from 'xhm-ui';
import DescTabPanel from './DescTabPanel';
import '../assets/prism/prism.css';
const Prism = require('../assets/prism/prism');

export default function (props) {
    const codeHtml = (codeTxt)=>{
        return {
            // Prism.highlight(text, grammar, language)
            // text: 需要格式化的代码
            // grammar: 需要格式化代码的语法
            // language: 需要格式化代码表示的语言
            __html: Prism.default.highlight(codeTxt || '', Prism.default.languages.javascript, 'javascript')
        }
    }
    let codeTxt = props.codeTxt;
    let codePanel = null;
    if (Array.isArray(codeTxt)) {
        codePanel = (
            <Tabs activeTabId={codeTxt[0].title}>
                {codeTxt.map(function (codeData) {
                    return (
                        <Tabs.TabContent
                            key={codeData.title}
                            id={codeData.title}
                            title={codeData.title}
                        >
                            <pre className="language-javascript line-numbers">
                                <code dangerouslySetInnerHTML={codeHtml(codeData.codeTxt)}></code>
                            </pre>
                        </Tabs.TabContent>
                    );
                })}
            </Tabs>
        );
    } else {
        codePanel = (
            <pre className="language-javascript line-numbers">
                <code dangerouslySetInnerHTML={codeHtml(codeTxt)}></code>
            </pre>
        );
    }

    return (
        <div className="sample-box">
            <div className="sample-title"><Tw>{props.title}</Tw></div>
            <div className="component-panel">{props.component}</div>

            <DescTabPanel
                info={<div className="code-panel"><Tw>{props.info}</Tw></div>}
                code={<div className="code-panel">{codePanel}</div>}
            ></DescTabPanel>
        </div>
    );
}
