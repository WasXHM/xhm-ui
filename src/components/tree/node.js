import React from 'react';

import ObserverComponent from './../../core/observerComponent';

// import { Dropdown } from 'antd';
import Dropdown from './../dropdown/index_v2';

import Tooltip from './../tooltip';

import { classes, getAbsolutePos, notNU, checkEllipsis, arrayContentEqual } from './../../utils';

import ContextMenu from './contextmenu';

export const ContextMenuOperatorEnum = {
    CREATE: 'CREATE',
    EDIT: 'EDIT',
    DELETE: 'DELETE'
};

class Node extends ObserverComponent {
    constructor(props) {
        super(props);
        this.props = props || {};
        this.id = notNU(this.props.id) ? this.props.id : null;
        this.service = props.service;

        this.init();
        this.bindEvents();

        this.expandAble = true;

        // console.log('--- RE CREATED ---');
    }

    init() {
        this.state = {};
        this.updateData();
    }

    dataDiff(prevData, nextData) {
        // if (this.id === 'methods_manage' || true) {
        //     if (prevData && nextData) {
        //         console.log('  --- CHECK DIFF ---  ', this.id)
        //         // console.log(prevData.ccTreeChildren)
        //         // console.log(nextData.ccTreeChildren)
        //         console.log(!arrayContentEqual(prevData.ccTreeChildren, nextData.ccTreeChildren))
        //         // console.log(prevData.ccTreeChildren !== nextData.ccTreeChildren);
        //     }
        // }

        return (
            !prevData || !nextData ||
            prevData.name !== nextData.name ||
            prevData.selected !== nextData.selected ||
            prevData.expanded !== nextData.expanded ||
            prevData.visible !== nextData.visible ||
            prevData.disabled !== nextData.disabled ||
            prevData.otherInfo !== nextData.otherInfo ||
            !arrayContentEqual(prevData.ccTreeChildren, nextData.ccTreeChildren) ||
            false
        );
    }

    updateData() {
        let originData = this.state.data;
        let newData = this.service.getData(this.id);
        let isDiff = this.dataDiff(originData, this.service.getData(this.id));
        this.state.data = Object.assign({}, newData);
        // isDiff && (this.state.data = Object.assign({}, newData));
        return isDiff;
    }

    updateState(forceUpdate) {
        let diff = this.updateData() || forceUpdate;

        return new Promise(resolve => {
            diff &&
                this.setState(this.state, () => {
                    // console.log('UPDATED-STATUS');
                    resolve();
                });
            !diff && resolve();
        });

        // !diff && this.stateUpdated();
        // return diff;
    }

    stateUpdated() {}

    // toggleChanged () {
    //     this.updateState();
    // }

    // bindEvent () {
    //     this.selectedChanged = node => this.updateState();
    //     this.service.bindEvent('selectedChanged', this.selectedChanged);
    //     this.toggleChanged = node => this.updateState();
    //     this.service.bindEvent('toggleChanged', this.toggleChanged);
    //     this.visibleChanged = node => this.updateState();
    //     this.service.bindEvent('visibleChanged', this.visibleChanged);
    // }
    //
    // unbindEvent () {
    //     this.service.unbindEvent('selectedChanged', this.selectedChanged);
    //     this.service.unbindEvent('toggleChanged', this.toggleChanged);
    //     this.service.unbindEvent('visibleChanged', this.visibleChanged);
    // }

    bindEvents() {
        this.selectedChanged = () => this.updateState();
        this.bindEvent('selectedChanged', this.selectedChanged);
        this.toggleChanged = () => this.updateState();
        this.bindEvent('toggleChanged', this.toggleChanged);
        this.visibleChanged = () => this.updateState(true);
        this.bindEvent('visibleChanged', this.visibleChanged);

        this.bindEvent('nodeUpdated', () => this.updateState());

        this.bindEvent('nodeAdded', targetNode => {
            if (targetNode.parentId === this.id) {
                console.log('--- TRIGGER ADDED ---');
                this.updateState(true);
            }
        });

        this.bindEvent('nodeDeleted', targetNode => {
            if (targetNode.parentId === this.id) {
                console.log('--- TRIGGER DELETED ---');
                this.updateState(true);
            }
        });
    }

    clickNode () {
        if (this.state.data && this.state.data.disabled) { return; }

        if (this.state.data && (this.state.data.selectAble === false)) { return; }
        this.service.selectNode(this.id);
    }

