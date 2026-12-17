/* ==========================================================================
   offer-cards-slider.js: the previous / next arrows for the offers row.
   Each click scrolls by one card; an arrow is disabled at either end.
   ========================================================================== */

const sliderRow = document.querySelector('.offer-row');
const prevButton = document.querySelector('.slide-arrow-prev');
const nextButton = document.querySelector('.slide-arrow-next');

/**
 * How far one click scrolls: the width of a card plus the gap after it.
 * @returns {number} distance in pixels (0 if there are no cards)
 */
function getStep() {
   const card = sliderRow.querySelector('.offer-card');
   const gap = parseFloat(getComputedStyle(sliderRow).columnGap) || 0;
   return card ? card.offsetWidth + gap : 0;
}

/**
 * Disables "previous" at the start of the row and "next" at the end.
 * The -1 allows for rounding when the row is scrolled to the very end.
 */
function updateArrows() {
   prevButton.disabled = sliderRow.scrollLeft <= 0;
   nextButton.disabled =
      sliderRow.scrollLeft + sliderRow.clientWidth >= sliderRow.scrollWidth - 1;
}

if (sliderRow && prevButton && nextButton) {
   prevButton.addEventListener('click', () => {
      sliderRow.scrollBy({ left: -getStep(), behavior: 'smooth' });
   });

   nextButton.addEventListener('click', () => {
      sliderRow.scrollBy({ left: getStep(), behavior: 'smooth' });
   });

   // Keep the arrows right after swiping, scrolling or resizing the window
   sliderRow.addEventListener('scroll', updateArrows);
   window.addEventListener('resize', updateArrows);
   updateArrows();
}
