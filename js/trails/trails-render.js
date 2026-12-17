/* ==========================================================================
   trails-render.js: builds the trail accordion from trails-data.js.
   Each trail is a <details> element, so it opens and closes with a click,
   Enter or Space without any extra JavaScript. All rows share
   name="trails", so opening one closes the others.
   ========================================================================== */

/**
 * Builds one trail row: a <summary> header (dot, name, difficulty) and a
 * body with the description, who it suits, which bike to hire and a link.
 * @param {object} trail - one item from the trails array
 * @returns {HTMLLIElement}
 */
function createTrail(trail) {
   const item = document.createElement('li');

   const details = document.createElement('details');
   details.className = 'trail';
   details.setAttribute('name', 'trails');
   details.open = Boolean(trail.open);

   const head = document.createElement('summary');
   head.className = 'trail-head';

   // Grade dot: decoration only, the grade name is written next to it
   const dot = document.createElement('span');
   dot.className = 'trail-dot';
   if (trail.color) {
      dot.style.background = trail.color;
   } else {
      dot.classList.add('trail-dot--outline');
   }
   dot.setAttribute('aria-hidden', 'true');

   const name = document.createElement('span');
   name.className = 'trail-name';
   name.textContent = trail.name;

   const type = document.createElement('span');
   type.className = 'trail-type';
   type.textContent = trail.type;

   const body = document.createElement('div');
   body.className = 'trail-body';

   const description = document.createElement('p');
   description.className = 'trail-description';
   description.textContent = trail.description;

   const skill = document.createElement('p');
   skill.className = 'trail-skill';
   skill.textContent = trail.skill;

   const bike = document.createElement('p');
   bike.className = 'trail-bike';
   bike.textContent = trail.bikeType;

   const link = document.createElement('a');
   link.className = 'trail-link text-link';
   link.textContent = 'Hire a bike for it';
   link.href = '#hire';

   head.append(dot, name, type);
   body.append(description, skill, bike, link);
   details.append(head, body);
   item.append(details);
   return item;
}

// Put every trail into the list
const trailList = document.querySelector('.trail-list');

if (trailList) {
   trailList.append(...trails.map(createTrail));
}
