const images = import.meta.glob(
  "../assets/images/png/*.{png,jpg,jpeg,webp,avif}",
  {
    eager: true,
    import: "default",
  }
);

const galleryImages = Object.entries(images)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src], index) => ({
    id: index + 1,
    src,
    title: `Ganesh Roadlines ${index + 1}`,
  }));

export default galleryImages;