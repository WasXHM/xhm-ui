import AnyMap from './anyMap';
import { getDocumentNodeTopZIndex } from './../utils';

class ModalService {
    constructor() {
        this.currentZIndex = getDocumentNodeTopZIndex() || 10;

        this.modalZindexMap = new AnyMap();

        window['modelService'] = this;
    }

    // id 可为任何类型的数据， 数字/字符串/对象(组件实例)/等
    makeZIndex(modalId) {
        // console.log('modalId', modalId)
        if (modalId) {
            let existZIndex = this.modalZindexMap.get(modalId);

            if (existZIndex) {
                return existZIndex;
            }

            let domTopZIndex = getDocumentNodeTopZIndex();
            // this.currentZIndex = Math.max(domTopZIndex, this.currentZIndex);

            this.currentZIndex = domTopZIndex || this.currentZIndex;

            existZIndex = this.currentZIndex += 1;
            this.modalZindexMap.set(modalId, existZIndex);

            return existZIndex;
        }

        return (this.currentZIndex += 1);
    }

    clearIndex(modalId) {
        if (modalId) {
            this.modalZindexMap.set(modalId, null);
        }
    }
}

export default new ModalService();
