"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.DraggableTree = exports.CheckableTree = void 0;
exports.TreeComponentMaker = TreeComponentMaker;
exports.default = void 0;
var _react = _interopRequireDefault(require("react"));
var _observerComponent = _interopRequireDefault(require("./../../core/observerComponent"));
var _node = _interopRequireWildcard(require("./node"));
var _node2 = _interopRequireDefault(require("./node.checkable"));
var _service = _interopRequireDefault(require("./service"));
var _service2 = _interopRequireDefault(require("./service.checkable"));
var _service3 = _interopRequireDefault(require("./service.draggable"));
var _loadingDimmer = _interopRequireDefault(require("./../loadingDimmer"));
var _translate = _interopRequireDefault(require("./../translate"));
var _utils = require("./../../utils");
var _empty = _interopRequireDefault(require("../empty"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
// EXPORT PROPS
// selectedId: 初始化时选中节点ID
// onSelect: 节点选择回调

// import './style.scss';

function TreeComponentMaker(Service, NodeComponent) {
  if (NodeComponent === void 0) {
    NodeComponent = _node.default;
  }
  Service = Service || _service2.default;
  return class Tree extends _observerComponent.default {
    constructor(props) {
      super(props);
      this.props = props;
      this.initState();
      this.initPromise = this.init();
      this.destoryed = false;
    }
    initState() {
      this.pureState = {
        expandedIds: [],
        selectedId: this.props.selectedId
      };
      this.state = {
        loading: this.props.loading,
        list: this.props.list,
        selectedId: this.props.selectedId,
        loadingFinished: false,
        predicate: this.props.keyword || '',
        // contextMenu: props.contextMenu
        searchPlaceholder: this.props.searchPlaceholder || (0, _utils.translate)('SEARCH')
      };
    }
    UNSAFE_componentWillReceiveProps(newProps) {
      // console.log(' --- TREE - NEW PROPS --- ', newProps);

      if (!newProps) {
        return;
      }
      if (this.receiveNewPropsFlag) {
        window.clearTimeout(this.receiveNewPropsFlag);
        // console.log(' --- UPDATE CANCELED --- ')
      } else {
        this.originProps = this.props;
      }
      this.receiveNewPropsFlag = setTimeout(() => {
        if (!this.destoryed) {
          this.receiveNewPropsFlag = null;
          return this.receivePropsMakeChange(newProps);
        }
      }, 0);
    }
    receivePropsMakeChange(newProps) {
      if ((0, _utils.objectDeepContentEqual)(this.originProps, newProps)) {
        return false;
      }
      if (newProps.keyword !== this.state.predicate && newProps.keyword !== undefined && newProps.keyword !== null) {
        // console.log('KEYWORD-TREE', newProps.keyword, this.state.predicate);
        let keyword = newProps.keyword !== undefined && newProps.keyword !== null ? newProps.keyword : '';
        let predicate = this.state.predicate || '';
        keyword.toString() !== predicate.toString() && this.search(keyword.toString());
      }
      if (newProps.loading != this.state.loading) {
        this.setState({
          loading: newProps.loading
        });
      }
      let listChangedPromise = Promise.resolve();
      let preList = this.service.getList();
      let preEqual = (0, _utils.objectDeepContentEqual)(newProps.list, this.originProps.list);
      let listChanged = !(0, _utils.arrayContentEqual)(newProps.list, preList) && !(0, _utils.objectDeepContentEqual)(newProps.list, this.originProps.list) && newProps.list !== this.state.list;
      // console.log(listChanged)
      if (listChanged) {
        // console.log('NEW PROPS LIST');

        // this.state.list = cloneDeep(newProps.list);
        this.state.list = (newProps.list || []).map(node => Object.assign({}, node));
        listChangedPromise = Promise.resolve(this.refresh());
      }
      return listChangedPromise.then(() => {
        if (newProps.selectedId !== this.state.selectedId) {
          this.state.selectedId = newProps.selectedId;
          this.service.selectNode(newProps.selectedId, () => {
            this.triggerRenderFinished();
          });
        }
        // console.log(' --- UPDATE FINISHED --- ')
      });
    }
    serviceOptions() {
      // debugger
      return {
        selectedId: this.state.selectedId,
        list: this.state.list
      };
    }
    init() {
      this.service = new Service();
      window['TREE_SERVICE'] = this.service;

      // console.log(this.props.selectedId)

      return Promise.all([this.service.init(this.serviceOptions())]);
    }
    refresh() {
      return Promise.resolve(this.loadFinishPromise).then(() => {
        return this.service.refresh(this.serviceOptions());
      });
    }
    componentDidMount() {
      this.loadFinishPromise = this.initPromise.then(() => {
        if (!this.destoryed) {
          // return this.initData()
          //     .then(() => this.bindEvents())
          //     .then(() => (this.state.loadingFinished = true))
          //     .then(() => this.setState(this.state));
          return this.service.initPromise.then(() => {
            this.initData();
            this.bindEvents();
            this.state.loadingFinished = true;
            this.setState(this.state, () => {
              this.triggerRenderFinished();
            });
          });
        }
      });
      // .then(() => this.initData())
      // .then(() => this.bindEvents())
      // .then(() => (this.state.loadingFinished = true))
      // .then(() => this.setState(this.state));
      //
      this.changeLanguageCallback = function () {
        let searchPlaceholder = this.props.searchPlaceholder || (0, _utils.translate)('SEARCH');
        if (searchPlaceholder !== this.state.searchPlaceholder) {
          this.setState({
            searchPlaceholder: searchPlaceholder
          });
        }
      }.bind(this);
      (0, _utils.bindTranslateLangChange)(this.changeLanguageCallback);
    }
    componentWillUnmount() {
      this.destoryed = true;
      _observerComponent.default.prototype.componentWillUnmount.call(this);
      this.service = null;
      (0, _utils.unBindTranslateLangChange)(this.changeLanguageCallback);
    }
    initData() {
      this.state.allList = this.service.getList();
      this.state.dataMap = this.service.getDataMap();
      this.state.rootLevelList = this.service.getRootLevelList();
    }
    bindEvents() {
      this.bindEvent('selectedChanged', node => {
        this.state.selectedId = node && node.id;
        node && this.triggerSelectChanged(node);
      });
      this.bindEvent('nodeUpdated', node => {
        if (!node) {
          // this.state.loadingFinished = false;
          this.state.isDragging = false;
          this.initData();
          this.setState(this.state);
          //
          // setTimeout(() => {
          //     this.state.loadingFinished = true;
          //     this.setState(this.state);
          // }, 0);
        }
      });
      this.bindEvent('nodeDeleted', targetNode => {
        // debugger
        if (!targetNode.parentId) {
          this.initData();
          this.setState(this.state);
        }
      });
      this.bindEvent('toggleChanged', targetNode => {
        // debugger;
        // console.log(targetNode);

        // setTimeout()
      });

      // this.bindEvent('dragStart', () => {
      //     console.log('DRAG-START');
      //     this.state.isDragging = true;
      //     setTimeout(() => this.setState({ isDragging: this.state.isDragging }), 10);
      // });
      // this.bindEvent('dragEnd', () => {
      //     console.log('DRAG-END');
      //     this.state.isDragging = false;
      //     setTimeout(() => this.setState({ isDragging: this.state.isDragging }), 10);
      // });
    }
    search(predicate) {
      // console.log("predicate");
      // console.log(predicate);
      this.setState({
        predicate: predicate || ''
      }, () => {
        clearTimeout(this.searchDelayFlag);
        this.searchDelayFlag = setTimeout(() => {
          this.service.updateVisible(this.state.predicate);
        }, 400);
      });
      // return this.service.updateVisible(this.state.predicate);
    }
    predicateChanged(e) {
      let value = e.target.value;
      this.state.predicate = value;
      this.setState(this.state, () => {
        clearTimeout(this.searchDelayFlag);
        this.searchDelayFlag = setTimeout(() => {
          if (this.props.searchCB && typeof this.props.searchCB === 'function') {
            this.props.searchCB(value);
            this.state.predicate = value;
          } else {
            this.service.updateVisible(this.state.predicate);

            // console.log((this.state.rootLevelList || []).map(node => node.visible));
            let empty = (this.state.rootLevelList || []).every(node => !node.visible);
            this.setState({
              empty: empty
            });
          }
        }, 400);
      });
    }
    listContainerClassMaker() {
      return 'tree-list-container'; // + (this.state.isDragging ? ' is-dragging' : '')
    }
    renderBulkOperations() {
      return null;
    }
    render() {
      this.props.injectInstance && typeof this.props.injectInstance === 'function' && this.props.injectInstance(this);
      let service = this.service;
      let icon = this.props.icon;
      let contextMenu = this.props.contextMenu;
      let beforeUpdate = this.props.beforeUpdate;
      let actions = this.props.actions;
      let maxLevel = this.props.maxLevel;
      let childrenAsync = this.props.childrenAsync;
      return /*#__PURE__*/_react.default.createElement("div", {
        className: (0, _utils.classes)({
          'tree-wrapper super-tree-wrapper': true,
          'loading': this.state.loading
        })
      }, /*#__PURE__*/_react.default.createElement("div", {
        className: "search-ipt-container-wrap",
        style: {
          display: this.props.search ? 'block' : 'none'
        }
      }, /*#__PURE__*/_react.default.createElement("div", {
        className: "cc-form-input-wrap"
      }, /*#__PURE__*/_react.default.createElement("span", {
        className: "iconfont cuicon-search"
      }), /*#__PURE__*/_react.default.createElement("input", {
        type: "text",
        placeholder: this.state.searchPlaceholder,
        value: this.state.predicate,
        onBlur: e => {
          !!this.props.searchInputBlur && this.props.searchInputBlur(e.target.value);
        },
        onChange: this.predicateChanged.bind(this)
      }))), this.state.loadingFinished ? /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, this.renderBulkOperations(), /*#__PURE__*/_react.default.createElement("div", {
        className: this.listContainerClassMaker()
      }, (this.state.rootLevelList || []).length > 0 && !this.state.empty ? (this.state.rootLevelList || []).map(function (data) {
        return /*#__PURE__*/_react.default.createElement(NodeComponent, {
          key: data.id,
          id: data.id,
          service: service,
          icon: icon,
          contextMenu: contextMenu,
          beforeUpdate: beforeUpdate,
          actions: actions,
          maxLevel: maxLevel,
          childrenAsync: childrenAsync
        });
      }) : /*#__PURE__*/_react.default.createElement(_empty.default, null)), this.state.loading && /*#__PURE__*/_react.default.createElement(_loadingDimmer.default, null)) : /*#__PURE__*/_react.default.createElement("div", null, /*#__PURE__*/_react.default.createElement(_loadingDimmer.default, null)));
    }
    triggerSelectChanged(node) {
      this.props.onSelect && typeof this.props.onSelect === 'function' && this.props.onSelect(node);
    }
    triggerRenderFinished() {
      this.props.onRenderFinsihed && typeof this.props.onRenderFinsihed === 'function' && this.props.onRenderFinsihed();
    }
  };
}
const Tree = TreeComponentMaker();
const DraggableBaseTree = TreeComponentMaker(_service3.default, _node.DraggableNode);
class DraggableTree extends DraggableBaseTree {
  serviceOptions() {
    // debugger
    return {
      selectedId: this.state.selectedId,
      list: this.state.list,
      maxLevel: this.state.maxLevel || this.props.maxLevel
    };
  }
  bindEvents() {
    DraggableBaseTree.prototype.bindEvents.call(this);
    this.bindEvent('dragStart', () => {
      // console.log('DRAG-START');
      // this.state.isDragging = true;
      // setTimeout(() => this.setState({ isDragging: this.state.isDragging }), 10);
      setTimeout(() => this.setState({
        isDragging: true
      }, () => this.triggerDragEvent()), 10);
    });
    this.bindEvent('dragEnd', () => {
      // console.log('DRAG-END');
      // this.state.isDragging = false;
      // setTimeout(() => this.setState({ isDragging: this.state.isDragging }), 10);
      setTimeout(() => this.setState({
        isDragging: false
      }, () => this.triggerDragEvent()), 10);
    });
    this.bindEvent('drop', dropEventData => {
      // setTimeout(() => this.setState({ isDragging: false }, () => this.triggerDragEvent()), 10);
      setTimeout(() => this.triggerDropEvent(dropEventData), 10);
    });
  }
  listContainerClassMaker() {
    return 'tree-list-container' + (this.state.isDragging ? ' is-dragging' : '');
  }
  triggerDragEvent() {
    let service = this.service;
    let isDragging = service.isDragging;
    let dragId = service.dragId;
    let targetNode = service.getData(dragId);
    let eventPropsKey = isDragging ? 'onDragStart' : 'onDragEnd';

    // console.log(eventPropsKey)

    this.props[eventPropsKey] && typeof this.props[eventPropsKey] === 'function' && this.props[eventPropsKey](targetNode);
  }
  triggerDropEvent(eventData) {
    let eventPropsKey = 'onDrop';
    this.props[eventPropsKey] && typeof this.props[eventPropsKey] === 'function' && this.props[eventPropsKey](eventData);
  }
}
exports.DraggableTree = DraggableTree;
const CheckableBaseTree = TreeComponentMaker(_service2.default, _node2.default);
class CheckableTree extends CheckableBaseTree {
  constructor(props) {
    super(props);
    this.selectAll = this.selectAll.bind(this);
    this.cancelSelectAll = this.cancelSelectAll.bind(this);
  }
  initState() {
    CheckableBaseTree.prototype.initState.call(this);
    this.state = this.state || {};
    this.state.checkedIds = this.props.checkedIds || [];
    this.state.checkStrictly = !!this.props.checkStrictly;
  }

  // UNSAFE_componentWillReceiveProps(newProps) {
  //     let changePromise = CheckableBaseTree.prototype.componentWillReceiveProps.call(this, newProps);
  //
  //     Promise.resolve(changePromise).then(() => {
  //         if (!arrayContentEqual(newProps.checkedIds, this.state.checkedIds)) {
  //
  //             this.service.checkNodes(newProps.checkedIds, true);
  //             this.setState({ checkedIds: newProps.checkedIds });
  //         }
  //     });
  // }

  receivePropsMakeChange(newProps) {
    let changePromise = CheckableBaseTree.prototype.receivePropsMakeChange.call(this, newProps);
    return Promise.resolve(changePromise).then(() => {
      if (!(0, _utils.arrayContentEqual)(newProps.checkedIds, this.state.checkedIds)) {
        // this.service.checkNodes(newProps.checkedIds, true);
        // this.setState({ checkedIds: newProps.checkedIds });
        let forceCheckedNodeIds = this.service.forceCheckNodes(this.state.checkedIds, newProps.checkedIds);
        this.setState({
          checkedIds: newProps.checkedIds
        });
      }
    });
  }
  serviceOptions() {
    return {
      selectedId: this.state.selectedId,
      list: this.state.list,
      checkStrictly: this.state.checkStrictly,
      checkedIds: this.state.checkedIds
    };
  }
  bindEvents() {
    CheckableBaseTree.prototype.bindEvents.call(this);
    this.bindEvent('checkedChanged', () => {
      this.triggerCheckChanged();
    });
  }
  triggerCheckChanged() {
    let checkedNodeList = this.service.getCheckedNodeList() || [];
    let checkedIds = checkedNodeList.map(node => node.id);
    this.setState({
      checkedIds: checkedIds
    }, () => {
      this.props.onCheckChanged && typeof this.props.onCheckChanged === 'function' && this.props.onCheckChanged(checkedIds);
    });
  }
  selectAll() {
    console.log('ccccccccc===========', this.state.predicate);
    this.service.toggleCheckAll(true);
  }
  cancelSelectAll() {
    this.service.toggleCheckAll(false);
  }
  renderBulkOperations() {
    // 树形组件 全选/取消全选 的行为 和嵌套数据结构存在冲突， 故而提供显性属性设置 批量操作功能
    return this.props.bulk ? /*#__PURE__*/_react.default.createElement("div", {
      className: "multi-operations-wrap",
      style: {
        paddingTop: this.props.search ? 0 : '8px'
      }
    }, /*#__PURE__*/_react.default.createElement("span", {
      className: "multi-selectall",
      onClick: this.selectAll
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "CHOOSE_ALL")), /*#__PURE__*/_react.default.createElement("span", {
      className: "multi-cancelselectall",
      onClick: this.cancelSelectAll
    }, /*#__PURE__*/_react.default.createElement(_translate.default, null, "CLEAR_ALL"))) : null;
  }
}
exports.CheckableTree = CheckableTree;
var _default = exports.default = Tree;
//# sourceMappingURL=index.js.map