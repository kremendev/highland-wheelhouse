/* ==========================================================================
   trails-gallery.js: the "Green to Black trails" tile opens the Lightbox3
   gallery (the hidden links in #trails-gallery) at the first picture.
   Lightbox3 is loaded from libs/lightbox3 before this file.
   ========================================================================== */

const galleryTile = document.querySelector('.open-gallery');

if (galleryTile && window.Lightbox3) {
   galleryTile.addEventListener('click', (event) => {
      event.preventDefault(); // stay on the page instead of jumping to #trails-gallery
      Lightbox3.Lightbox.instance.open('trails', 0); // gallery name, first picture
   });
}
