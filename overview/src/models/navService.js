import { ObserverService } from 'xhm-ui';

class NavService extends ObserverService {
  constructor() {
    super();
  }

  changeNav(target) {
    this.triggerEvent('navChanged', target);
  }
}

export default new NavService();
