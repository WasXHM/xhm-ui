import AnyMap from './../../core/anyMap';
import ObserverService from './../../core/observerService';

const SIZE_EPSILON = 0.5;
const DEFAULT_UNIT = 'px';

function isSet(value) {
    return value !== undefined && value !== null && value !== '';
}

function isFiniteNumber(value) {
    return typeof value === 'number' && Number.isFinite(value);
}

function roundSize(value) {
    return Math.round(value * 10000) / 10000;
}

/**
 * Parse a column size without relying on CSS string concatenation.
 *
 * A unitless `percentWidth` is a percentage. Other unitless values are pixels,
 * matching React's numeric style semantics.
 */
export function parseColumnSize(value, defaultUnit = DEFAULT_UNIT) {
    if (isFiniteNumber(value)) {
        return { value: Math.max(0, value), unit: defaultUnit };
    }

    if (typeof value !== 'string') {
        return null;
    }

    const matched = value.trim().match(/^(-?(?:\d+\.?\d*|\.\d+))\s*(px|%)?$/i);
    if (!matched) {
        return null;
    }

    const parsedValue = Number(matched[1]);
    if (!Number.isFinite(parsedValue)) {
        return null;
    }

    return {
        value: Math.max(0, parsedValue),
        unit: matched[2] ? matched[2].toLowerCase() : defaultUnit
    };
}

function firstSetValue(values) {
    for (let i = 0; i < values.length; i++) {
        if (isSet(values[i])) {
            return values[i];
        }
    }
    return undefined;
}

/**
 * Normalise the public/legacy column APIs into one deterministic track model.
 *
 * Priority: column.width -> column.percentWidth -> cellStyle.width -> style.width.
 */
export function normalizeColumnSize(column = {}) {
    const cellStyle = column.cellStyle || {};
    const legacyStyle = column.style || {};
    let width = null;

    if (isSet(column.width)) {
        width = parseColumnSize(column.width, 'px');
    } else if (isSet(column.percentWidth)) {
        width = parseColumnSize(column.percentWidth, '%');
    } else {
        const styleWidth = firstSetValue([cellStyle.width, legacyStyle.width]);
        width = parseColumnSize(styleWidth, 'px');
    }

    const minWidth = parseColumnSize(
        firstSetValue([column.minWidth, cellStyle.minWidth, legacyStyle.minWidth]),
        'px'
    );
    const maxWidth = parseColumnSize(
        firstSetValue([column.maxWidth, cellStyle.maxWidth, legacyStyle.maxWidth]),
        'px'
    );

    return {
        type: width ? (width.unit === '%' ? 'percent' : 'fixed') : 'auto',
        value: width ? width.value : null,
        minWidth,
        maxWidth
    };
}

function resolveConstraint(constraint, containerWidth, fallback) {
    if (!constraint) {
        return fallback;
    }
    if (constraint.unit === '%') {
        return (containerWidth * constraint.value) / 100;
    }
    return constraint.value;
}

function clampWidth(width, minWidth, maxWidth) {
    // CSS resolves a conflicting min/max pair in favour of min-width.
    const safeMax = Math.max(minWidth, maxWidth);
    return Math.max(minWidth, Math.min(width, safeMax));
}

function sum(values) {
    return values.reduce((total, value) => total + value, 0);
}

function growWidths(widths, targetWidth, maxWidths) {
    let restWidth = targetWidth - sum(widths);
    let candidates = widths
        .map((width, index) => ({ index, width }))
        .filter(item => item.width < maxWidths[item.index] - SIZE_EPSILON);

    while (restWidth > SIZE_EPSILON && candidates.length) {
        const totalWeight = candidates.reduce(
            (total, item) => total + (widths[item.index] > 0 ? widths[item.index] : 1),
            0
        );
        let distributed = 0;

        candidates.forEach(item => {
            const index = item.index;
            const weight = widths[index] > 0 ? widths[index] : 1;
            const share = (restWidth * weight) / totalWeight;
            const growBy = Math.min(share, maxWidths[index] - widths[index]);
            widths[index] += growBy;
            distributed += growBy;
        });

        if (distributed <= SIZE_EPSILON) {
            break;
        }

        restWidth -= distributed;
        candidates = candidates.filter(
            item => widths[item.index] < maxWidths[item.index] - SIZE_EPSILON
        );
    }

    return widths;
}

