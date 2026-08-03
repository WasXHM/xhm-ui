import React, { useMemo, useState } from 'react';

import { Button, Pagination } from 'xhm-ui';

import DemoPage from './../../components/DemoPage';
import { getComponentMeta } from './../../data/componentCatalog';

const PropsInfoList = [
    {
        propsName: 'total',
        desc: '数据总条数。值为 0 或未提供时只展示总数信息，不显示翻页控件。',
        instancetType: 'Number',
        codeExamples: '0'
    },
    {
        propsName: 'pageSize',
        desc: '每页条目数。组件内置可选值为 5、10、30、50、100。',
        instancetType: 'Number',
        codeExamples: '默认 10'
    },
    {
        propsName: 'pageIndex',
        desc: '当前页码，从 1 开始。受控使用时应在 onChange 中回写新值。',
        instancetType: 'Number',
        codeExamples: '默认 1'
    },
    {
        propsName: 'onChange',
        desc: '页码或每页条数改变后触发，参数为包含 pageIndex 与 pageSize 的对象。每页条数变化时 pageIndex 会重置为 1。',
        instancetType: 'Function',
        codeExamples: '({ pageIndex, pageSize }) => void'
    },
    {
        propsName: 'disabled',
        desc: '源码已声明该属性，但当前实现尚未读取它，不能依赖该属性禁用翻页交互。',
        instancetType: 'Boolean',
        codeExamples: '当前版本未生效'
    }
];

const TOTAL = 57;

function ControlledPaginationDemo() {
    const [pagination, setPagination] = useState({
        pageIndex: 1,
        pageSize: 10
    });

    const rows = useMemo(() => {
        const first = (pagination.pageIndex - 1) * pagination.pageSize + 1;
        const last = Math.min(first + pagination.pageSize - 1, TOTAL);
        return Array.from({ length: Math.max(last - first + 1, 0) }, (_, index) => first + index);
    }, [pagination]);

    const handleChange = nextPagination => {
        setPagination(nextPagination);
    };

    return (
        <div className="docs-demo-stack">
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(72px, 1fr))',
                    gap: '6px'
                }}
            >
                {rows.map(number => (
                    <span
                        key={number}
                        style={{
                            padding: '7px 8px',
                            border: '1px solid #e1e5df',
                            borderRadius: '3px',
                            color: '#515a61',
                            fontSize: '11px'
                        }}
                    >
                        记录 {number}
                    </span>
                ))}
            </div>
            <Pagination
                total={TOTAL}
                pageSize={pagination.pageSize}
                pageIndex={pagination.pageIndex}
                onChange={handleChange}
            />
            <div className="docs-demo-row">
                <Button disabled={pagination.pageIndex === 1} onClick={() => setPagination(current => ({
                    ...current,
                    pageIndex: 1
                }))}>
                    回到第一页
                </Button>
                <span className="docs-demo-output">
                    pageIndex: {pagination.pageIndex} / pageSize: {pagination.pageSize}
                </span>
            </div>
        </div>
    );
}

const SampleList = [
    {
        title: '受控分页',
        component: <ControlledPaginationDemo />,
        info: 'onChange 返回下一组 pageIndex 与 pageSize。示例立即回写状态，因此页码选择、前后翻页及每页条数切换都可操作。',
        codeTxt: `import React, { useState } from 'react';
import { Pagination } from 'xhm-ui';

function Example() {
    const [pagination, setPagination] = useState({
        pageIndex: 1,
        pageSize: 10
    });

    return (
        <Pagination
            total={57}
            pageIndex={pagination.pageIndex}
            pageSize={pagination.pageSize}
            onChange={({ pageIndex, pageSize }) => {
                setPagination({ pageIndex, pageSize });
            }}
        />
    );
}`
    }
];

export default class PaginationDemoPage extends DemoPage {
    constructor(props) {
        super(props);

        this.ComponentMeta = getComponentMeta('pagination');
        this.PropsInfoList = PropsInfoList;
        this.DemoTitle = 'Pagination 分页';
        this.SampleList = SampleList;
    }

    renderPageComments() {
        return (
            <div>
                <p>Pagination 组合总数、每页条数、当前页选择与前后翻页，适用于服务端或本地数据分页。</p>
                <p>推荐使用受控模式：业务层保存 pageIndex 与 pageSize，并在 onChange 后重新请求或切分数据。</p>
            </div>
        );
    }
}
