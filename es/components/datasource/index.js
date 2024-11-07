import ObserverService from './../../core/observerService';
import { ArrToMap } from './../../utils';

// const DATASOURCE_REFRESH = 'DATASOURCE_REFRESH';
// const DATASOURCE_ITEM_UPDATE = 'DATASOURCE_ITEM_UPDATE';
// const DATASOURCE_ITEM_ADD = 'DATASOURCE_ITEM_ADD';
// const DATASOURCE_ITEM_DELETE = 'DATASOURCE_ITEM_DELETE';

export default class DataSource extends ObserverService {
  constructor(dataList, idKey) {
    super();
    this.dataList = dataList;
    this.idKey = idKey || 'id';
  }
  initData() {
    this.dataList = this.dataList || [];
    this.dataMap = ArrToMap(this.dataList, this.idKey);
  }
}
//# sourceMappingURL=index.js.map