    toggleChildren(e) {
        let expanded = !!this.state.data.expanded;
        let actions = this.props.actions || {};

        let actionResult = null;
        if (!expanded) {
            if (actions['expand'] && typeof actions['expand'] === 'function') {
                actionResult = actions['expand'](this.state.data);
            }
        } else {
            if (actions['collapse'] && typeof actions['collapse'] === 'function') {
                actionResult = actions['collapse'](this.state.data);
            }
        }

        Promise.resolve(actionResult).then((result) => {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (result !== false) {
                        return resolve(this.service.toggleChildren(this.id));
                    }
                }, 0);
            });
        });

        e && e.stopPropagation();
    }

    renderItemPrefix() {
        return null;
    }

    renderItemIcon() {
        let icon = (this.state.data && this.state.data.icon) || this.props.icon;

        if (icon) {
            if (typeof icon === 'string') {
                return <span className={`iconfont tree-icon-a-folder ${icon}`}></span>;
            }
            if (typeof icon === 'function') {
                return icon(this.state.data);
            }
            if (typeof icon === 'object') {
                return <>{icon}</>
            }
        }

        return null;
    }

    renderInnerTextContent () {
        let data = this.state.data || {};
        let dataContent = data.name || '';
        let predicate = this.service.getPredicate();

        let matchTxtSplitArr = [dataContent];
        if (predicate) {
            matchTxtSplitArr = dataContent.split(predicate).join(`-*-${predicate}-*-`).split(`-*-`);
        }

        return matchTxtSplitArr.length > 1 ? (
            <span ref="J_textContent" className="tree-node-name-content">
                {matchTxtSplitArr.map((splitTxt, idx) => (
                    <span key={idx} className={classes({ matched: splitTxt == predicate })}>
                        {splitTxt}
                    </span>
                ))}
            </span>
        ) : <span className={classes({ matched: dataContent == predicate, "tree-node-name-content": true })}>
            {dataContent}
        </span>;
    }

    renderInnerContent() {
        let data = this.state.data;

        let render = data.render;

        let innerContent = null;

        if (render && typeof render === 'function') {
            innerContent = render(data);
        } else if (render && (typeof render === 'object' || typeof render === 'string'))  {
            innerContent = render;
        } else {
            innerContent = this.renderInnerTextContent();
        }

        let innerStyle = data.innerStyle || {};
        let innerClassName = data.innerClassName || '';

        return (
            <span className={classes({ selected: data.selected, 'tree-node-name': true, [innerClassName]: !!innerClassName })} style={innerStyle}>
                {innerContent}
                <Tooltip offset={{ left: 20, top: 4 }} mode={'auto'}>
                  <div style={{maxWidth: '240px', wordBreak: 'break-all'}}>{data.name}</div>
                </Tooltip>
                {data.otherInfo && <span className="other-info">{data.otherInfo}</span>}
            </span>
        );
    }

    operationMiddleware(operator, data) {
        let beforeUpdate = this.props.beforeUpdate;

        let result = null;
        if (beforeUpdate && typeof beforeUpdate === 'function') {
            result = Promise.resolve(beforeUpdate(operator, data));
        }

        return Promise.resolve(result).then(resultData => {
            if (resultData === false) {
                return null;
            }
            return resultData || data;
        });
    }

    actionMiddleware(action, data) {
        let actions = this.props.actions;

        let result = null;
        if (actions && actions[action] && typeof actions[action] === 'function') {
            result = Promise.resolve(actions[action](data));
        }

        return Promise.resolve(result).then(resultData => {
            if (resultData === false) {
                return null;
            }
            return resultData || data;
        });
    }

    addNode(newNode) {
        newNode.parentId = this.id;

        return this.actionMiddleware('create', newNode)
            .then(wrapperedNode => this.operationMiddleware('CREATE', wrapperedNode))
            .then(wrapperedNode => {
                if (wrapperedNode) {
                    this.service.addNode(wrapperedNode);
                }
            });
    }

    updateNode(newNode) {
        return this.actionMiddleware(
            'update',
            Object.assign({}, newNode, { parentId: this.state.data.parentId })
        )
            .then(wrapperedNode => this.operationMiddleware('EDIT', wrapperedNode))
            .then(wrapperedNode => {
                if (wrapperedNode) {
                    this.service.editNode(this.id, wrapperedNode);
                }
            });

        // return this.operationMiddleware('EDIT', newData).then(wrapperedData => {
        //     if (wrapperedData) {
        //         this.service.editNode(this.id, wrapperedData);
        //     }
        // });
    }

    deleteNode(data) {
        return this.actionMiddleware('delete', Object.assign({}, this.state.data, data))
            .then(wrapperedData =>
                this.operationMiddleware('DELETE', wrapperedData)
            )
            .then(wrapperedData => {
                if (wrapperedData) {
                    this.service.deleteNode(wrapperedData.id);
                }
            });
    }

    // addNode(newNode) {
    //     newNode.parentId = this.id;
    //
    //     return this.service.addNode(newNode);
    // }
    //
    // updateNode(newData) {
    //     return this.service.editNode(this.id, newData);
    // }
    //
    // deleteNode(data) {
    //     return this.service.deleteNode(data && data.id);
    // }

    renderContextMenu() {
        let data = this.state.data;

        let submitOperation = (operator, data) => {
            let operatorResult = null;

            if (operator === 'CREATE') {
                operatorResult = this.addNode(data);
            } else if (operator === 'EDIT') {
                operatorResult = this.updateNode(data);
            } else if (operator === 'DELETE') {
                operatorResult = this.deleteNode(data);
            }

            return Promise.resolve(operatorResult)
                .then(result => {
                    return this.setState({ contextMenuVisible: false });
                })
                .then(() => operatorResult);
        };
        let addAble = data.addAble !== false;
        let updateAble = data.updateAble !== false;
        let deleteAble = data.deleteAble !== false;

        let actionEnable = (addAble || updateAble || deleteAble);
        if (this.props.contextMenu && actionEnable) {
            let maxLevel = this.props.maxLevel;
            maxLevel = parseInt(maxLevel);
            maxLevel = isNaN(maxLevel) ? null : maxLevel;
            let addOption = this.props.contextMenu.add || {};
            let updateOption = this.props.contextMenu.update || {};
            let deleteOption = this.props.contextMenu['delete'] || {};

            let contextProps = Object.assign({}, data, {
                service: this.service,
                visible: this.state.contextMenuVisible,
                close: () => this.setState({ contextMenuVisible: false }),
                beforeSubmit: this.props.beforeUpdate,
                triggerSubmit: submitOperation,
                // errorMsg: this.state.operationError,
                addNode: ((maxLevel === null) || data.level < maxLevel) && addAble ? this.addNode.bind(this) : null,
                addOption: addOption,
                updateNode: updateAble ? this.updateNode.bind(this) : null,
                updateOption: updateOption,
                deleteNode: deleteAble ? this.deleteNode.bind(this) : null,
                deleteOption: deleteOption
            });
            let ContextMenuRenderer = this.props.contextMenu.render || ContextMenu;

            return (
                ContextMenuRenderer &&
                typeof ContextMenuRenderer === 'function' && (
                    <Dropdown
                        menu={<ContextMenuRenderer {...contextProps} />}
                        trigger={['click']}
                        open={this.state.contextMenuVisible}
                        onOpenChange={visible => {
                            // debugger
                            this.setState({ contextMenuVisible: visible });
                        }}
                    >
                        <span
                            className="tree-icon-contextmenu iconfont cuicon-more-v"
                            onClick={function (e) {
                                e.stopPropagation();
                            }}
                        ></span>
                    </Dropdown>
                )
            );
        }
    }

    renderNodeWrapperClassMap () {
        let data = this.state.data || {};
        let classMap = ({
            'tree-node-content': true,
            'active': this.currentAction,
            'edit-mode': data.updateAble,
            'selected': data.selected,
            'disabled': data.disabled
        });
        data.customClass && (classMap[data.customClass] = true);
        data.className && (classMap[data.className] = true);
        return classMap;
    }

    renderContent() {
        let data = this.state.data;
        let hasChildren = data && data.ccTreeChildren && data.ccTreeChildren.length > 0;
        let expandAble = this.expandAble && (data.expandAble !== false) && hasChildren || (data.expandAble === true);

        return (
            <div
                className={classes(this.renderNodeWrapperClassMap())}
                style={data.style}
            >
                <span className="tree-node-content-wrapper" onClick={this.clickNode.bind(this)}>
                    {false && <span className="tree-preset-checkbox">{this.renderItemPrefix()}</span>}
                    {!expandAble ? (
                        <span
                            style={{ visibility: 'hidden' }}
                            className="tree-icon-a-r iconfont cuicon-next"
                        />
                    ) : null}
                    {!data.expanded && expandAble && (
                        <span
                            style={{ visibility: !expandAble ? 'hidden' : 'visible' }}
                            className="tree-icon-a-r iconfont cuicon-next"
                            onClick={this.toggleChildren.bind(this)}
                        />
                    )}
                    {data.expanded && expandAble && (
                        <span
                            style={{ visibility: !expandAble ? 'hidden' : 'visible' }}
                            className="tree-icon-a-d iconfont cuicon-expand"
                            onClick={this.toggleChildren.bind(this)}
                        />
                    )}

                    {this.renderItemPrefix()}
                    {this.renderItemIcon()}
                    {this.renderInnerContent()}
                    {/*<span>

                    </span>*/}

                    {this.renderContextMenu()}
                </span>
                <Tooltip offset={{ left: 20, top: 4 }} mode={'auto'}>
                  <div style={{maxWidth: '240px', wordBreak: 'break-all'}}>{data.name}</div>
                </Tooltip>
            </div>
        );
    }

    render() {
        let data = this.state.data;
        let hasChildren = data && data.ccTreeChildren && data.ccTreeChildren.length > 0;
        let service = this.service;
        let contextMenu = this.props.contextMenu;
        let beforeUpdate = this.props.beforeUpdate;
        let icon = this.props.icon;
        let actions = this.props.actions;
        let maxLevel = this.props.maxLevel;
        let childrenAsync = !!this.props.childrenAsync;

        let preventRenderChildren = !(data.expanded && hasChildren) && childrenAsync;

        // debugger;

        let SelfNodeComponent = this.constructor; // For OVERRITE Node Component

        return (
            <div
                id={'J_SUPER_TREE_NODE_' + data.id}
                className="tree-node group-tree-node"
                style={{ display: data.visible === false ? 'none' : '' }}
            >
                {this.renderContent()}
                <div
                    className="tree-node-children-wrap"
                    style={{ display: data.expanded && hasChildren ? 'block' : 'none', opacity: data.expanded && hasChildren ? 1 : 0, transition: 'opacity 2000ms' }}
                >
                    {!preventRenderChildren && (data.ccTreeChildren || []).map(function (childData) {
                        return (
                            <SelfNodeComponent
                                id={childData.id}
                                service={service}
                                key={childData.id}
                                icon={icon}
                                contextMenu={contextMenu}
                                beforeUpdate={beforeUpdate}
                                actions={actions}
                                maxLevel={maxLevel}
                                childrenAsync={childrenAsync}
                            />
                        );
                    })}
                </div>
            </div>
        );
    }

    // componentWillUnmount () {
    //     this.unbindEvent();
    // }

    // componentDidMount () {
    //     let textContent = this.refs['J_textContent'];
    //     // console.log();
    //
    // }
}

