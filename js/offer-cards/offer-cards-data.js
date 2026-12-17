/* ==========================================================================
   offer-cards-data.js: the bikes in "This month's offers".

   - Names and prices: the client's offer list.
   - Type and description: from each manufacturer's own product page
     (the page is in "url" or in the comment above the bike).
   - specs: 'confirmed' = read on the manufacturer's page for this model.
            'to-check'  = SAMPLE TEXT: only the closest model was found, or
                          nothing could be confirmed. Check with the client
                          before going live.
   - url: the manufacturer page for the "View on ... website" link. Bikes
     without one get an "Ask about this bike" link to the contact form.
   - image: the recoloured photos may not show the real bike colours (see
     the note under the cards); two bikes have no photo yet.
   ========================================================================== */

const bikes = [
   {
      // Cube info portal, KID 240 (2019), article 223140
      id: 1,
      name: 'Cube Kid 240',
      brand: 'Cube',
      type: 'Kids’ bike, 24-inch wheels',
      price: 360,
      description:
         'Aluminium frame, SR Suntour suspension fork, Shimano twist-shift gears (3 × 7) and V-brakes. Weighs 12.1 kg.',
      image: 'assets/images/offer-photo-coming-soon.svg',
      url: 'https://info.cube.eu/product?a=223140&pt=1&v=diamond&h=en',
      specs: 'confirmed',
   },
   {
      // Closest model on Cannondale's site: Synapse 2 (2023 page, Tiagra).
      // No 2024 page exists, so check the year with the client.
      id: 2,
      name: 'Cannondale Synapse Disc Tiagra (2024)',
      brand: 'Cannondale',
      type: 'Endurance road bike',
      price: 950,
      description:
         'SmartForm C2 alloy frame with a full carbon fork, Shimano Tiagra 2 × 10 gears and hydraulic disc brakes, on 30 mm tyres.',
      image: 'assets/images/desktop/offer-cannondale-synapse-800w.avif',
      url: 'https://www.cannondale.com/en-us/bikes/road/endurance/synapse/synapse-2/2023',
      specs: 'to-check',
   },
   {
      // Cube info portal, ATTAIN RACE tealgrey'n'ice (2025), article 825210
      id: 3,
      name: 'Cube Attain Race Disc (2025)',
      brand: 'Cube',
      type: 'Road bike, comfort geometry',
      price: 1099,
      description:
         'Aluminium frame with a full carbon fork, Shimano Tiagra 2 × 10 gears and hydraulic disc brakes. Weighs 10.2 kg.',
      image: 'assets/images/desktop/offer-cube-attain-race-800w.avif',
      url: 'https://info.cube.eu/product?a=825210&h=en',
      specs: 'confirmed',
   },
   {
      // SAMPLE TEXT. Whyte calls it "Ridgeway Ladies" (V2 2019, V3 2021,
      // V4 2022). The specs are only in PDF spec sheets, not read yet.
      id: 4,
      name: 'Whyte Women’s Ridgeway',
      brand: 'Whyte',
      type: 'Women’s bike',
      price: 625,
      description:
         'Women’s model from Whyte’s Ridgeway range. Specification to be confirmed: ask in store.',
      image: 'assets/images/desktop/offer-whyte-ridgeway-800w.avif',
      url: '',
      specs: 'to-check',
   },
   {
      // SAMPLE TEXT. Trek lists no 2025 Superfly 5. These specs are from the
      // archived 2017 Superfly 5 page (trekbikes.com, model 535938).
      id: 5,
      name: 'Trek Superfly 5 (2025)',
      brand: 'Trek',
      type: 'Cross-country hardtail',
      price: 775,
      description:
         'Aluminium frame, 100 mm RockShox Recon air fork, Shimano Deore and XT 2 × 10 gears and hydraulic disc brakes. Spec to be confirmed.',
      image: 'assets/images/desktop/offer-trek-superfly-5-800w.avif',
      url: '',
      specs: 'to-check',
   },
   {
      // Trek archived page, Superfly 20 (2017-2018), model 541559
      id: 6,
      name: 'Trek Superfly 20',
      brand: 'Trek',
      type: 'Kids’ mountain bike, 20-inch wheels',
      price: 279,
      description:
         'Aluminium frame, rigid alloy fork, Shimano 6-speed twist-shift gears and V-brakes. Weighs 8.16 kg.',
      image: 'assets/images/offer-photo-coming-soon.svg',
      url: 'https://www.trekbikes.com/gb/en_GB/bikes/mountain-bikes/kids-mountain-bikes/superfly-20/p/17163/',
      specs: 'confirmed',
   },
];
