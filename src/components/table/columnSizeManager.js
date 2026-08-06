import AnyMap from './../../core/anyMap';
import ObserverService from './../../core/observerService';
import Utils from './../../utils';
const ArrToMatrix = Utils.ArrToMatrix;

// 约定容器尺寸的情况下， 使用容器尺寸为基准， 计算内部每个Cell的宽度
// 要点：
// 百分比模式和绝对宽度模式， 如何兼容， 是否要兼容
// 如果某一列没有设置宽度， 在非百分比模式下（尚未清晰此模式），需要动态获取每一行中此列最宽的dom 的宽度， 作为基准， 从而对其该列。
// rowStyle Width 的使用， 通常需要配合各自列百分比模式， 因为设置了全一行宽度的情况下， 再设置具体某一列的宽度没有太大的意义。
// 具体列设置固定宽度的情况下， 按道理， 全行宽度需要叠加列宽计算出来，  rowStyle 是否需要提供 有待斟酌 ～

// 模式定义： percent模式， fix模式

export default class ColumnSizeManager extends ObserverService { // 需要考虑是否有必要封装成为一个 Manager
    constructor (domId, columns) {
        super();
        this.domId = domId;
        this.columns = columns || [];

        this.columnSizeMap = new AnyMap();

        this.mode = 'percent'; // 尺寸模式： percent模式， fix模式
        this.needAdjustAfterRender = false; // 是否需要渲染后再次调整

        this.cellsCollectionInfo = null;

        this.init();

        this.bindWindowResize();
    }

    init () {
        this.columnSizeMap.clear();

        this.setMode();

        this.initColumnSize();
    }

    update (columns) {
        this.columns = columns || [];
        this.init();
    }

    setMode () {
        // percent: colums 中没有针对宽度做绝对值设置的， 如 width 或 minWidth ( minWidth 可能要额外考虑 )
        let columns = this.columns || [];
        let percentMode = true;

        columns.forEach(function (column) { percentMode = percentMode && !(column.style && (
            (column.style.width && !column.style.width.endsWith('%')) // width 判断
            || (column.style.minWidth && !column.style.minWidth.endsWith('%')) //minWidth 判断
        )); });

        this.mode = percentMode ? 'percent' : 'fix';

        // 假定， 任何形式都按照 percent 模式进行 宽度预制。
        // 不可行： 不可因为仅仅设置了某一列的宽度， 让整行宽度不可控
        // this.mode = 'percent';
    }

    getSizeMap () {
        return this.columns.map(column => this.columnSizeMap.get(column));

        // return this.columnSizeMap;
    }

    getSize (column) {
        let columnSize = this.columnSizeMap.get(column);

        if (columnSize) {
            if (columnSize.width) {
                return columnSize.width + 'px';
            }
            if (columnSize.absloutePercentWidth) {
                return columnSize.absloutePercentWidth + '%';
            }
            if (columnSize.percentWidth) {
                return columnSize.percentWidth + '%';
            }
        }

        return 'unset';
    }

    getRowWidth () {
        if (this.mode === 'percent') {
            let rowWidth = 0;
            for (let i = 0; i < this.columns.length; i++) {
                let column = this.columns[i];
                let columnSize = this.columnSizeMap.get(column);

                rowWidth += parseFloat(columnSize.percentWidth) || 0;
            }

            return rowWidth + '%';
        }
    }

    getRowHeight (idx) {
        let rowList = this.rowList || [];

        let findRow = rowList.find(function (row) {
            return row.dom.className.indexOf('CCTableRow_' + idx) > -1;
        });

        return findRow && findRow.rect && findRow.rect.height;
    }

    getRowSizeList () {
        return this.rowList;
    }

    updateRowSizeList (rowDomList) {
        this.rowList = [];
        for (let i = 0; i < rowDomList.length; i++) {
            let rowDom = rowDomList[i];
            let rect = rowDom && rowDom.getBoundingClientRect();
            this.rowList.push({
                dom: rowDom, rect: rect
            });
        }

        return this.rowList;
    }

    getFixedPos (targetColumn) {
        let size = this.columnSizeMap.get(targetColumn);
        let fixPos = size && size.fixPos;

        return fixPos || {};
    }

    getMode () {
        return this.mode;
    }