export class DraggableNode extends Node {
    constructor(props) {
        super(props);

        // this.service = this.props.service;

        this.state = this.state || {};
        this.state.hoverPos = null;
        this.state.dropEnable = true;

        this.domInfo = {};
        this.hoverClientY = null;
        this.refId = 'J_dropContainer' + Math.random().toFixed(2) * 100 + this.id;
    }

    bindEvents() {
        Node.prototype.bindEvents.call(this);

        this.dragStart = () => {
            this.state.dropEnable = this.service.checkDropEnable(this.id, true);
            // console.log(this.state.dropEnable)
            this.updateState();
        };
        this.bindEvent('dragStart', this.dragStart);

        this.dragEnd = () => {
            this.state.dropEnable = true;
            this.updateState();
        };

        this.bindEvent('dragEnd', this.dragEnd);
    }

    // unbindEvent () {
    //     Node.prototype.unbindEvent.call(this);
    //
    //     this.service.unbindEvent('dragStart', this.dragStart);
    //     this.service.unbindEvent('dragEnd', this.dragStart);
    // }

    updateState(forceUpdate) {
        Node.prototype.updateState.call(this, forceUpdate).then(() => this.stateUpdated());
    }

    stateUpdated() {
        this.initDomInfo();
    }

    renderContent() {
        let defaultContent = Node.prototype.renderContent.call(this);

        return (
            <div style={{ position: 'relative' }}>
                <div
                    id={this.refId}
                    ref={ele => (this.containerEle = ele)}
                    className={classes({
                        'drop-container': true,
                        'drag-handler': false
                    })}
                    style={{ position: 'absolute', top: '0px', left: 0, right: 0, bottom: '0px' }}
                    onDragEnter={e => this.onDragEnter(e)}
                    onDragOver={e => this.onDragOver(e)}
                    onDragLeave={e => this.onDragLeave(e)}
                    onDrop={e => this.onDrop(e)}
                ></div>
                <div
                    className={classes({
                        'drag-handler': true,
                        'drag-hover': this.state.isDragHover,
                        ['hover-pos-' + this.state.hoverPos]: this.state.hoverPos,
                        'drop-disable': !this.state.dropEnable
                    })}
                    draggable="true"
                    onDragStart={e => this.onDragStart(e)}
                    onDragEnd={e => this.onDragEnd(e)}
                >
                    <div className="insert-top-line"></div>
                    {defaultContent}
                    <div className="insert-bottom-line"></div>
                </div>
            </div>
        );
    }

