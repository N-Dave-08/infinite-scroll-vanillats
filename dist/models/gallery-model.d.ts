import { Photo } from "../types/index.js";
export declare class GalleryModel {
    private photos;
    private page;
    private readonly limit;
    private isLoading;
    private readonly baseUrl;
    private delay;
    fetchPhotos(): Promise<Photo[]>;
    getPhotos(): Photo[];
    getPhotoById(id: number): Photo | undefined;
}
//# sourceMappingURL=gallery-model.d.ts.map