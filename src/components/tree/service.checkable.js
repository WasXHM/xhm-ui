import CoreService from './service';
import { CrossJoinArr, notNU } from './../../utils';

export default class CheckableService extends CoreService {
    constructor() {
        super();
    }

    initOption(options) {
        CoreService.prototype.initOption.call(this, options);

        this.checkStrictly = !!options.checkStrictly;
        this.checkNodes(options.checkedIds, true);
    }

    checkIdsValidFilter (checkIds) {

    }

    forceCheckNodes (prevCheckedIds, checkedIds) {
        prevCheckedIds = prevCheckedIds || [];
        checkedIds = checkedIds || [];

        let crossResult = CrossJoinArr(prevCheckedIds, checkedIds);

        let unCheckedIds = crossResult.left || [];
        let newCheckedIds = crossResult.right || [];

        // console.log("unCheckedIds", unCheckedIds);
        // console.log("newCheckedIds", newCheckedIds);

        unCheckedIds.map(id => {
            this.checkNode(this.getData(id), false, true);
        });
        newCheckedIds.map(id => {
            this.checkNode(this.getData(id), true, true);
        });

        return this.checkedIds;
    }

    checkNodes(checkedIds, localChange) {
        // 需要重构
        checkedIds = checkedIds || [];
        let prevCheckedIds = this.checkedIds || [];
        let crossResult = CrossJoinArr(prevCheckedIds, checkedIds);

        let unCheckedIds = crossResult.left;
        let newCheckedIds = crossResult.right;



        // console.log('***')
        // console.log(checkedIds)
        // console.log(this.checkedIds)
        // console.log(newCheckedIds)
        // console.log(unCheckedIds)

        this.checkedIds = checkedIds || [];

        this.checkedIds.map(id => {
            this.checkNode(this.getData(id), true, localChange);
        });

        unCheckedIds.map(id => {
            this.checkNode(this.getData(id), false, localChange);
        });

        if (unCheckedIds.length > 1 || newCheckedIds.length > 1) {
            !localChange && this.triggerEvent('checkedChanged');
        }
    }

    checkNode(node, focusToggle, localChange) {
        node = typeof node === 'string' ? this.dataMap[node] : node;

        let id = typeof node !== 'object' ? node : node.id;
        let targetNode = this.dataMap && this.dataMap[id];
        // targetNode && ();

        if (targetNode) {
            let checked =
                focusToggle === true || focusToggle === false ? focusToggle : !targetNode.checked;

            if (checked !== targetNode.checked) {
                targetNode.checked = checked;
                this.triggerEvent('nodeCheckedChanged', targetNode);
            }

            !this.checkStrictly && this.updateAroundNodeChecked(targetNode);

            // !localChange && this.triggerEvent('checkedChanged');
        }

        this.checkedIds = (this.list || []).filter(node => node.checked).map(node => node.id);

        !localChange && targetNode && this.triggerEvent('checkedChanged');
    }

    updateAroundNodeChecked(node) {
        // let changedNodes = [node];

        let updateChildrenNodeChecked = function (node) {
            node.halfChecked = false;

            for (var i = 0; i < node.ccTreeChildren.length; i++) {
                var child = node.ccTreeChildren[i];
                if (child.checked !== node.checked) {
                    child.checked = node.checked;

                    this.triggerEvent('nodeCheckedChanged', child);
                }

                updateChildrenNodeChecked.call(this, node.ccTreeChildren[i]);
            }
        };

        updateChildrenNodeChecked.call(this, node);

        let updateParentsNodeChecked = function (node, nodeMap) {
            var parentId = node.parentId;
            var parent = notNU(parentId) && nodeMap[parentId];
            if (parent) {
                var brothers = parent && parent.ccTreeChildren;
                let parentChecked = true,
                    parentHalfChecked = false;
                let parentChanged = false;
                brothers.map(bro => {
                    parentChecked = parentChecked && bro.checked;
                    parentHalfChecked = parentHalfChecked || bro.checked || bro.halfChecked;
                });
                parentHalfChecked = parentHalfChecked && !parentChecked;

                if (parent.halfChecked !== parentHalfChecked) {
                    parentChanged = true;
                }
                parent.halfChecked = parentHalfChecked;

                if (parent.checked !== parentChecked) {
                    parentChanged = true;
                }
                parent.checked = parentChecked;

                parentChanged && this.triggerEvent('nodeCheckedChanged', parent);

                updateParentsNodeChecked.call(this, parent, nodeMap);
            }
        };

        if (node.ccTreeChildren && node.ccTreeChildren.length > 0) {
            updateParentsNodeChecked.call(this, node.ccTreeChildren[0], this.getDataMap());
        } else {
            updateParentsNodeChecked.call(this, node, this.getDataMap());
        }
    }

    toggleCheckAll(toggle) {
        if (this.checkStrictly) {
            (this.list || []).map(node => {
                // (node.checkAble !== false) && this.updateNodeCheckState(node, !!toggle, false);
                // if (node.checkAble !== false && node.checked !== (node.visible && !!toggle)) {
                //     this.checkNode(node, (node.visible && !!toggle), false);
                // }
                if (node.checkAble !== false) {
                    if (node.visible) {
                        if (node.checked !== !!toggle) {
                            this.checkNode(node, !!toggle, false);
                        }
                    }
                }
            });
        } else {
            (this.list || []).map(node => {
                (node.checkAble !== false) && this.updateNodeCheckState(node, !!toggle, false);
            });
        }
        this.triggerEvent('checkedChanged');
    }

    getCheckedNodeList(includeHalfCheck) {
        return (this.list || []).filter(
            node => node.checked || (includeHalfCheck && node.halfChecked)
        );
    }

    updateNodeCheckState(targetNode, checked, halfChecked) {
        let changed = targetNode.checked !== checked || targetNode.halfChecked !== halfChecked;
        targetNode.checked = checked;
        targetNode.halfChecked = halfChecked;
        this.checkedIds = (this.list || []).filter(node => node.checked).map(node => node.id);
        changed && this.triggerEvent('nodeCheckedChanged', targetNode);
    }
}