function shrinkWidths(widths, targetWidth, minWidths) {
    const currentWidth = sum(widths);
    const shrinkBy = currentWidth - targetWidth;
    const capacities = widths.map((width, index) => Math.max(0, width - minWidths[index]));
    const totalCapacity = sum(capacities);

    if (shrinkBy <= SIZE_EPSILON || totalCapacity <= 0) {
        return widths;
    }

    const effectiveShrink = Math.min(shrinkBy, totalCapacity);
    return widths.map(
        (width, index) => width - (effectiveShrink * capacities[index]) / totalCapacity
    );
}

export default class ColumnSizeManager extends ObserverService {
    constructor(domId, columns) {
        super();
        this.domId = domId;
        this.columns = columns || [];
        this.columnSizeMap = new AnyMap();
        this.rowList = [];
        this.rowWidth = null;
        this.containerWidth = 0;
        this.windowResizeBound = false;

        this.init();
    }

    init() {
        this.columnSizeMap.clear();
        this.initColumnSize();
        this.setMode();
        this.rowWidth = null;
        this.updateColumnFixPos();
    }

    update(columns) {
        this.columns = columns || [];
        this.init();
    }

    setMode() {
        const types = this.columns.map(column => {
            const size = this.columnSizeMap.get(column);
            return size && size.type;
        });
        const uniqueTypes = types.filter((type, index) => types.indexOf(type) === index);
        this.mode = uniqueTypes.length === 1 ? uniqueTypes[0] : 'mixed';
    }

    getMode() {
        return this.mode;
    }

    initColumnSize() {
        this.columns.forEach(column => {
            const normalized = normalizeColumnSize(column);
            this.columnSizeMap.set(
                column,
                Object.assign({}, normalized, {
                    preferredWidth: null,
                    intrinsicMinWidth: null,
                    width: null,
                    fixPos: {},
                    fixedSide: null
                })
            );
        });
    }

    invalidateMeasurements(resetLayout = true) {
        this.columns.forEach(column => {
            const size = this.columnSizeMap.get(column);
            if (!size) {
                return;
            }
            this.columnSizeMap.set(
                column,
                Object.assign({}, size, {
                    preferredWidth: null,
                    intrinsicMinWidth: null,
                    width: resetLayout ? null : size.width,
                    fixPos: resetLayout ? {} : size.fixPos,
                    fixedSide: resetLayout ? null : size.fixedSide
                })
            );
        });
        if (resetLayout) {
            this.rowWidth = null;
        }
    }

    getSizeMap() {
        return this.columns.map(column => this.columnSizeMap.get(column));
    }

    getSize(column) {
        const columnSize = this.columnSizeMap.get(column);
        if (!columnSize) {
            return 'auto';
        }
        if (isFiniteNumber(columnSize.width)) {
            return roundSize(columnSize.width) + 'px';
        }
        if (columnSize.type === 'percent') {
            return columnSize.value + '%';
        }
        if (columnSize.type === 'fixed') {
            return columnSize.value + 'px';
        }
        return 'auto';
    }

    getColumnStyle(column) {
        const columnSize = this.columnSizeMap.get(column);
        const width = this.getSize(column);
        if (!columnSize) {
            return { width };
        }

        if (isFiniteNumber(columnSize.width)) {
            return {
                width,
                minWidth: width,
                maxWidth: width,
                boxSizing: 'border-box',
                marginLeft: 0,
                marginRight: 0
            };
        }

        const style = {
            width,
            boxSizing: 'border-box',
            marginLeft: 0,
            marginRight: 0
        };
        if (columnSize.minWidth) {
            style.minWidth = columnSize.minWidth.value + columnSize.minWidth.unit;
        }
        if (columnSize.maxWidth) {
            style.maxWidth = columnSize.maxWidth.value + columnSize.maxWidth.unit;
        }
        return style;
    }

    getRowWidth() {
        return isFiniteNumber(this.rowWidth) ? roundSize(this.rowWidth) + 'px' : '100%';
    }

    getViewportWidth() {
        return this.containerWidth > SIZE_EPSILON ? roundSize(this.containerWidth) + 'px' : '100%';
    }

