import React from 'react';

const renderValue = value => {
    if (value === undefined || value === null || value === '') {
        return <span aria-label="未注明">—</span>;
    }

    if (typeof value === 'boolean') {
        return <code>{String(value)}</code>;
    }

    return value;
};

export default function PropsTable({ data = [] }) {
    if (!data.length) {
        return <div className="props-table-empty">当前组件没有需要配置的公开属性。</div>;
    }

    return (
        <div className="props-table-shell">
            <table className="props-table">
                <thead>
                    <tr>
                        <th scope="col">参数</th>
                        <th scope="col">说明</th>
                        <th scope="col">类型</th>
                        <th scope="col">默认值 / 示例</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={`${item.propsName || item.name || 'option'}-${index}`}>
                            <td>
                                <code className="props-name">{item.propsName || item.name || '—'}</code>
                                {item.required && <span className="props-required">必填</span>}
                            </td>
                            <td>{renderValue(item.desc || item.description)}</td>
                            <td><span className="props-type">{renderValue(item.instancetType || item.type)}</span></td>
                            <td className="props-example">
                                {renderValue(
                                    item.codeExamples !== undefined ? item.codeExamples : item.defaultValue
                                )}
                                {item.todo && <span className="props-todo">待验证</span>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