    initColumnSize () {
        let columns = this.columns;
        if (this.mode === 'percent') {
            let setedWidth = 0,
                notSetCount = 0;
            for (let i = 0; i < columns.length; i++) {
                let column = columns[i];

                let percentWidth = column.percentWidth; // || columns[i].cellStyle.width;
                if (percentWidth) {
                    setedWidth = setedWidth + parseInt(column.percentWidth);
                    this.columnSizeMap.set(column, { percentWidth: percentWidth });
                } else {
                    notSetCount = notSetCount + 1;
                    this.columnSizeMap.set(column, { needUpdate: true });
                }
            }

            if (setedWidth > 100) {
                // 考虑不进行超出 100 调整

                // for (let j = 0; j < columns.length; j++) {
                //     // columns[j].percentWidth &&
                //     //     (columns[j].percentWidth = (columns[j].percentWidth / setedWidth) * 100);
                //     let percentWidth = columns[j].percentWidth; // || columns[j].cellStyle.width;
                //     percentWidth && this.columnSizeMap.set(columns[j], { percentWidth: (percentWidth / setedWidth) * 100 });
                // }
            }

            this.needAdjustAfterRender = notSetCount > 0;

            this.setedWidth = setedWidth;
            if (notSetCount > 0) {
                // 计算出除去明确设置宽度的数据列之外 剩下的宽度
                this.restWidth = Math.max(0, 100 - setedWidth);
            }
        }
    }

    adjustAfterRender (cellDoms) {
        if (!cellDoms || cellDoms.length === 0) { return; }

        let columns = this.columns;

        let cellsMatrix = ArrToMatrix(cellDoms || [], columns.length);
        this.cellsMatrix = cellsMatrix;
        let columnsList = [];
        let rowList = [];
        this.rowList = rowList;
        for (let i = 0; i < cellsMatrix.length; i++) {
            let cells = cellsMatrix[i];
            let rowEle = cells[0].parentNode;
            rowList.push({
                dom: rowEle
            });

            for (let j = 0; j < cells.length; j++) {
                let dom = cells[j];
                let rect = dom.getBoundingClientRect();
                let rectWidth = rect.width;

                columnsList[j] = columnsList[j] || { cells: [], maxWidth: 0 };
                columnsList[j].cells[i] = {
                    dom: cells[j],
                    rect: rect,
                    // rowDom: rowEle,
                    // rowRect: rowRect
                };
                columnsList[j].maxWidth = Math.max(columnsList[j].maxWidth, rectWidth);
            }
        }

        if (this.mode === 'percent') {
            let totalUnsetWidth = 0;
            // debugger

            // totalUnsetWidth:  未设置明确宽度的数据列 初次渲染最大宽度 总和
            for (let i = 0; i < columns.length; i++) {
                let column = columns[i];
                let columnSize = this.columnSizeMap.get(column);

                if (!columnSize || columnSize.needUpdate) {
                    let cellsInColumn = columnsList[i];
                    let cellMaxWidth = cellsInColumn.maxWidth;
                    totalUnsetWidth += cellMaxWidth;
                }
            }

            // 计算 百分比宽度
            for (let i = 0; i < columns.length; i++) {
                let column = columns[i];
                let columnSize = this.columnSizeMap.get(column);

                if (!columnSize || columnSize.needUpdate) {
                    if (this.restWidth > 0) {
                        let cellsInColumn = columnsList[i];
                        let cellMaxWidth = cellsInColumn.maxWidth;
                        // 按照当前数据列初次渲染最大宽度 和 总和宽度(totalUnsetWidth) 的比例 计算出 剩下宽度内 当前列可以分配的 百分比宽度
                        let percentWidth = (cellMaxWidth / totalUnsetWidth) * this.restWidth;
                        this.columnSizeMap.set(column, { percentWidth: percentWidth, absloutePercentWidth: percentWidth });
                    } else {
                        // 如果 已经没有 剩下宽度的空间， 做一个 标记， 用作后续设置默认宽度。
                        this.columnSizeMap.set(column, { needSetDefault: true });
                    }
                }
            }

            // 找到一个已计算出百分比宽度的列 的 百分比值以及 实际初次渲染宽度值， 作为 超宽列默认宽度计算的 后续计算参考。
            let existWidthPercentFlag = {};
            for (let i = 0; i < columns.length; i++) {
                let columnSize = this.columnSizeMap.get(columns[i]);
                if (columnSize && columnSize.percentWidth) {
                    let cellsInColumn = columnsList[i];
                    existWidthPercentFlag.maxWidth = cellsInColumn.maxWidth;
                    existWidthPercentFlag.percentWidth = columnSize.percentWidth;
                    break;
                }
            }

            // 超宽后 未设置宽度的列 无法使用剩余总宽宽度分配， 直接默认认为用户需要使用横向滚动排布。 按照 当前列首次渲染 实际宽度 和 已设置的某个数据列的 实际宽度 的比例， 计算当前列 百分比宽度。
            for (let i = 0; i < columns.length; i++) {
                let columnSize = this.columnSizeMap.get(columns[i]);

                if (columnSize && columnSize.needSetDefault) {
                    let cellsInColumn = columnsList[i];
                    let percentWidth = (cellsInColumn.maxWidth / existWidthPercentFlag.maxWidth) * existWidthPercentFlag.percentWidth;
                    this.columnSizeMap.set(columns[i], { percentWidth: percentWidth, absloutePercentWidth: percentWidth });
                }
            }

            // 计算所有数据列设置好的百分比宽度， 作为行宽度的百分比值 ( rowWidth )。 
            let rowWidth = 0;
            for (let i = 0; i < columns.length; i++) {
                let column = columns[i];
                let columnSize = this.columnSizeMap.get(column);
                rowWidth += parseFloat(columnSize.percentWidth) || 0;
            }
            if (rowWidth > 100) {
                // 宽度百分比超过 100 意味着 超宽模式， 超宽模式下， 每一列需要按照 row 宽度， 重新计算 实际在 行dom 中， 实际的绝对宽度值： 
                // 举例比如 rowWidth: 200%, 其中某列计算宽度 为 50%， 50%的值实际是在行宽 100%的容器下所占比例， 而在 rowWidth 计算出 200% 后， 当前列实际宽度为 50/200 % = 25% 的绝对宽度
                for (let i = 0; i < columns.length; i++) {
                    let columnSize = this.columnSizeMap.get(columns[i]);
                    let percentWidth = columnSize.percentWidth;
                    let absloutePercentWidth = (percentWidth / rowWidth) * 100;
                    this.columnSizeMap.set(columns[i], { percentWidth: percentWidth, absloutePercentWidth: absloutePercentWidth });
                }
            }

        } else {

        }

        this.triggerEvent('adjust');

        this.needAdjustAfterRender = false;
        this.setedWidth = 0;
        this.restWidth = 0;

        this.updateColumnFixPos();
    }

