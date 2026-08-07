import ColumnSizeManager, { normalizeColumnSize, parseColumnSize } from '../columnSizeManager';

function createCell(widthOption) {
    const width = typeof widthOption === 'object' ? widthOption.preferred : widthOption;
    const minWidth = typeof widthOption === 'object' ? widthOption.min : 0;
    const cell = document.createElement('div');
    Object.defineProperty(cell, 'scrollWidth', {
        configurable: true,
        value: width
    });
    cell.getBoundingClientRect = jest.fn(() => {
        const measuredWidth = cell.__xhmTableMeasureWidth === 'min-content' ? minWidth : width;
        return {
            width: measuredWidth,
            height: 48,
            top: 0,
            right: measuredWidth,
            bottom: 48,
            left: 0
        };
    });
    return cell;
}

function createManager(columns) {
    return new ColumnSizeManager('table-under-test', columns);
}

function adjust(manager, containerWidth, bodyWidths = [], headerWidths = []) {
    manager.adjustAfterRender(bodyWidths.map(createCell), {
        containerWidth,
        headerCells: headerWidths.map(createCell)
    });
}

function getWidths(manager) {
    return manager.getSizeMap().map(size => size.width);
}

describe('ColumnSizeManager', () => {
    const managers = [];

    afterEach(() => {
        managers.splice(0).forEach(manager => manager.destroy());
    });

    function managerFor(columns) {
        const manager = createManager(columns);
        managers.push(manager);
        return manager;
    }

    it('统一解析数值、px、百分比和旧版 cellStyle 配置', () => {
        expect(parseColumnSize(160)).toEqual({ value: 160, unit: 'px' });
        expect(parseColumnSize('160px')).toEqual({ value: 160, unit: 'px' });
        expect(parseColumnSize(' 12.5% ')).toEqual({ value: 12.5, unit: '%' });
        expect(parseColumnSize('invalid')).toBeNull();

        expect(normalizeColumnSize({ width: '25%' })).toMatchObject({
            type: 'percent',
            value: 25
        });
        expect(normalizeColumnSize({ percentWidth: '30%' })).toMatchObject({
            type: 'percent',
            value: 30
        });
        expect(normalizeColumnSize({ cellStyle: { width: 180 } })).toMatchObject({
            type: 'fixed',
            value: 180
        });
        expect(normalizeColumnSize({ width: 'auto' })).toMatchObject({ type: 'auto' });
    });

    it('兼容固定像素、容器百分比和 auto 剩余宽度', () => {
        const columns = [
            { key: 'id', width: 200 },
            { key: 'name', width: '30%' },
            { key: 'description' }
        ];
        const manager = managerFor(columns);

        adjust(manager, 1000, [200, 300, 200]);

        expect(getWidths(manager)).toEqual([200, 300, 500]);
        expect(manager.getRowWidth()).toBe('1000px');
        expect(manager.getSize(columns[1])).toBe('300px');
    });

    it('继续支持 percentWidth 与 cellStyle.width 的旧接口', () => {
        const columns = [
            { key: 'id', cellStyle: { width: '160px' } },
            { key: 'name', percentWidth: '25%' },
            { key: 'description' }
        ];
        const manager = managerFor(columns);

        adjust(manager, 800, [160, 200, 100]);

        expect(getWidths(manager)).toEqual([160, 200, 440]);
    });

    it('多个 auto 列按内容首选宽度比例伸缩', () => {
        const manager = managerFor([{ key: 'short' }, { key: 'long' }]);

        adjust(manager, 600, [100, 200]);
        expect(getWidths(manager)).toEqual([200, 400]);

        manager.invalidateMeasurements();
        adjust(manager, 300, [200, 400]);
        expect(getWidths(manager)).toEqual([100, 200]);
    });

    it('内容不可测量时将剩余空间等分，不产生 NaN', () => {
        const manager = managerFor([{ key: 'first' }, { key: 'second' }]);

        adjust(manager, 600);

        expect(getWidths(manager)).toEqual([300, 300]);
        expect(manager.getRowWidth()).toBe('600px');
    });

    it('表格无正文数据时仍使用表头测量 auto 列', () => {
        const manager = managerFor([{ key: 'short' }, { key: 'long' }]);

        adjust(manager, 800, [], [100, 300]);

        expect(getWidths(manager)).toEqual([200, 600]);
    });

    it('minWidth 不足时允许整行超宽，maxWidth 后的余量继续分配', () => {
        const overflowColumns = [
            { key: 'fixed', width: 300 },
            { key: 'percent', width: '50%' },
            { key: 'auto', minWidth: 120 }
        ];
        const overflowManager = managerFor(overflowColumns);
        adjust(overflowManager, 400, [300, 200, 80]);

        expect(getWidths(overflowManager)).toEqual([300, 200, 120]);
        expect(overflowManager.getRowWidth()).toBe('620px');

        const cappedManager = managerFor([
            { key: 'fixed', width: 200 },
            { key: 'capped', maxWidth: 250 },
            { key: 'flexible' }
        ]);
        adjust(cappedManager, 1000, [200, 100, 100]);

        expect(getWidths(cappedManager)).toEqual([200, 250, 550]);
    });

    it('百分比总和超过 100% 时保留声明宽度并启用横向溢出', () => {
        const manager = managerFor([
            { key: 'first', percentWidth: 60 },
            { key: 'second', percentWidth: '60%' }
        ]);

        adjust(manager, 1000, [600, 600]);

        expect(getWidths(manager)).toEqual([600, 600]);
        expect(manager.getRowWidth()).toBe('1200px');
    });

    it('显式列已占满容器时不把 auto 内容列压缩为 0px', () => {
        const manager = managerFor([
            { key: 'fixed', width: 200 },
            { key: 'percent', percentWidth: 80 },
            { key: 'auto' }
        ]);

        adjust(manager, 500, [200, 400, { preferred: 140, min: 80 }]);

        expect(getWidths(manager)).toEqual([200, 400, 80]);
        expect(manager.getRowWidth()).toBe('680px');
    });

    it('显式列跨过 100% 临界点时 auto 按 intrinsic min 连续收缩', () => {
        const belowColumns = [{ key: 'fixed', width: 999.4 }, { key: 'auto' }];
        const belowManager = managerFor(belowColumns);
        adjust(belowManager, 1000, [999.4, { preferred: 100, min: 40 }]);

        const aboveColumns = [{ key: 'fixed', width: 999.6 }, { key: 'auto' }];
        const aboveManager = managerFor(aboveColumns);
        adjust(aboveManager, 1000, [999.6, { preferred: 100, min: 40 }]);

        expect(getWidths(belowManager)).toEqual([999.4, 40]);
        expect(getWidths(aboveManager)).toEqual([999.6, 40]);
        expect(
            parseFloat(aboveManager.getRowWidth()) - parseFloat(belowManager.getRowWidth())
        ).toBeCloseTo(0.2);
    });

    it('0 宽隐藏容器不提交 0px，显示后再完成百分比换算', () => {
        const columns = [{ key: 'percent', width: '30%' }, { key: 'auto' }];
        const manager = managerFor(columns);

        expect(manager.adjustAfterRender([], { containerWidth: 0 })).toBe(false);
        expect(manager.getSize(columns[0])).toBe('30%');
        expect(manager.getSize(columns[1])).toBe('auto');
        expect(manager.getRowWidth()).toBe('100%');

        adjust(manager, 600, [180, { preferred: 100, min: 40 }]);
        expect(getWidths(manager)).toEqual([180, 420]);
    });

    it('容器 resize 后只改变百分比和 auto，绝对宽度保持不变', () => {
        const manager = managerFor([
            { key: 'fixed', width: 200 },
            { key: 'percent', percentWidth: 30 },
            { key: 'auto' }
        ]);

        adjust(manager, 1000, [200, 300, 200]);
        expect(getWidths(manager)).toEqual([200, 300, 500]);

        adjust(manager, 600, [200, 180, 500]);
        expect(getWidths(manager)).toEqual([200, 180, 220]);
    });

    it('固定列偏移使用最终像素宽度并区分左右方向', () => {
        const columns = [
            { key: 'first', width: 120, fixed: 'left' },
            { key: 'second', width: 180, fixed: true },
            { key: 'content', width: 240 },
            { key: 'action', width: 160, fixed: 'right' }
        ];
        const manager = managerFor(columns);

        adjust(manager, 500, [120, 180, 240, 160]);

        expect(manager.getFixedPos(columns[0])).toEqual({ left: '0px' });
        expect(manager.getFixedPos(columns[1])).toEqual({ left: '120px' });
        expect(manager.getFixedPos(columns[3])).toEqual({ right: '0px' });
        expect(manager.getRowWidth()).toBe('700px');
    });
});
