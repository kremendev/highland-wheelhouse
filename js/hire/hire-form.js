/* ==========================================================================
   hire-form.js: the "Plan your hire" card. Picking a bike or a time
   updates the price; "Reserve this bike" copies the choice into the
   contact form's message box.
   ========================================================================== */

// Hire prices in pounds from the client's price list.
// Keys must match the button labels exactly.
const hirePrices = {
   'Adult hardtail MTB': { '4 hours': 20, 'Full day': 30 },
   'Adult road bike': { '4 hours': 18, 'Full day': 25 },
   'Junior hardtail': { '4 hours': 18, 'Full day': 25 },
};

const bikeButtons = document.querySelectorAll('.hire-choice-bike button');
const timeButtons = document.querySelectorAll('.hire-time-toggle button');
const priceText = document.querySelector('.hire-price h2');
const priceDescription = document.querySelector('.hire-price p');
const reserveButton = document.querySelector('.hire-form-container .button-main');
const messageField = document.querySelector('.contact-form textarea');

/**
 * Reads the selected bike and time and shows the matching price.
 */
function updatePrice() {
   const bike = document
      .querySelector('.hire-choice-bike .active')
      .textContent.trim();
   const time = document
      .querySelector('.hire-time-toggle .active')
      .textContent.trim();
   const timeText = time === 'Full day' ? 'a full day' : '4 hours';

   priceText.textContent = '£' + hirePrices[bike][time];
   priceDescription.textContent =
      bike + ' for ' + timeText + '. Collect from 09:30, back by 5pm.';
}

/**
 * Marks the clicked button as selected within its group (.active for the
 * look, aria-pressed for screen readers), then updates the price.
 * @param {NodeListOf<HTMLButtonElement>} buttons - the group
 * @param {HTMLButtonElement} clickedButton - the button that was clicked
 */
function selectButton(buttons, clickedButton) {
   buttons.forEach((button) => {
      button.classList.remove('active');
      button.setAttribute('aria-pressed', 'false');
   });
   clickedButton.classList.add('active');
   clickedButton.setAttribute('aria-pressed', 'true');
   updatePrice();
}

if (priceText && priceDescription) {
   bikeButtons.forEach((button) => {
      button.addEventListener('click', () => selectButton(bikeButtons, button));
   });

   timeButtons.forEach((button) => {
      button.addEventListener('click', () => selectButton(timeButtons, button));
   });
}

// "Reserve this bike" also has .open-contact, so contact-modal.js opens the
// dialog; this fills in the message first.
if (reserveButton && messageField) {
   reserveButton.addEventListener('click', () => {
      messageField.value =
         'Hi, I would like to reserve: ' +
         priceDescription.textContent +
         ' Price: ' +
         priceText.textContent;
   });
}