    renderInnerContent() {
        let defaultInnerContent = Node.prototype.renderInnerContent.call(this);

        return defaultInnerContent;
    }

    onDragStart() {
        this.service.dragStart(this.id);
    }

    onDragEnd() {
        this.service.dragStop(this.id);
    }

    onDragEnter() {
        // this.service.dragHoverTarget(this.id);
        let enable = this.service.checkDropEnable(this.id);
        // console.log('ENABLE');
        // console.log(enable);

        if (enable) {
            setTimeout(() => {
                this.state.isDragHover = true;

                this.setState({ isDragHover: this.state.isDragHover });

                console.log('-----ENTER----- : ' + this.state.data.name);
            }, 0);
        }
    }

    onDragLeave() {
        this.state.isDragHover = false;
        this.state.hoverPos = null;
        this.service.recoverDragTargetId();
        this.clearHoverMiddleDelay();
        console.log('-----LEAVE----- : ' + this.state.data.name);
        setTimeout(() => {
            this.setState({
                isDragHover: this.state.isDragHover,
                hoverPos: this.state.hoverPos
            });
        }, 100);
    }

    onDragOver(e) {
        e.preventDefault(); // Fix Drop Event Did Not Trigger Issue

        let enable = this.service.checkDropEnable(this.id);

        if (enable) {
            if (this.hoverClientY !== e.pageY) {
                this.hoverClientY = e.pageY;


                this.updateRelativeOverPosition();
            }
            if (this.state.hoverPos === 'middle') {
                this.service.dragHoverTarget(this.id);
                // console.log('---MIDDLE---');

                !this.hoverMiddleDelayFlag &&
                    (this.hoverMiddleDelayFlag = setTimeout(() => {
                        this.service.toggleChildren(this.service.getData(this.id), true);
                    }, 1000));
            } else if (this.state.hoverPos === 'top') {
                this.clearHoverMiddleDelay();
                this.service.dragBeforeTarget(this.id);
            } else if (this.state.hoverPos === 'bottom') {
                this.clearHoverMiddleDelay();
                this.service.dragAfterTarget(this.id);
            }
        }
    }

