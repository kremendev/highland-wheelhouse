/* ==========================================================================
   offer-cards-render.js: builds one card per bike from offer-cards-data.js
   and puts them in the offers row. Uses textContent, never innerHTML, so
   the data can't inject HTML into the page.
   ========================================================================== */

// Formats a number as pounds, e.g. 1099 -> "£1,099.00"
const gbp = new Intl.NumberFormat('en-GB', {
   style: 'currency',
   currency: 'GBP',
});

/**
 * Builds the link at the bottom of a card.
 * With a manufacturer page: "View on the Cube website".
 * Without one: "Ask about this bike", which opens the contact dialog
 * (contact-modal.js listens for clicks on .open-contact).
 * @param {object} bike - one item from the bikes array
 * @returns {HTMLAnchorElement}
 */
function createCardLink(bike) {
   const link = document.createElement('a');
   link.className = 'offer-card-link text-link';

   if (bike.url) {
      link.href = bike.url;
      link.textContent = 'View on the ' + bike.brand + ' website';
   } else {
      link.href = '#contact';
      link.classList.add('open-contact');
      link.textContent = 'Ask about this bike';
   }

   return link;
}

/**
 * Builds one offer card: photo with price, type, name, description, link.
 * @param {object} bike - one item from the bikes array
 * @returns {HTMLDivElement}
 */
function createCard(bike) {
   const card = document.createElement('div');
   card.className = 'offer-card';

   const photo = document.createElement('div');
   photo.className = 'offer-card-photo';

   const img = document.createElement('img');
   img.src = bike.image;
   // The placeholder picture says "Photo coming soon", so its alt text does too
   img.alt = bike.image.includes('coming-soon') ? 'Photo coming soon' : bike.name;

   const price = document.createElement('span');
   price.className = 'offer-card-price';
   price.textContent = gbp.format(bike.price);

   const type = document.createElement('p');
   type.className = 'offer-card-type';
   type.textContent = bike.type;

   const title = document.createElement('h3');
   title.className = 'offer-card-title';
   title.textContent = bike.name;

   const description = document.createElement('p');
   description.className = 'offer-card-description';
   description.textContent = bike.description;

   photo.append(img, price);
   card.append(photo, type, title, description, createCardLink(bike));
   return card;
}

// Put every card into the offers row
const offerRow = document.querySelector('.offer-row');

if (offerRow) {
   offerRow.append(...bikes.map(createCard));
}
