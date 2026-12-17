/* ==========================================================================
   newsletter-form.js: checks the newsletter form in the footer before it
   posts to Mailchimp.
   - The email must look valid and the consent box must be ticked.
   - Errors are shown under each field and linked to it with
     aria-describedby (set in the HTML), so screen readers read them.
   - While the form's action still holds the placeholder URL, nothing is
     sent and a message says the form isn't connected yet.

   Set up: in Mailchimp go to Audience > Signup forms > Embedded forms,
   copy the form's action URL into the action="" of .newsletter-form in
   index.html, and copy the bot-trap field name (b_...) as well.
   ========================================================================== */

const newsletterForm = document.querySelector('.newsletter-form');

// Same simple email check as the contact form
const newsletterEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Shows or clears the error for one field and marks it invalid for
 * assistive technology.
 * @param {HTMLInputElement} field
 * @param {HTMLElement} errorElement - the span that holds the message
 * @param {boolean} isValid
 * @param {string} message
 * @returns {boolean} isValid
 */
function setNewsletterError(field, errorElement, isValid, message) {
   errorElement.textContent = isValid ? '' : message;
   field.classList.toggle('invalid', !isValid);
   field.setAttribute('aria-invalid', String(!isValid));
   return isValid;
}

if (newsletterForm) {
   const email = newsletterForm.elements.EMAIL;
   const consent = newsletterForm.elements.consent;
   const emailError = document.getElementById('newsletter-email-error');
   const consentError = document.getElementById('newsletter-consent-error');
   const status = newsletterForm.querySelector('.newsletter-status');

   newsletterForm.addEventListener('submit', (event) => {
      const emailOk = setNewsletterError(
         email,
         emailError,
         newsletterEmailPattern.test(email.value.trim()),
         'Please enter a valid email address.',
      );
      const consentOk = setNewsletterError(
         consent,
         consentError,
         consent.checked,
         'Please tick the box to agree to receive our emails.',
      );

      // Stop and move focus to the first problem
      if (!emailOk || !consentOk) {
         event.preventDefault();
         (emailOk ? consent : email).focus();
         return;
      }

      // Don't post to the placeholder address
      if (newsletterForm.getAttribute('action').includes('YOUR-ACCOUNT')) {
         event.preventDefault();
         status.textContent =
            'The newsletter is not connected yet. Please email us instead.';
         return;
      }

      status.textContent = 'Thanks! Check the new tab to finish signing up.';
   });
}