    clearHoverMiddleDelay() {
        clearTimeout(this.hoverMiddleDelayFlag);
        this.hoverMiddleDelayFlag = null;
    }

    onDrop() {
        let enable = this.service.checkDropEnable(this.id);

        enable && this.service.submitDrop();

        // debugger;

        this.state.isDragHover = false;
        this.state.hoverPos = null;
        this.service.recoverDragTargetId();
        this.clearHoverMiddleDelay();
        this.setState({
            isDragHover: this.state.isDragHover,
            hoverPos: this.state.hoverPos
        });
    }

    componentDidMount() {
        // 未解决的问题： Tree组件渲染时处于不可见状态， 那 absolute 坐标 无法获取
        this.initDomInfo();
        // console.log(this.state.data.name + '  --- Mounted');
    }

    initDomInfo() {
        // var dropContainerEle = this.containerEle || this.refs[this.refId];
        let dropContainerEle = document.getElementById(this.refId);

        this.domInfo = this.domInfo || {};
        if (dropContainerEle) {
            this.domInfo.top = dropContainerEle.getBoundingClientRect().top;

            this.domInfo.height = dropContainerEle.offsetHeight;
        }
        // console.log(this.domInfo);
    }

    updateRelativeOverPosition() {
        let height = this.domInfo.height;
        let enterY = this.domInfo.top;
        let hoverPosY = this.hoverClientY;

        let position = null;

        if (hoverPosY) {
            let distance = hoverPosY - enterY;

            if (distance > 0) {
                let distanceFromTop = distance;

                if (distanceFromTop < height / 3) {
                    position = 'top';
                } else if (distanceFromTop < (height / 3) * 2) {
                    position = 'middle';
                } else if (distanceFromTop <= height) {
                    position = 'bottom';
                }
            }
        }

        if (this.state.hoverPos !== position && position) {
            this.state.hoverPos = position;
            this.setState({ hoverPos: this.state.hoverPos });
        }
    }
}

export default Node;
