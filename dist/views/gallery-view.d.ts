import { Photo } from "../types/index.js";
export declare class GalleryView {
    private grid;
    private sentinel;
    private modal;
    private modalImg;
    private loader;
    constructor();
    renderImages(photos: Photo[]): void;
    bindInfiniteScroll(callback: Function): void;
    private openModal;
    private initModalEvents;
    showLoader(): void;
    hideLoader(): void;
}
//# sourceMappingURL=gallery-view.d.ts.map