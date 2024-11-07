import ObserverService from './../../core/observerService';
import { notNU, makeRandomID } from './../../utils';

export default class TreeModelService extends ObserverService {
    /*@ngInject*/
    constructor() {
        super();
        this.$q = Promise;

        this.id = makeRandomID('TSInstance');

        this.initPromise = null;

        window[this.id] = this;
    }

    init(options = {}) {
        this.list = null;
        this.dataMap = null;

        return this.initPromise = this.$q
            .all([this.initData(options)])
            .then(() => this.nestList())
            .then(() => this.initOption(options))
            .then(() => this.updateStatus());
    }

    // FOR OVERRITE
    initData(options) {
        if (options && options.list && options.list.length > 0) {
            let list = options.list.map(item => Object.assign(item));

            return Promise.resolve(list).then(response => (this.list = response));
        }
    }

    refresh(options) {
        this.previewDataMap = this.dataMap || {};
        return this.init(options).then(() => this.triggerEvent('nodeUpdated'));
    }

    initOption(options = {}) {
        // THIS IS A DANGEROUS SETTING

        let { selectedId } = options;
        notNU(selectedId) && this.dataMap[selectedId] && (this.dataMap[selectedId].selected = true);
    }

    updateStatus() {}

    getList() {
        return this.list;
    }
    getDataMap() {
        return this.dataMap;
    }
    getData(id) {
        return this.dataMap && this.dataMap[id];
    }
    getRootLevelList() {
        return this.list.filter(node => !notNU(node.parentId));
    }

    nestList() {
        this.list = this.list || [];
        this.dataMap = this.dataMap || {};
        this.list.map((item, index) => {
            item.seq = item.seq === undefined || item.seq === null ? index : item.seq;
            !notNU(item.parentId) && (item.parentId = null);
        });
        this.list = this.list.sort(function (l, r) {
            return l.seq - r.seq;
        });
        this.list.map(item => (item.ccTreeChildren = []));
        this.list.map(item => {
            let previewData = (this.previewDataMap && this.previewDataMap[item.id]);
            if (previewData) {
                this.dataMap[item.id] = Object.assign(item, {
                    expanded: previewData.expanded
                }, item);
            } else {
                this.dataMap[item.id] = item;
            }
        });
        this.list.map(item => {
            if (notNU(item.parentId)) {
                if (this.dataMap[item.parentId]) {
                    this.dataMap[item.parentId].ccTreeChildren.push(item);
                } else {
                    item.parentId = null;
                }
            }
        });

        this.list.map(item => this.formatNode(item));
    }

    formatNode(node) {
      node &&
            Object.assign(node, {
                visible: true,
                selected: node.selected || false,
                checked: node.selected || node.checked || false,
                ccTreeChildren: (node.ccTreeChildren || []).sort(function (l, r) {
                    return l.seq - r.seq;
                }),
                level: this.getNodeDeepLevel(node),
                isFirst: this.getNodeIdx(node) === 0
            });
    }

    selectNode(node) {
        this.initPromise.then(() => {
            (this.list || []).map(item => (item.selected = false));
            let targetNode = null;
            if (notNU(node) && this.dataMap) {
                node = (typeof node === 'string' || typeof node === 'number') ? this.dataMap[node] : node;
                (this.list || []).map(item => (item.selected = false));
                let id = typeof node !== 'object' ? node : node.id;
                targetNode = this.dataMap && this.dataMap[id];
                targetNode && (targetNode.selected = true);
            }
            targetNode && this.triggerEvent('selectedChanged', targetNode);
        });
    }

    toggleChildren(node, forceToggle) {
        let id = typeof node !== 'object' ? node : node.id;
        let targetNode = this.dataMap && this.dataMap[id];
        targetNode &&
            (targetNode.expanded =
                forceToggle !== undefined && forceToggle !== null
                    ? forceToggle
                    : !targetNode.expanded);

        targetNode && this.triggerEvent('toggleChanged', targetNode);
    }

    getPredicate () {
        return this.predicate;
    }

    updateVisible(predicate) {
        this.predicate = predicate;

        this.list.map(item => (item.visible = this.getNodeVisible(item, predicate)));
        this.triggerEvent('visibleChanged');
    }