    getRowHeight(idx) {
        const rowList = this.rowList || [];
        const rowClassName = 'xhm-table-row-' + idx;
        const legacyRowClassName = 'CCTableRow_' + idx;
        const findRow = rowList.find(
            row =>
                row.dom.className.indexOf(rowClassName) > -1 ||
                row.dom.className.indexOf(legacyRowClassName) > -1
        );

        return findRow && findRow.rect && findRow.rect.height;
    }

    getRowSizeList() {
        return this.rowList;
    }

    updateRowSizeList(rowDomList) {
        this.rowList = [];
        for (let i = 0; rowDomList && i < rowDomList.length; i++) {
            const rowDom = rowDomList[i];
            const rect = rowDom && rowDom.getBoundingClientRect();
            this.rowList.push({ dom: rowDom, rect });
        }
        return this.rowList;
    }

    getFixedPos(targetColumn) {
        const size = this.columnSizeMap.get(targetColumn);
        return (size && size.fixPos) || {};
    }

    getFixedSide(targetColumn) {
        const size = this.columnSizeMap.get(targetColumn);
        return size && size.fixedSide;
    }

    getContainerWidth(explicitWidth) {
        if (isFiniteNumber(explicitWidth) && explicitWidth >= 0) {
            return explicitWidth;
        }

        if (typeof document === 'undefined') {
            return 0;
        }
        const tableDom = document.getElementById(this.domId);
        if (!tableDom) {
            return 0;
        }
        const bodyDom = tableDom.getElementsByClassName('J_table_body')[0];
        const targetDom = bodyDom || tableDom;
        const rect = targetDom.getBoundingClientRect();
        return targetDom.clientWidth || rect.width || 0;
    }

    measureCellWidth(cell, includeScrollWidth = true) {
        if (!cell) {
            return 0;
        }
        const rect = cell.getBoundingClientRect ? cell.getBoundingClientRect() : null;
        const rectWidth = rect && Number.isFinite(rect.width) ? rect.width : 0;
        const scrollWidth =
            includeScrollWidth && Number.isFinite(cell.scrollWidth) ? cell.scrollWidth : 0;
        return Math.max(0, rectWidth, scrollWidth);
    }

    collectColumnCells(cellDoms, headerCells) {
        const columnCount = this.columns.length;
        const allCells = [];

        Array.from(headerCells || []).forEach((cell, index) => {
            if (index < columnCount) {
                allCells.push({ cell, columnIndex: index });
            }
        });
        Array.from(cellDoms || []).forEach((cell, index) => {
            allCells.push({ cell, columnIndex: index % columnCount });
        });

        return allCells;
    }

    measureIntrinsicWidths(cellDoms, headerCells, remeasure) {
        if (remeasure) {
            this.columns.forEach(column => {
                const size = this.columnSizeMap.get(column);
                if (size && size.type === 'auto') {
                    size.preferredWidth = null;
                    size.intrinsicMinWidth = null;
                }
            });
        }

        const allCells = this.collectColumnCells(cellDoms, headerCells);
        const cellsToMeasure = allCells.filter(item => {
            const size = this.columnSizeMap.get(this.columns[item.columnIndex]);
            return (
                size &&
                size.type === 'auto' &&
                (!isFiniteNumber(size.preferredWidth) || !isFiniteNumber(size.intrinsicMinWidth))
            );
        });
        const preferredWidths = new Array(this.columns.length).fill(0);
        const intrinsicMinWidths = new Array(this.columns.length).fill(0);
        const originalStyles = cellsToMeasure.map(item => ({
            cell: item.cell,
            width: item.cell.style && item.cell.style.width,
            minWidth: item.cell.style && item.cell.style.minWidth,
            maxWidth: item.cell.style && item.cell.style.maxWidth
        }));

        const applyMeasureWidth = width => {
            cellsToMeasure.forEach(item => {
                item.cell.__xhmTableMeasureWidth = width;
                if (item.cell.style) {
                    item.cell.style.width = width;
                    item.cell.style.minWidth = '0px';
                    item.cell.style.maxWidth = 'none';
                }
            });
        };

        applyMeasureWidth('max-content');
        cellsToMeasure.forEach(item => {
            preferredWidths[item.columnIndex] = Math.max(
                preferredWidths[item.columnIndex],
                this.measureCellWidth(item.cell, true)
            );
        });

        applyMeasureWidth('min-content');
        cellsToMeasure.forEach(item => {
            intrinsicMinWidths[item.columnIndex] = Math.max(
                intrinsicMinWidths[item.columnIndex],
                this.measureCellWidth(item.cell, false)
            );
        });

        originalStyles.forEach(original => {
            delete original.cell.__xhmTableMeasureWidth;
            if (original.cell.style) {
                original.cell.style.width = original.width || '';
                original.cell.style.minWidth = original.minWidth || '';
                original.cell.style.maxWidth = original.maxWidth || '';
            }
        });

        this.columns.forEach((column, index) => {
            const size = this.columnSizeMap.get(column);
            if (!size || size.type !== 'auto') {
                return;
            }
            if (!isFiniteNumber(size.preferredWidth)) {
                size.preferredWidth = preferredWidths[index];
            }
            if (!isFiniteNumber(size.intrinsicMinWidth)) {
                size.intrinsicMinWidth = Math.min(size.preferredWidth, intrinsicMinWidths[index]);
            }
        });

        return this.columns.map(column => {
            const size = this.columnSizeMap.get(column);
            return {
                preferredWidth: size && size.preferredWidth,
                intrinsicMinWidth: size && size.intrinsicMinWidth
            };
        });
    }

