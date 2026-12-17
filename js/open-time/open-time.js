/* ==========================================================================
   open-time.js: shows "Open now" or "Closed now" in the visit card, makes
   today's row of the opening hours bold, and sets today's hours in the
   hero. Runs on load and then once a minute.
   Hours: Mon to Fri 09:30 to 18:00, Sat and Sun 09:00 to 18:00.
   Note: it uses the visitor's own clock (see the evaluation report, 12.2).
   ========================================================================== */

const openBadge = document.querySelector('.open-now');
const openRows = document.querySelectorAll('.open-times tr');
const openTodayText = document.querySelector('.hero-strip li');

/**
 * Works out whether the shop is open right now and updates the badge,
 * today's row and the hero text.
 */
function updateOpenTime() {
   const now = new Date();
   const day = now.getDay(); // 0 = Sunday, 6 = Saturday
   const minutes = now.getHours() * 60 + now.getMinutes();
   const isWeekend = day === 0 || day === 6;
   const openFrom = isWeekend ? 9 * 60 : 9 * 60 + 30; // 09:00 or 09:30
   const openTo = 18 * 60; // 18:00

   if (minutes >= openFrom && minutes < openTo) {
      openBadge.textContent = 'Open now';
      openBadge.classList.remove('closed');
   } else {
      openBadge.textContent = 'Closed now';
      openBadge.classList.add('closed');
   }

   // Row 0 is Monday to Friday, row 1 is Saturday and Sunday
   openRows[0].classList.toggle('today', !isWeekend);
   openRows[1].classList.toggle('today', isWeekend);

   if (isWeekend) {
      openTodayText.textContent = 'Open today 09:00 – 18:00';
   } else {
      openTodayText.textContent = 'Open today 09:30 – 18:00';
   }
}

if (openBadge && openRows.length === 2 && openTodayText) {
   updateOpenTime();
   setInterval(updateOpenTime, 60000); // every minute
}