    addNode(newNode, beforeId) {
        if (!newNode) {
            return;
        }

        this.list = this.list || [];

        this.list.push(Object.assign(newNode, { id: newNode.id || this.randomID() }));
        this.dataMap[newNode.id] = newNode;

        let brothers =
            newNode.parentId &&
            this.dataMap[newNode.parentId] &&
            this.dataMap[newNode.parentId].ccTreeChildren;

        let beforeBro = brothers.find(bro => bro.id === beforeId);
        let maxSeq;
        if (beforeId && beforeBro) {
            let beforeIdx = brothers.indexOf(beforeBro);

            maxSeq = beforeBro.seq;
            for (let i = beforeIdx; i < brothers.length; i++) {
                brothers[i].seq = brothers[i].seq + 1;
            }
            newNode.seq = maxSeq;
            newNode.parentId &&
                this.dataMap[newNode.parentId] &&
                this.dataMap[newNode.parentId].ccTreeChildren.push(newNode);
            newNode.parentId &&
                this.dataMap[newNode.parentId] &&
                (this.dataMap[newNode.parentId].ccTreeChildren = this.dataMap[
                    newNode.parentId
                ].ccTreeChildren.sort(function (l, r) {
                    return l.seq - r.seq;
                }));
        } else {
            maxSeq = (brothers && brothers.length > 0 && brothers[brothers.length - 1].seq) || 0;

            (newNode.seq === undefined || newNode.seq === null) && (newNode.seq = maxSeq + 1);
            newNode.parentId &&
                this.dataMap[newNode.parentId] &&
                this.dataMap[newNode.parentId].ccTreeChildren.push(newNode);
        }

        this.formatNode(newNode);
        this.formatNode(this.dataMap[newNode.parentId]);
        // console.log(this.dataMap[newNode.parentId])

        this.triggerEvent('nodeAdded', newNode);

        return newNode;
    }

    insertNode(newNode, parentId) {
        if (!newNode) {
            return;
        }

        this.list.push(Object.assign(newNode, { id: newNode.id || this.randomID() }));
        this.dataMap[newNode.id] = newNode;

        let parent = this.dataMap[parentId];
        if (parent) {
            let ccTreeChildren = parent && parent.ccTreeChildren;
            parent.ccTreeChildren = [newNode];
            newNode.parentId = parent.id;
            newNode.ccTreeChildren = ccTreeChildren || [];
            for (let i = 0; i < newNode.ccTreeChildren.length; i++) {
                newNode.ccTreeChildren[i].parentId = newNode.id;
            }
        }

        this.formatNode(newNode);
        this.formatNode(this.dataMap[newNode.parentId]);
        for (let i = 0; i < newNode.ccTreeChildren.length; i++) {
            this.formatNode(newNode.ccTreeChildren[i]);
        }

        this.triggerEvent('nodeInserted', newNode);

        return newNode;
    }

    editNode(id, data) {
        let targetNode = this.dataMap[id];
        if (!targetNode) {
            return;
        }

        let originParentId = targetNode.parentId;

        // if (targetNode.parentId !== data.parentId) {
        //     targetNode.parentId && this.dataMap[targetNode.parentId] && this.dataMap[targetNode.parentId].ccTreeChildren.splice(this.dataMap[targetNode.parentId].ccTreeChildren.indexOf(targetNode), 1);
        // }

        // debugger;

        Object.assign(targetNode, data);

        if (originParentId && originParentId !== targetNode.parentId) {
            this.dataMap[originParentId] &&
                this.dataMap[originParentId].ccTreeChildren.splice(
                    this.dataMap[originParentId].ccTreeChildren.indexOf(targetNode),
                    1
                );

            let brothers =
                targetNode.parentId &&
                this.dataMap[targetNode.parentId] &&
                this.dataMap[targetNode.parentId].ccTreeChildren;
            let maxSeq =
                (brothers && brothers.length > 0 && brothers[brothers.length - 1].seq) || 0;

            (targetNode.seq === undefined || targetNode.seq === null) &&
                (targetNode.seq = maxSeq + 1);
            targetNode.parentId &&
                this.dataMap[targetNode.parentId] &&
                this.dataMap[targetNode.parentId].ccTreeChildren.push(targetNode);
        }

        // console.log("***TargetNode***");
        // console.log(targetNode.ccTreeChildren.length);

        this.formatNode(targetNode);
        this.formatNode(this.getData(targetNode.parentId));
        this.formatNode(this.getData(originParentId));

        this.triggerEvent('nodeUpdated', targetNode);

        return targetNode;
    }