    updateColumnFixPos () {
        let columns = this.columns;

        for (let i = 0; i < columns.length; i++) {
            let targetColumn = columns[i];

            if (this.mode === 'percent') {
                let fixPos = {};

                let isLeft = true, leftPos = 0;
                for (let i = 0; i < this.columns.length; i++) {
                    let column = this.columns[i];
                    isLeft = isLeft && (column.fixed || column.fix);
                    if (isLeft) {
                        if (column !== targetColumn) {
                            let size = this.columnSizeMap.get(column);
                            leftPos += parseInt(size.percentWidth);
                        } else {
                            fixPos = { left: leftPos + '%' };
                            break;
                        }
                    } else {
                        break;
                    }
                }

                if (!isLeft) {
                    let isRight = true, rightPos = 0;
                    for (let i = this.columns.length - 1; i > -1; i--) {
                        let column = this.columns[i];
                        isRight = isRight && (column.fixed || column.fix);
                        if (isRight) {
                            if (column !== targetColumn) {
                                let size = this.columnSizeMap.get(column);
                                rightPos += parseInt(size.percentWidth);
                            } else {
                                fixPos = { right: rightPos + '%' };
                                break;
                            }
                        } else {
                            break;
                        }
                    }
                }

                let size = this.columnSizeMap.get(targetColumn);

                this.columnSizeMap.set(targetColumn, Object.assign({}, size, { fixPos }));
                // return {};
            }
        }

        return this.columnSizeMap;
    }

    bindWindowResize () {
        // if (this.mode === 'fix') {
        //
        // }
        this.adjustAfterWindowResize = this.adjustAfterWindowResize.bind(this);
        window.addEventListener('resize', this.adjustAfterWindowResize);
    }

    destroy () {
        window.removeEventListener('resize', this.adjustAfterWindowResize);
    }

    adjustAfterWindowResize () {
        if (this.mode === 'fix') {
            // this.adjustAfterRender();

            // 处理 window resize 后重新计算宽度的逻辑
        }
    }
}