    resolveWidths(containerWidth, intrinsicWidths) {
        const autoIndexes = [];
        const widths = new Array(this.columns.length).fill(0);

        this.columns.forEach((column, index) => {
            const size = this.columnSizeMap.get(column);
            const configuredMinWidth = resolveConstraint(size.minWidth, containerWidth, 0);
            const maxWidth = resolveConstraint(size.maxWidth, containerWidth, Infinity);
            const intrinsicMinWidth =
                size.type === 'auto' ? intrinsicWidths[index].intrinsicMinWidth || 0 : 0;
            const minWidth = Math.max(configuredMinWidth, intrinsicMinWidth);

            size.resolvedMinWidth = minWidth;
            size.resolvedMaxWidth = Math.max(minWidth, maxWidth);

            if (size.type === 'auto') {
                autoIndexes.push(index);
                const measuredWidth = intrinsicWidths[index].preferredWidth || 0;
                size.preferredWidth = measuredWidth;
                widths[index] = clampWidth(measuredWidth, minWidth, maxWidth);
            } else {
                const baseWidth =
                    size.type === 'percent' ? (containerWidth * size.value) / 100 : size.value;
                widths[index] = clampWidth(baseWidth, minWidth, maxWidth);
            }
        });

        const configuredWidth = widths.reduce(
            (total, width, index) => (autoIndexes.indexOf(index) === -1 ? total + width : total),
            0
        );
        const autoTargetWidth = Math.max(0, containerWidth - configuredWidth);

        if (autoIndexes.length) {
            let autoWidths = autoIndexes.map(index => widths[index]);
            const minWidths = autoIndexes.map(index => {
                const size = this.columnSizeMap.get(this.columns[index]);
                return size.resolvedMinWidth;
            });
            const maxWidths = autoIndexes.map(index => {
                const size = this.columnSizeMap.get(this.columns[index]);
                return size.resolvedMaxWidth;
            });
            const preferredTotal = sum(autoWidths);

            if (preferredTotal < autoTargetWidth - SIZE_EPSILON) {
                autoWidths = growWidths(autoWidths, autoTargetWidth, maxWidths);
            } else if (preferredTotal > autoTargetWidth + SIZE_EPSILON) {
                autoWidths = shrinkWidths(autoWidths, autoTargetWidth, minWidths);
            }

            autoIndexes.forEach((columnIndex, autoIndex) => {
                widths[columnIndex] = autoWidths[autoIndex];
            });
        }

        return widths.map(width => roundSize(width));
    }

    hasLayoutChanged(previousWidths, previousRowWidth, previousContainerWidth, widths, rowWidth) {
        if (
            !isFiniteNumber(previousRowWidth) ||
            Math.abs(previousRowWidth - rowWidth) > SIZE_EPSILON ||
            Math.abs(previousContainerWidth - this.containerWidth) > SIZE_EPSILON
        ) {
            return true;
        }
        return widths.some(
            (width, index) =>
                !isFiniteNumber(previousWidths[index]) ||
                Math.abs(previousWidths[index] - width) > SIZE_EPSILON
        );
    }