    deleteNode(id) {
        id = id && typeof id === 'object' ? id.id : id;
        let needDeleteNode = this.dataMap[id];
        if (!needDeleteNode) {
            return;
        }

        function deleteFunc(targetNode) {
            let neededRemoveChildren = [].concat(targetNode.ccTreeChildren || []);
            for (let i = 0; i < neededRemoveChildren.length; i++) {
                deleteFunc.call(this, neededRemoveChildren[i]);
            }
            targetNode.parentId &&
                this.dataMap[targetNode.parentId] &&
                this.dataMap[targetNode.parentId].ccTreeChildren.splice(
                    this.dataMap[targetNode.parentId].ccTreeChildren.indexOf(targetNode),
                    1
                );
            this.list.splice(this.list.indexOf(targetNode), 1);
            delete this.dataMap[id];
        }

        // targetNode.parentId && this.dataMap[targetNode.parentId] && this.dataMap[targetNode.parentId].ccTreeChildren.splice(this.dataMap[targetNode.parentId].ccTreeChildren.indexOf(targetNode), 1);
        // this.list.splice(this.list.indexOf(targetNode), 1);
        // delete this.dataMap[id];

        deleteFunc.call(this, needDeleteNode);

        this.triggerEvent('nodeDeleted', needDeleteNode);

        return needDeleteNode;
    }

    copyNodeObjs(sourceNode) {
        let copyedNode = Object.assign({}, sourceNode);
        copyedNode.id = copyedNode.id + '_COPY' + new Date().getTime(); // + 时间戳
        return copyedNode;
    }

    // 复制节点
    copyNode(sourceNode, newParentId) {
        function copyFunc(node, parentId) {
            let ccTreeChildren = [].concat(node.ccTreeChildren || []);
            let copyedNode = this.copyNodeObjs(node);

            copyedNode.ccTreeChildren = [];
            copyedNode.parentId = parentId;

            for (let i = 0; i < ccTreeChildren.length; i++) {
                copyedNode.ccTreeChildren.push(copyFunc.call(this, ccTreeChildren[i], copyedNode.id));
            }
            return copyedNode;
        }

        sourceNode && typeof sourceNode !== 'object' && (sourceNode = this.dataMap[sourceNode]);

        let newNode = copyFunc.call(this, sourceNode, newParentId || sourceNode.parentId);
        this.dataMap[newNode.parentId] &&
            this.dataMap[newNode.parentId].ccTreeChildren &&
            this.dataMap[newNode.parentId].ccTreeChildren.push(newNode);
        this.list.push(newNode);
        this.dataMap[newNode.id] = newNode;

        this.formatNode(this.dataMap[newNode.parentId]);
        this.formatNode(this.dataMap[newNode.id]);

        let allNestedChildren = this.getAllNestedChildren(newNode);
        for (let i = 0; i < allNestedChildren.length; i++) {
            this.list.push(allNestedChildren[i]);
            this.dataMap[allNestedChildren[i].id] = allNestedChildren[i];
            this.formatNode(allNestedChildren[i]);
        }

        this.triggerEvent('nodeCopyed', newNode);

        // allNestedChildren;

        return { newNode, newNodes: [newNode].concat(allNestedChildren || []) };
    }

    getNodeVisible(node, predicate) {
        let visible = node.name.indexOf(predicate) > -1;
        if (visible || !node.ccTreeChildren || node.ccTreeChildren.length < 1) {
            return visible;
        }
        node.ccTreeChildren.map(child => (visible = visible || this.getNodeVisible(child, predicate)));
        return visible;
    }

    getNodeDeepLevel(item) {
        // id
        (typeof item === 'string' || typeof item === 'number') && (item = this.list.find(gItem => gItem.id == item));
        let parentId = item && item.parentId;
        let count = 0;
        while (item && parentId) {
            count = count + 1;
            item = this.list.find(gItem => gItem.id === parentId);
            parentId = item.parentId;
        }
        return count;
    }

    getNodeIdx(node) {
        let parentId = node.parentId;
        if (parentId) {
            let parentChildren = this.dataMap[parentId].ccTreeChildren || [];
            return parentChildren.indexOf(node);
        }
        return this.getRootLevelList().indexOf(node);
    }

    getAllNestedChildren(targetNode) {
        let ccTreeChildren = [];
        function getChildren(node) {
            for (let i = 0; node.ccTreeChildren && i < node.ccTreeChildren.length; i++) {
                ccTreeChildren.push(node.ccTreeChildren[i]);
                getChildren(node.ccTreeChildren[i]);
            }
        }
        getChildren(targetNode);
        return ccTreeChildren;
    }

    randomID() {
        return 'RANDOMID_' + Date.now() + Math.ceil(Math.random() * 100);
    }
}
