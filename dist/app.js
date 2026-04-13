import { GalleryController } from "./controllers/gallery-controller.js";
import { GalleryModel } from "./models/gallery-model.js";
import { GalleryView } from "./views/gallery-view.js";
// Initialize the triad
const model = new GalleryModel();
const view = new GalleryView();
const app = new GalleryController(model, view);
console.log("Gallery App Initialized 🚀");
//# sourceMappingURL=app.js.map