    adjustAfterRender(cellDoms, options = {}) {
        const containerWidth = this.getContainerWidth(options.containerWidth);
        if (containerWidth <= SIZE_EPSILON) {
            return false;
        }

        if (!this.columns.length) {
            this.containerWidth = containerWidth;
            this.rowWidth = containerWidth;
            this.updateColumnFixPos();
            return false;
        }

        const previousWidths = this.columns.map(column => {
            const size = this.columnSizeMap.get(column);
            return size && size.width;
        });
        const previousRowWidth = this.rowWidth;
        const previousContainerWidth = this.containerWidth;
        const intrinsicWidths = this.measureIntrinsicWidths(
            cellDoms,
            options.headerCells,
            options.remeasure
        );
        const widths = this.resolveWidths(containerWidth, intrinsicWidths);
        widths.forEach((width, index) => {
            const column = this.columns[index];
            const size = this.columnSizeMap.get(column);
            this.columnSizeMap.set(column, Object.assign({}, size, { width }));
        });

        this.containerWidth = containerWidth;
        this.rowWidth = Math.max(containerWidth, sum(widths));
        this.updateColumnFixPos();

        const changed = this.hasLayoutChanged(
            previousWidths,
            previousRowWidth,
            previousContainerWidth,
            widths,
            this.rowWidth
        );
        if (changed) {
            this.triggerEvent('adjust');
        }
        return changed;
    }

    resolveFixedSides() {
        const sides = new Array(this.columns.length).fill(null);

        this.columns.forEach((column, index) => {
            const fixed = isSet(column.fixed) ? column.fixed : column.fix;
            if (fixed === 'left' || fixed === 'right') {
                sides[index] = fixed;
            }
        });

        for (let i = 0; i < this.columns.length; i++) {
            const column = this.columns[i];
            const fixed = isSet(column.fixed) ? column.fixed : column.fix;
            if (fixed === true) {
                sides[i] = 'left';
            } else if (fixed !== 'left') {
                break;
            }
        }

        for (let i = this.columns.length - 1; i >= 0; i--) {
            const column = this.columns[i];
            const fixed = isSet(column.fixed) ? column.fixed : column.fix;
            if (fixed === true && sides[i] === null) {
                sides[i] = 'right';
            } else if (fixed !== 'right') {
                break;
            }
        }

        return sides;
    }

    updateColumnFixPos() {
        const sides = this.resolveFixedSides();
        let leftPos = 0;
        let rightPos = 0;

        this.columns.forEach((column, index) => {
            const size = this.columnSizeMap.get(column);
            const isLeft = sides[index] === 'left';
            const fixPos = isLeft ? { left: roundSize(leftPos) + 'px' } : {};
            this.columnSizeMap.set(
                column,
                Object.assign({}, size, {
                    fixPos,
                    fixedSide: isLeft ? 'left' : null
                })
            );
            if (isLeft) {
                leftPos += size.width || 0;
            }
        });

        for (let i = this.columns.length - 1; i >= 0; i--) {
            if (sides[i] !== 'right') {
                continue;
            }
            const column = this.columns[i];
            const size = this.columnSizeMap.get(column);
            this.columnSizeMap.set(
                column,
                Object.assign({}, size, {
                    fixPos: { right: roundSize(rightPos) + 'px' },
                    fixedSide: 'right'
                })
            );
            rightPos += size.width || 0;
        }

        return this.columnSizeMap;
    }

    bindWindowResize() {
        if (this.windowResizeBound || typeof window === 'undefined') {
            return;
        }
        this.adjustAfterWindowResize = this.adjustAfterWindowResize.bind(this);
        window.addEventListener('resize', this.adjustAfterWindowResize);
        this.windowResizeBound = true;
    }

    destroy() {
        if (this.windowResizeBound && typeof window !== 'undefined') {
            window.removeEventListener('resize', this.adjustAfterWindowResize);
        }
        this.windowResizeBound = false;
    }

    adjustAfterWindowResize() {
        this.triggerEvent('resize');
    }
}
