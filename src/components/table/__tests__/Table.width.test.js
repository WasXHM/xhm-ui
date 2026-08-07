import React from 'react';

import { act, render, waitFor } from '../../../../tests/test-utils';
import { Table } from '../../../index';

function createRect(width, height = 48) {
    return {
        width,
        height,
        top: 0,
        right: width,
        bottom: height,
        left: 0,
        x: 0,
        y: 0,
        toJSON: () => ({})
    };
}

describe('Table mixed column widths', () => {
    let containerWidth;
    let resizeObserverCallback;
    let observe;
    let disconnect;

    beforeEach(() => {
        containerWidth = 800;
        observe = jest.fn();
        disconnect = jest.fn();
        jest.spyOn(global, 'ResizeObserver').mockImplementation(callback => {
            resizeObserverCallback = callback;
            return { observe, disconnect };
        });
        jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function () {
            if (this.classList.contains('xhm-table-body') || this.classList.contains('xhm-table')) {
                return createRect(containerWidth, 320);
            }
            if (this.classList.contains('xhm-table-cell')) {
                if (this.__xhmTableMeasureWidth === 'min-content') {
                    return createRect(40);
                }
                if (
                    this.__xhmTableMeasureWidth === 'max-content' &&
                    this.textContent.includes('明显更长')
                ) {
                    return createRect(300);
                }
                return createRect(100);
            }
            return createRect(800);
        });
    });

    it('表头和正文共享固定、百分比和 auto 的像素宽度', async () => {
        const columns = [
            { title: '编号', dataIndex: 'id', width: 160 },
            { title: '姓名', dataIndex: 'name', width: '25%' },
            { title: '描述', dataIndex: 'description' }
        ];
        const { container } = render(
            <Table
                columns={columns}
                dataSource={[{ id: 1, name: '小红帽', description: '自适应列' }]}
            />
        );

        await waitFor(() => {
            const headerCells = container.querySelectorAll('.xhm-table-header');
            const bodyCells = container.querySelectorAll('.J_table_data_cell');
            expect(Array.from(headerCells).map(cell => cell.style.width)).toEqual([
                '160px',
                '200px',
                '440px'
            ]);
            expect(Array.from(bodyCells).map(cell => cell.style.width)).toEqual([
                '160px',
                '200px',
                '440px'
            ]);
        });

        expect(container.querySelector('.J_table_data_cell')).toHaveTextContent('1');
        expect(container.querySelector('.xhm-table-header-container')).toHaveStyle({
            width: '800px'
        });
    });

    it('只更新 columns 时会重建列轨道', async () => {
        const dataSource = [{ id: 1, name: '小红帽', description: '说明' }];
        const firstColumns = [
            { title: '编号', dataIndex: 'id', width: 160 },
            { title: '姓名', dataIndex: 'name', width: '25%' },
            { title: '描述', dataIndex: 'description' }
        ];
        const { container, rerender } = render(
            <Table columns={firstColumns} dataSource={dataSource} />
        );

        const nextColumns = [
            { title: '编号', dataIndex: 'id', width: 200 },
            { title: '姓名', dataIndex: 'name', percentWidth: 50 },
            { title: '描述', dataIndex: 'description' }
        ];
        rerender(<Table columns={nextColumns} dataSource={dataSource} />);

        await waitFor(() => {
            const headerCells = container.querySelectorAll('.xhm-table-header');
            expect(Array.from(headerCells).map(cell => cell.style.width)).toEqual([
                '200px',
                '400px',
                '200px'
            ]);
        });
    });

    it('容器 ResizeObserver 触发重算，并在卸载时清理', async () => {
        const columns = [
            { title: '编号', dataIndex: 'id', width: 160 },
            { title: '姓名', dataIndex: 'name', width: '25%' },
            { title: '描述', dataIndex: 'description' }
        ];
        const { container, unmount } = render(
            <Table
                columns={columns}
                dataSource={[{ id: 1, name: '小红帽', description: '自适应列' }]}
            />
        );

        expect(observe).toHaveBeenCalledWith(container.querySelector('.xhm-table-body'));
        containerWidth = 600;
        act(() => {
            resizeObserverCallback([{ contentRect: { width: containerWidth } }]);
        });

        await waitFor(() => {
            const headerCells = container.querySelectorAll('.xhm-table-header');
            expect(Array.from(headerCells).map(cell => cell.style.width)).toEqual([
                '160px',
                '150px',
                '290px'
            ]);
        });

        unmount();
        expect(disconnect).toHaveBeenCalledTimes(1);
    });

    it('隐藏容器首次不提交 0px，显示后通过 ResizeObserver 完成布局', async () => {
        containerWidth = 0;
        const columns = [
            { title: '姓名', dataIndex: 'name', width: '25%' },
            { title: '描述', dataIndex: 'description' }
        ];
        const { container } = render(
            <Table columns={columns} dataSource={[{ name: '小红帽', description: '自适应列' }]} />
        );

        expect(container.querySelectorAll('.xhm-table-header')[0].style.width).toBe('25%');
        containerWidth = 600;
        act(() => {
            resizeObserverCallback([{ contentRect: { width: containerWidth } }]);
        });

        await waitFor(() => {
            expect(
                Array.from(container.querySelectorAll('.xhm-table-header')).map(
                    cell => cell.style.width
                )
            ).toEqual(['150px', '450px']);
        });
    });

    it('dataSource 内容变化后重新测量 auto 列比例', async () => {
        const columns = [
            { title: '第一列', dataIndex: 'first' },
            { title: '第二列', dataIndex: 'second' }
        ];
        const { container, rerender } = render(
            <Table columns={columns} dataSource={[{ first: '短内容', second: '短内容' }]} />
        );

        await waitFor(() => {
            expect(
                Array.from(container.querySelectorAll('.xhm-table-header')).map(
                    cell => cell.style.width
                )
            ).toEqual(['400px', '400px']);
        });

        rerender(
            <Table columns={columns} dataSource={[{ first: '短内容', second: '明显更长的内容' }]} />
        );

        await waitFor(() => {
            expect(
                Array.from(container.querySelectorAll('.xhm-table-header')).map(
                    cell => cell.style.width
                )
            ).toEqual(['200px', '600px']);
        });
    });

    it('把百分比 minWidth 解析为最终 px，避免浏览器按超宽 row 二次计算', async () => {
        const columns = [
            { title: '固定超宽', dataIndex: 'id', width: '120%' },
            {
                title: '自适应',
                dataIndex: 'description',
                cellStyle: { minWidth: '20%', textAlign: 'left' }
            }
        ];
        const { container } = render(
            <Table columns={columns} dataSource={[{ id: 1, description: '内容' }]} />
        );

        await waitFor(() => {
            const cells = container.querySelectorAll('.xhm-table-header');
            expect(cells[0]).toHaveStyle({
                width: '960px',
                minWidth: '960px',
                maxWidth: '960px'
            });
            expect(cells[1]).toHaveStyle({
                width: '160px',
                minWidth: '160px',
                maxWidth: '160px'
            });
            expect(cells[1].style.minWidth).not.toBe('20%');
        });
    });

    it('空数据也用 body content 保留超宽滚动轨道', async () => {
        const columns = [
            { title: '第一列', dataIndex: 'first', width: 600 },
            { title: '第二列', dataIndex: 'second', width: 600 }
        ];
        const { container } = render(<Table columns={columns} dataSource={[]} />);

        await waitFor(() => {
            expect(container.querySelector('.xhm-table-body-content')).toHaveStyle({
                width: '1200px'
            });
        });

        containerWidth = 700;
        act(() => {
            resizeObserverCallback([{ contentRect: { width: containerWidth } }]);
        });
        await waitFor(() => {
            expect(container.querySelector('.xhm-table-header-container')).toHaveStyle({
                width: '700px'
            });
        });
    });
});
