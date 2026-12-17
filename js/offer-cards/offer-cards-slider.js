/* ==========================================================================
   offer-cards-slider.js: the previous / next arrows for the offers row.
   Each click scrolls by one card; an arrow is disabled at either end.
   A card whose link gets keyboard focus scrolls fully into view.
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

   // Keyboard focus: if the card with the focused link is cut off at the
   // edge of the row, scroll it to the start of the row. The browser's own
   // scroll is pulled back by the snapping, so the link stayed out of sight.
   // Only for keyboard focus (:focus-visible): a clicked link must not move
   // under the mouse.
   sliderRow.addEventListener('focusin', (event) => {
      const card = event.target.closest('.offer-card');
      if (!card || !event.target.matches(':focus-visible')) return;

      const row = sliderRow.getBoundingClientRect();
      const box = card.getBoundingClientRect();
      if (box.left < row.left || box.right > row.right) {
         card.scrollIntoView({ block: 'nearest', inline: 'start' });
      }
   });

   // Keep the arrows right after swiping, scrolling or resizing the window
   sliderRow.addEventListener('scroll', updateArrows);
   window.addEventListener('resize', updateArrows);
   updateArrows();
}
