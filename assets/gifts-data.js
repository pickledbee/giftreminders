/* =========================================================
   GIFT IDEAS LIST - add, remove or edit ideas here.

   icon    = emoji shown on the card
   q       = what to search for on Amazon
   ages    = [youngest, oldest]
   rel     = who it fits best (empty [] = anyone)
   words   = interests that make it a strong match
   budget  = which budgets it fits
   hol     = holidays it is great for (optional)
   ========================================================= */

const GIFTS = [
  // Kids
  { icon: '🧱', title: 'LEGO building set', desc: 'Hours of building, then it lives on the shelf.', q: 'LEGO sets', ages: [5, 14], rel: ['Child', 'Grandchild', 'Niece/Nephew', 'Sibling'], words: ['lego', 'building', 'build', 'blocks', 'star wars', 'minecraft'], budget: ['$25-$50', '$50-$100', '$100+'], hol: ['christmas'] },
  { icon: '🦖', title: 'Dinosaur dig kit', desc: 'Chip, brush and dig out real-looking fossils.', q: 'dinosaur dig kit for kids', ages: [4, 10], rel: ['Child', 'Grandchild', 'Niece/Nephew'], words: ['dinosaur', 'dinosaurs', 'science', 'dig', 'fossils'], budget: ['Under $25', '$25-$50'] },
  { icon: '🔬', title: 'Science experiment kit', desc: 'Safe experiments that feel like magic.', q: 'science experiment kit for kids', ages: [6, 13], rel: ['Child', 'Grandchild', 'Niece/Nephew'], words: ['science', 'experiments', 'stem', 'chemistry', 'space'], budget: ['Under $25', '$25-$50'] },
  { icon: '🎨', title: 'Art supply set', desc: 'Markers, pencils and paints in one carry case.', q: 'kids art supply set', ages: [4, 14], rel: ['Child', 'Grandchild', 'Niece/Nephew'], words: ['art', 'drawing', 'painting', 'crafts', 'coloring'], budget: ['Under $25', '$25-$50'] },
  { icon: '⚽', title: 'Sports gear', desc: 'A good ball and gear for their favorite sport.', q: 'kids sports gift', ages: [5, 16], rel: ['Child', 'Grandchild', 'Niece/Nephew', 'Sibling'], words: ['soccer', 'basketball', 'football', 'baseball', 'sports', 'hockey'], budget: ['Under $25', '$25-$50'] },
  { icon: '🤖', title: 'Coding robot', desc: 'Learn to code by making a robot move.', q: 'coding robot for kids', ages: [7, 14], rel: ['Child', 'Grandchild', 'Niece/Nephew'], words: ['robots', 'coding', 'tech', 'stem', 'computers'], budget: ['$50-$100', '$100+'], hol: ['christmas'] },
  { icon: '📚', title: 'Book box set', desc: 'A whole series to binge, no screen needed.', q: 'book box set for kids', ages: [6, 16], rel: ['Child', 'Grandchild', 'Niece/Nephew'], words: ['reading', 'books', 'stories', 'harry potter'], budget: ['$25-$50', '$50-$100'] },
  { icon: '🧸', title: 'Plush animal', desc: 'Soft, cuddly and easy to love.', q: 'plush stuffed animal', ages: [0, 8], rel: ['Child', 'Grandchild', 'Niece/Nephew'], words: ['animals', 'stuffed animals', 'cuddly', 'bunny'], budget: ['Under $25'], hol: ['easter', 'valentines'] },
  { icon: '🚂', title: 'Toddler learning toy', desc: 'Bright, sturdy and made for little hands.', q: 'toddler learning toys', ages: [1, 4], rel: ['Child', 'Grandchild', 'Niece/Nephew'], words: ['trains', 'cars', 'toddler', 'learning'], budget: ['Under $25', '$25-$50'] },
  { icon: '🍼', title: 'Baby keepsake', desc: 'First-year memory book or a soft activity mat.', q: 'baby first year gifts', ages: [0, 1], rel: ['Child', 'Grandchild', 'Niece/Nephew'], words: ['baby', 'newborn'], budget: ['Under $25', '$25-$50'] },
  { icon: '🐣', title: 'Easter basket fillers', desc: 'Small toys, books and treats that fit a basket.', q: 'easter basket stuffers for kids', ages: [1, 12], rel: ['Child', 'Grandchild', 'Niece/Nephew'], words: ['easter', 'candy', 'bunny'], budget: ['Under $25', '$25-$50'], hol: ['easter'] },
  { icon: '🧦', title: 'Stocking stuffers', desc: 'Little surprises for Christmas morning.', q: 'stocking stuffers for kids', ages: [3, 14], rel: ['Child', 'Grandchild', 'Niece/Nephew'], words: ['christmas', 'small gifts', 'candy'], budget: ['Under $25'], hol: ['christmas'] },

  // Gaming
  { icon: '🕹️', title: 'PlayStation games', desc: 'New and favorite games for PS5 and PS4.', q: 'PS5 games', ages: [7, 60], rel: [], words: ['playstation', 'ps5', 'ps4', 'gaming', 'video games'], budget: ['$25-$50', '$50-$100'], hol: ['christmas'] },
  { icon: '🎮', title: 'PS5 controller', desc: 'An extra DualSense controller, so friends can play too.', q: 'PS5 DualSense controller', ages: [7, 60], rel: [], words: ['playstation', 'ps5', 'gaming', 'video games'], budget: ['$50-$100'], hol: ['christmas'] },
  { icon: '💳', title: 'PlayStation Store gift card', desc: 'Lets them pick their own games and add-ons.', q: 'PlayStation Store gift card', ages: [9, 60], rel: [], words: ['playstation', 'ps5', 'ps4', 'gaming', 'video games', 'gift card'], budget: ['Under $25', '$25-$50', '$50-$100'], hol: ['christmas'] },
  { icon: '🍄', title: 'Nintendo Switch games', desc: 'Family-friendly games for the Switch.', q: 'Nintendo Switch games', ages: [5, 60], rel: [], words: ['nintendo', 'switch', 'mario', 'pokemon', 'zelda', 'gaming', 'video games'], budget: ['$25-$50', '$50-$100'], hol: ['christmas'] },
  { icon: '🟩', title: 'Xbox games and gear', desc: 'Games, controllers and Game Pass cards.', q: 'Xbox Series X games', ages: [7, 60], rel: [], words: ['xbox', 'gaming', 'video games', 'halo'], budget: ['$25-$50', '$50-$100'], hol: ['christmas'] },

  // Teens and anyone
  { icon: '🧩', title: 'Family board game', desc: 'Something the whole house can play together.', q: 'family board games', ages: [6, 99], rel: [], words: ['games', 'board games', 'puzzles', 'family'], budget: ['Under $25', '$25-$50'], hol: ['christmas'] },
  { icon: '🎧', title: 'Wireless headphones', desc: 'For music, games and long car rides.', q: 'wireless headphones', ages: [10, 70], rel: [], words: ['music', 'gaming', 'tech', 'podcasts'], budget: ['$25-$50', '$50-$100', '$100+'], hol: ['christmas'] },
  { icon: '🎮', title: 'Video game accessories', desc: 'Controller, headset or charging dock.', q: 'gaming accessories', ages: [9, 45], rel: ['Child', 'Sibling', 'Spouse/Partner', 'Friend', 'Niece/Nephew'], words: ['gaming', 'video games', 'nintendo', 'xbox', 'playstation', 'ps5', 'minecraft', 'fortnite'], budget: ['$25-$50', '$50-$100'], hol: ['christmas'] },
  { icon: '📷', title: 'Instant camera', desc: 'Print photos on the spot. Always a hit.', q: 'instant camera', ages: [10, 60], rel: [], words: ['photography', 'photos', 'camera', 'art'], budget: ['$50-$100'], hol: ['christmas'] },
  { icon: '🎻', title: 'Music gear', desc: 'Music stand, metronome or a beginner instrument.', q: 'music gifts for musicians', ages: [7, 99], rel: [], words: ['music', 'violin', 'piano', 'guitar', 'band', 'singing'], budget: ['Under $25', '$25-$50', '$50-$100'] },
  { icon: '🏃', title: 'Fitness tracker', desc: 'Counts steps, sleep and workouts.', q: 'fitness tracker', ages: [12, 99], rel: [], words: ['running', 'fitness', 'gym', 'walking', 'health'], budget: ['$50-$100', '$100+'] },
  { icon: '⛺', title: 'Camping essentials', desc: 'Lantern, hammock or a camp cooking kit.', q: 'camping gifts', ages: [10, 99], rel: [], words: ['camping', 'hiking', 'outdoors', 'nature'], budget: ['$25-$50', '$50-$100'] },
  { icon: '📖', title: 'Kindle e-reader', desc: 'A whole library in one small device.', q: 'kindle e-reader', ages: [10, 99], rel: [], words: ['reading', 'books', 'novels'], budget: ['$100+'], hol: ['christmas', 'mothersday'] },
  { icon: '🍫', title: 'Gourmet treat box', desc: 'Chocolate, snacks or a tasting sampler.', q: 'gourmet snack gift box', ages: [10, 110], rel: [], words: ['chocolate', 'snacks', 'food', 'candy', 'sweets'], budget: ['Under $25', '$25-$50'], hol: ['valentines', 'christmas'] },

  // Adults
  { icon: '☕', title: 'Coffee lover set', desc: 'Good beans, a nice mug or a pour-over kit.', q: 'coffee lover gift set', ages: [18, 99], rel: ['Mom', 'Dad', 'Spouse/Partner', 'Grandparent', 'Friend', 'Teacher', 'Coworker'], words: ['coffee', 'tea', 'mornings'], budget: ['Under $25', '$25-$50'], hol: ['mothersday', 'fathersday'] },
  { icon: '🍳', title: 'Kitchen upgrade', desc: 'A tool they would never buy for themselves.', q: 'kitchen gadgets gift', ages: [18, 99], rel: ['Mom', 'Dad', 'Spouse/Partner', 'Grandparent', 'Friend'], words: ['cooking', 'baking', 'kitchen', 'food'], budget: ['$25-$50', '$50-$100', '$100+'], hol: ['mothersday'] },
  { icon: '🔥', title: 'Grilling set', desc: 'Tools, rubs and a meat thermometer.', q: 'grilling gift set', ages: [18, 99], rel: ['Dad', 'Spouse/Partner', 'Grandparent', 'Friend'], words: ['grilling', 'bbq', 'cooking', 'smoking'], budget: ['$25-$50', '$50-$100'], hol: ['fathersday'] },
  { icon: '🌱', title: 'Garden kit', desc: 'Seeds, tools and a fresh start.', q: 'gardening gift set', ages: [16, 99], rel: ['Mom', 'Dad', 'Grandparent', 'Friend', 'Teacher'], words: ['gardening', 'plants', 'flowers', 'outdoors'], budget: ['Under $25', '$25-$50'], hol: ['mothersday'] },
  { icon: '🕯️', title: 'Cozy night in', desc: 'Candle, soft blanket and slippers.', q: 'cozy gift basket for women', ages: [16, 99], rel: ['Mom', 'Spouse/Partner', 'Grandparent', 'Friend', 'Sibling'], words: ['relaxing', 'cozy', 'reading', 'self care'], budget: ['$25-$50', '$50-$100'], hol: ['mothersday', 'christmas'] },
  { icon: '💆', title: 'Spa day at home', desc: 'Bath set, massager or a weighted blanket.', q: 'spa gift set', ages: [16, 99], rel: ['Mom', 'Spouse/Partner', 'Sibling', 'Friend'], words: ['spa', 'self care', 'relaxing', 'bath'], budget: ['$25-$50', '$50-$100'], hol: ['mothersday', 'valentines'] },
  { icon: '🎣', title: 'Fishing gear', desc: 'Tackle box, lures or a new rod.', q: 'fishing gifts for men', ages: [12, 99], rel: ['Dad', 'Grandparent', 'Spouse/Partner', 'Child', 'Friend'], words: ['fishing', 'outdoors', 'lake', 'ice fishing'], budget: ['$25-$50', '$50-$100'], hol: ['fathersday'] },
  { icon: '🦌', title: 'Hunting gear', desc: 'Hand warmers, a headlamp or a good knife.', q: 'hunting gifts', ages: [14, 99], rel: ['Dad', 'Grandparent', 'Spouse/Partner', 'Friend'], words: ['hunting', 'deer', 'outdoors'], budget: ['$25-$50', '$50-$100', '$100+'], hol: ['fathersday', 'christmas'] },
  { icon: '🛠️', title: 'Tool upgrade', desc: 'A multitool or a gadget for the garage.', q: 'tool gifts for men', ages: [18, 99], rel: ['Dad', 'Grandparent', 'Spouse/Partner'], words: ['tools', 'diy', 'woodworking', 'fixing', 'building', 'cars'], budget: ['$25-$50', '$50-$100', '$100+'], hol: ['fathersday'] },
  { icon: '🧘', title: 'Yoga starter set', desc: 'Mat, blocks and a strap.', q: 'yoga starter kit', ages: [14, 99], rel: [], words: ['yoga', 'fitness', 'stretching', 'pilates'], budget: ['$25-$50'] },
  { icon: '🧶', title: 'Craft kit', desc: 'Knitting, embroidery or paint-by-number.', q: 'adult craft kit', ages: [14, 99], rel: ['Mom', 'Grandparent', 'Sibling', 'Friend'], words: ['crafts', 'knitting', 'sewing', 'painting', 'art'], budget: ['Under $25', '$25-$50'] },
  { icon: '🖼️', title: 'Digital photo frame', desc: 'Load it with family photos from your phone.', q: 'digital picture frame wifi', ages: [30, 110], rel: ['Grandparent', 'Mom', 'Dad'], words: ['family', 'photos', 'grandkids'], budget: ['$50-$100', '$100+'], hol: ['mothersday', 'fathersday', 'christmas'] },
  { icon: '🧩', title: 'Large jigsaw puzzle', desc: '1,000 pieces of calm.', q: '1000 piece jigsaw puzzle', ages: [12, 110], rel: ['Grandparent', 'Mom', 'Dad', 'Friend'], words: ['puzzles', 'games', 'relaxing'], budget: ['Under $25'] },
  { icon: '💍', title: 'Keepsake jewelry', desc: 'Engraved necklace, bracelet or watch.', q: 'engraved anniversary jewelry', ages: [18, 110], rel: ['Spouse/Partner', 'Mom'], words: ['jewelry', 'anniversary', 'romantic'], budget: ['$25-$50', '$50-$100', '$100+'], hol: ['valentines', 'mothersday'] },
  { icon: '🥂', title: 'Date night kit', desc: 'Games, questions and ideas for two.', q: 'date night gifts for couples', ages: [18, 110], rel: ['Spouse/Partner'], words: ['anniversary', 'romantic', 'couples', 'date night'], budget: ['Under $25', '$25-$50'], hol: ['valentines'] },
  { icon: '🌹', title: 'Valentine gift for her', desc: 'Flowers that last, chocolates or a keepsake.', q: 'valentines day gifts for her', ages: [16, 110], rel: ['Spouse/Partner'], words: ['romantic', 'flowers', 'valentine'], budget: ['$25-$50', '$50-$100'], hol: ['valentines'] },
  { icon: '🍎', title: 'Teacher thank-you', desc: 'A nice mug, tumbler or desk plant.', q: 'teacher appreciation gifts', ages: [20, 99], rel: ['Teacher'], words: ['teacher', 'school', 'coffee'], budget: ['Under $25'], hol: ['christmas'] },
  { icon: '💼', title: 'Desk upgrade', desc: 'Desk organizer, phone stand or a good pen.', q: 'office desk gifts', ages: [18, 99], rel: ['Coworker', 'Friend', 'Dad', 'Spouse/Partner'], words: ['office', 'work', 'tech', 'desk'], budget: ['Under $25', '$25-$50'] },
  { icon: '🎁', title: 'Amazon gift card', desc: 'Always fits, arrives instantly by email.', q: 'amazon gift card', ages: [10, 110], rel: [], words: ['gift card', 'anything', 'last minute'], budget: ['Under $25', '$25-$50', '$50-$100', '$100+'] }
];

const HOLIDAY_INFO = {
  christmas: { name: 'Christmas', icon: '🎄', rel: '' },
  valentines: { name: "Valentine's Day", icon: '💝', rel: 'Spouse/Partner' },
  easter: { name: 'Easter', icon: '🐣', rel: 'Child' },
  mothersday: { name: "Mother's Day", icon: '💐', rel: 'Mom' },
  fathersday: { name: "Father's Day", icon: '👔', rel: 'Dad' }
};
