/* ==========================================================================
   contact-modal.js: opens and closes the "Contact us" dialog, checks the
   form and shows the result inside the dialog.
   Any element with the class .open-contact opens the dialog.
   Note: the form is not connected to a form service yet, so messages are
   not sent anywhere (see the evaluation report, area 7).
   ========================================================================== */

const contactModal = document.querySelector('.contact-modal');
const contactForm = document.querySelector('.contact-form');
const closeButton = document.querySelector('.contact-close');
const contactLinks = document.querySelectorAll('.open-contact');
const contactStatus = document.querySelector('.contact-status');

// Simple checks: something@something.something, and at least 10 digits or spaces
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9 ]{10,}$/;

/**
 * Shows or clears the error message for one field.
 * The message goes in the .form-error span inside the field's label.
 * @param {HTMLInputElement|HTMLTextAreaElement} field
 * @param {boolean} isValid - result of the check for this field
 * @param {string} message - text to show when the check fails
 * @returns {boolean} isValid, so the results can be combined
 */
function checkField(field, isValid, message) {
   const error = field.parentElement.querySelector('.form-error');

   if (isValid) {
      error.textContent = '';
      field.classList.remove('invalid');
   } else {
      error.textContent = message;
      field.classList.add('invalid');
   }

   return isValid;
}

/**
 * Checks every field. Phone is optional, but must look valid if filled in.
 * @returns {boolean} true when the whole form is valid
 */
function validateForm() {
   const name = contactForm.elements.name;
   const phone = contactForm.elements.phone;
   const email = contactForm.elements.email;
   const message = contactForm.elements.message;

   const nameOk = checkField(
      name,
      name.value.trim().length >= 2,
      'Please enter your name.',
   );
   const phoneOk = checkField(
      phone,
      phone.value.trim() === '' || phonePattern.test(phone.value.trim()),
      'Please enter a valid phone number.',
   );
   const emailOk = checkField(
      email,
      emailPattern.test(email.value.trim()),
      'Please enter a valid email address.',
   );
   const messageOk = checkField(
      message,
      message.value.trim().length >= 10,
      'Please write at least 10 characters.',
   );

   return nameOk && phoneOk && emailOk && messageOk;
}

/**
 * Removes all error messages and red borders, so the dialog opens clean.
 */
function clearErrors() {
   contactForm.querySelectorAll('.form-error').forEach((error) => {
      error.textContent = '';
   });
   contactForm.querySelectorAll('.invalid').forEach((field) => {
      field.classList.remove('invalid');
   });
}

if (contactModal && contactForm && closeButton && contactStatus) {
   // Every "Contact us" link or button opens the dialog instead of jumping
   contactLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
         event.preventDefault();
         clearErrors();
         contactStatus.textContent = '';
         contactModal.showModal();
      });
   });

   closeButton.addEventListener('click', () => {
      contactModal.close();
   });

   // Keep the dialog open on submit (method="dialog" would close it), so
   // it can show either the errors or the result
   contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      contactStatus.textContent = '';

      if (!validateForm()) {
         contactForm.querySelector('.invalid').focus();
         return;
      }

      // No form service is connected yet, so say so plainly instead of
      // telling the visitor the message was sent
      contactStatus.textContent =
         'This form isn’t connected yet, so nothing was sent. Please email hello@highlandwheelhouse.co.uk or call 01999721 724 522.';
      contactForm.reset();
   });

   // Links from other pages (index.html#contact) open the dialog on arrival
   if (location.hash === '#contact') {
      contactModal.showModal();
   }
}
