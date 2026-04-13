import { Photo } from "../types/index.js";

export class GalleryModel {
  private photos: Photo[] = [];
  private page: number = 1;
  //   Image per "chunk"
  private readonly limit: number = 12;
  private isLoading: boolean = false;

  private readonly baseUrl: string = "https://picsum.photos/v2/list"; // Use Picsum or Unsplash
  // Picsum is great because it returns an array similar to JSONPlaceholder

  private delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async fetchPhotos(): Promise<Photo[]> {
    if (this.isLoading) return [];
    this.isLoading = true;

    // --- ARTIFICIAL DELAY ---
    // Wait for 1.5 seconds so you can see the loader
    await this.delay(1500);

    try {
      // Fetching from Picsum Photos (A great Unsplash-based alternative for testing)
      const response = await fetch(
        `${this.baseUrl}?page=${this.page}&limit=${this.limit}`,
      );
      const data = await response.json();

      // Map the data to fit our Photo interface
      const newPhotos: Photo[] = data.map((item: any) => ({
        id: item.id,
        title: `Photo by ${item.author}`,
        url: item.download_url, // High res for modal
        thumbnailUrl: `https://picsum.photos/id/${item.id}/400/600`, // Random sizes for masonry effect
      }));

      this.photos = [...this.photos, ...newPhotos];
      this.page++;
      return newPhotos;
    } catch (error) {
      console.error("Fetch error:", error);
      return [];
    } finally {
      this.isLoading = false;
    }
  }

  getPhotos(): Photo[] {
    return this.photos;
  }

  getPhotoById(id: number): Photo | undefined {
    return this.photos.find((p) => p.id === id);
  }
}
