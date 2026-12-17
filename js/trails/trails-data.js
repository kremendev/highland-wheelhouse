/* ==========================================================================
   trails-data.js: the graded trails shown in "Trails for every ride".
   color: a CSS colour token for the grade dot; trails without one get an
   outline dot. open: true opens that row when the page loads.
   ========================================================================== */

const trails = [
   {
      id: 1,
      name: 'Green',
      color: 'var(--color-grade-green)',
      type: 'Easy',
      description:
         'Wide, smooth trails with gentle climbs and descents. Small rollers and berms add some fun, and any rocks or potholes are easy to ride around.',
      skill: 'Good for: beginners, families and first rides off-road.',
      bikeType:
         'Hire bike: any of our bikes, including junior hardtails and tagalongs.',
      open: true,
   },
   {
      id: 2,
      name: 'Blue',
      color: 'var(--color-grade-blue)',
      type: 'Moderate',
      description:
         'Moderate climbs and descents on a changing surface, with tree roots, small rock steps, berms and small jumps you can roll over at a steady speed.',
      skill: 'Good for: riders with basic off-road skills and reasonable fitness.',
      bikeType: 'Hire bike: an adult or junior hardtail.',
   },
   {
      id: 3,
      name: 'Red',
      color: 'var(--color-grade-red)',
      type: 'Difficult',
      description:
         'Steep climbs and technical descents with large rocks, roots, drop-offs, and bigger jumps and berms. The surface changes a lot, so expect to work for it.',
      skill: 'Good for: confident mountain bikers with good bike handling and fitness.',
      bikeType: 'Hire bike: an adult hardtail or a full-suspension trail bike.',
   },
   {
      id: 4,
      name: 'Black',
      type: 'Severe',
      description:
         'Long, steep climbs and fast descents with big jumps, drop-offs and features you can’t ride around. The surface changes quickly, and mistakes are costly.',
      skill: 'Good for: expert riders who are fit and fully committed.',
      bikeType:
         'Hire bike: a full-suspension trail bike. Ask us about our top-end demo models.',
   },
   {
      id: 5,
      name: 'Free-ride area',
      type: 'All levels',
      description:
         'Jump lines, drops and berms graded from easy to expert, all in one place. Start on the smaller lines and step up once you’re landing them cleanly.',
      skill: 'Good for: anyone who wants to practise jumps and drops, from first hops to big air.',
      bikeType:
         'Hire bike: a hardtail for the smaller lines, full suspension for the big ones. A full-face helmet and pads are a good idea on the bigger lines.',
   },
   {
      id: 6,
      name: 'Fort Invers',
      type: 'Nearby',
      description:
         'Famous downhill and cross-country trails, a short hop from the shop. The downhill runs are for experts on full-suspension bikes; the cross-country trails suit a wider range of riders.',
      skill: 'Good for: a second day of riding, or anyone chasing longer descents.',
      bikeType:
         'Hire bike: ask us about routes and current trail conditions, and we’ll match you to the right bike.',
   },
];
