export class GalleryController {
    model;
    view;
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.init();
        this.setupEventListeners();
    }
    async init() {
        // Initial data fetch
        await this.loadMorePhotos();
        // Link the View's scroll trigger to the Controller's logic
        // this.view.bindInfiniteScroll(() => this.loadMorePhotos());
        this.view.bindInfiniteScroll(() => this.handleLoadMore());
    }
    async loadMorePhotos() {
        const newPhotos = await this.model.fetchPhotos();
        if (newPhotos.length > 0) {
            this.view.renderImages(newPhotos);
        }
    }
    setupEventListeners() {
        // Keyboard Navigation for the Modal
        window.addEventListener("keydown", (e) => {
            const modal = document.getElementById("image-modal");
            if (modal?.classList.contains("hidden"))
                return;
            if (e.key === "Escape") {
                // We can call a method on the view to close it
                document.querySelector(".modal-close").click();
            }
            //   this could be extended to handle ArrowLeft/ArrowRight by asking the Model for the next/prev image index.
        });
    }
    async handleLoadMore() {
        // 1. Tell the view to show the loading text
        this.view.showLoader();
        // 2. Fetch data (which now takes 1.5 seconds)
        const newData = await this.model.fetchPhotos();
        // 3. Hide the loading text and render
        this.view.hideLoader();
        this.view.renderImages(newData);
    }
}
//# sourceMappingURL=gallery-controller.js.map