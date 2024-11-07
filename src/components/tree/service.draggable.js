import CoreService from './service';

export default class DraggableService extends CoreService {
    /*@ngInject*/
    constructor() {
        super();

        this.isDragging = false;
        this.targetId = null;
    }

    initOption(options) {
        CoreService.prototype.initOption.call(this, options);

        this.maxLevel = options.maxLevel;
    }

    checkDropEnable(id, asParent) {
        let enable = true;
        let targetData = this.getData(id);
        // debugger;

        if (this.maxLevel !== undefined && this.maxLevel !== null) {
            let targetNodeLevel = targetData.level; //  this.getNodeDeepLevel(targetData);
            let dragNodeOrigLevel = this.getNodeDeepLevel(this.dragId);
            let dragNodeNextLevel = targetNodeLevel;
            if (this.dragHoverId || asParent) {
                dragNodeNextLevel += 1;
            }
            // console.log('dragNodeLevelNextLevel: ', dragNodeNextLevel);
            if (dragNodeNextLevel > dragNodeOrigLevel) {
                let diffLevel = (dragNodeNextLevel - dragNodeOrigLevel);
                let leafNodeLevel = dragNodeNextLevel;

                let allNestedChildren = this.getAllNestedChildren(this.getData(this.dragId));
                if (allNestedChildren.length > 0) {
                    leafNodeLevel = Math.max.apply(null, allNestedChildren.map(node => node.level));

                    leafNodeLevel += diffLevel;
                }

                // console.log('leafNodeLevel - maxLevel: ', [ leafNodeLevel, this.maxLevel ]);
                if (leafNodeLevel > this.maxLevel) {
                    enable = false;
                }
            }
        }

        if (enable) {
            while (targetData) {
                enable = enable && targetData.id !== this.dragId;
                targetData = targetData.parentId ? this.getData(targetData.parentId) : null;
            }
        }
        // console.log(enable);

        return enable;
    }

    dragStart(id) {
        this.dragId = id;
        this.isDragging = true;
        this.triggerEvent('dragStart', this);
    }

    dragStop() {
        this.isDragging = false;
        this.triggerEvent('dragEnd', this);
    }

    hoverTarget(id) {
        this.hoverTargetId = id;
    }

    recoverDragTargetId() {
        this.dragBeforeId = null;
        this.dragAfterId = null;
        this.dragHoverId = null;
        this.dragOverId = null;
    }

    dragBeforeTarget(id) {
        this.recoverDragTargetId();
        this.dragOverId = id;
        this.dragBeforeId = id;
        // this.triggerEvent('dragStart', this);
    }
    dragAfterTarget(id) {
        this.recoverDragTargetId();
        this.dragOverId = id;
        this.dragAfterId = id;
        // this.triggerEvent('dragStart', this);
    }
    dragHoverTarget(id) {
        this.recoverDragTargetId();
        this.dragOverId = id;
        this.dragHoverId = id;
        // this.triggerEvent('dragStart', this);
    }

    submitDrop() {
        // console.log(this);
        let dropPostion = '', dropNode = null;

        if (this.dragBeforeId) {
            this.moveNode('before');

            dropPostion = 'before';
            dropNode = this.getData(this.dragBeforeId);
        } else if (this.dragAfterId) {
            this.moveNode('after');

            dropPostion = 'after';
            dropNode = this.getData(this.dragAfterId);
        } else if (this.dragHoverId) {
            this.moveNodeInto();

            dropPostion = 'inner';
            dropNode = this.getData(this.dragHoverId);
        }

        this.triggerEvent('drop', {
            'dropPosition': dropPostion, 'dropNode': dropNode,
            'dragNode': this.getData(this.dragId),
            'dragNewList': this.list
        });

        this.triggerEvent('dragEnd', this);
    }

    moveNodeInto() {
        let intoId = this.dragHoverId;
        let intoNode = this.dataMap[intoId];

        let ccTreeChildren = intoNode.ccTreeChildren || [];
        if (ccTreeChildren.length > 0) {
            this.dragAfterId = ccTreeChildren[ccTreeChildren.length - 1].id;
            this.moveNode('after');
        } else {
            let id = this.dragId;
            let node = this.dataMap[id];

            let preParent = node.parentId && this.dataMap[node.parentId];
            let targetParent = intoNode;
            if (preParent !== targetParent && (preParent || targetParent)) {
                if (preParent) {
                    preParent.ccTreeChildren.splice(preParent.ccTreeChildren.indexOf(node), 1);
                }
                if (targetParent) {
                    node.parentId = targetParent.id;
                    targetParent.ccTreeChildren = targetParent.ccTreeChildren || [];
                    targetParent.ccTreeChildren.push(node);
                }
            }
            let maxSeq = this.list[this.list.length - 1].seq || 0;
            node.seq = maxSeq + 1;
            this.list = this.list.sort(function (l, r) {
                return l.seq - r.seq;
            });

            node.level = this.getNodeDeepLevel(node);
            let nodeChildren = this.getAllNestedChildren(node);
            nodeChildren.map(child => (child.level = this.getNodeDeepLevel(child)));

            this.triggerEvent('nodeUpdated', node);
            this.triggerEvent('nodeUpdated', preParent);
            this.triggerEvent('nodeUpdated', targetParent);
        }
    }

    moveNode(position) {
        let id = this.dragId;
        let targetId = null;
        if (position === 'before') {
            targetId = this.dragBeforeId;
        } else if (position === 'after') {
            targetId = this.dragAfterId;
        }

        // console.log(position);

        let node = this.dataMap[id];
        let targetNode = this.dataMap[targetId];
        let preParent = node.parentId && this.dataMap[node.parentId];
        let targetParent = targetNode.parentId && this.dataMap[targetNode.parentId];

        if (preParent !== targetParent && (preParent || targetParent)) {
            if (preParent) {
                preParent.ccTreeChildren.splice(preParent.ccTreeChildren.indexOf(node), 1);
            }
            if (targetParent) {
                node.parentId = targetParent.id;
                targetParent.ccTreeChildren = targetParent.ccTreeChildren || [];
                targetParent.ccTreeChildren.push(node);
            } else {
                node.parentId = null;
            }
        }

        this.list.map(item => {
            item.seq > targetNode.seq && (item.seq = item.seq + 1);
        });

        if (position === 'before') {
            node.seq = targetNode.seq;
            targetNode.seq = targetNode.seq + 1;
        } else if (position === 'after') {
            node.seq = targetNode.seq + 1;
        }

        this.list = this.list.sort(function (l, r) {
            return l.seq - r.seq;
        });
        targetParent &&
            (targetParent.ccTreeChildren = targetParent.ccTreeChildren.sort(function (l, r) {
                return l.seq - r.seq;
            }));

        node.level = this.getNodeDeepLevel(node);

        let nodeChildren = this.getAllNestedChildren(node);
        nodeChildren.map(child => (child.level = this.getNodeDeepLevel(child)));

        this.triggerEvent('nodeUpdated', node);
        this.triggerEvent('nodeUpdated', preParent);
        this.triggerEvent('nodeUpdated', targetParent);
    }
}
