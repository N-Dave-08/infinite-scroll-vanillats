export class GalleryView {
    grid = document.getElementById("gallery-grid");
    sentinel = document.getElementById("sentinel");
    modal = document.getElementById("image-modal");
    modalImg = document.getElementById("modal-img");
    loader = document.getElementById("loader");
    constructor() {
        if (this.modal) {
            this.initModalEvents();
        }
        else {
            console.error("Modal element not found in DOM");
        }
    }
    //   Performance Tip: use a DocumentFragment to batch DOM injections
    renderImages(photos) {
        const fragment = document.createDocumentFragment();
        photos.forEach((photo) => {
            const item = document.createElement("div");
            item.className = "grid-item";
            item.innerHTML = `
      <img src="${photo.thumbnailUrl}"
        data-full="${photo.url}"
        alt=${photo.title}
        loading="lazy">
      `;
            item.onclick = () => this.openModal(photo.url, photo.title);
            fragment.appendChild(item);
        });
        this.grid.appendChild(fragment);
    }
    //   Setup the Intersection Observer
    bindInfiniteScroll(callback) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0]?.isIntersecting) {
                callback();
            }
        }, { rootMargin: "400px" });
        observer.observe(this.sentinel);
    }
    openModal(url, title) {
        this.modalImg.src = url;
        this.modal.classList.remove("hidden");
        // Stop background scrolling
        document.body.style.overflow = "hidden";
    }
    initModalEvents() {
        this.modal.addEventListener("click", () => {
            this.modal.classList.add("hidden");
            document.body.style.overflow = "auto";
        });
    }
    showLoader() {
        this.loader?.classList.remove("hidden");
    }
    hideLoader() {
        this.loader?.classList.add("hidden");
    }
}
//# sourceMappingURL=gallery-view.js.map