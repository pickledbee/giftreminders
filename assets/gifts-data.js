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

  // Personalized gifts (these open Zazzle, where you add a name or photo)
  { store: 'zazzle', icon: '☕', title: 'Personalized name mug', desc: 'Their name or a photo on a mug they will use every day.', q: 'personalized name mug', ages: [8, 110], rel: [], words: ['coffee', 'tea', 'personalized', 'custom', 'name', 'mug'], budget: ['Under $25', '$25-$50'], hol: ['christmas', 'mothersday', 'fathersday'] },
  { store: 'zazzle', icon: '🎄', title: 'Custom photo ornament', desc: 'This year\'s favorite photo, hung on the tree every year after.', q: 'custom photo ornament', ages: [0, 110], rel: [], words: ['christmas', 'photos', 'family', 'baby', 'personalized', 'ornament'], budget: ['Under $25'], hol: ['christmas'] },
  { store: 'zazzle', icon: '🛋️', title: 'Family photo blanket', desc: 'A soft throw printed with family pictures. Grandparents love these.', q: 'photo blanket', ages: [20, 110], rel: ['Grandparent', 'Mom', 'Dad', 'Spouse/Partner'], words: ['family', 'photos', 'grandkids', 'cozy', 'personalized'], budget: ['$50-$100', '$100+'], hol: ['christmas', 'mothersday'] },
  { store: 'zazzle', icon: '🧩', title: 'Custom photo puzzle', desc: 'Turn a favorite picture into a puzzle to put together.', q: 'custom photo puzzle', ages: [5, 110], rel: [], words: ['puzzles', 'photos', 'family', 'games', 'personalized'], budget: ['Under $25', '$25-$50'], hol: ['christmas'] },
  { store: 'zazzle', icon: '👕', title: 'Shirt with their name', desc: 'A custom shirt with their name, team or favorite saying.', q: 'personalized name shirt', ages: [2, 99], rel: ['Child', 'Grandchild', 'Niece/Nephew', 'Sibling', 'Friend'], words: ['clothes', 'shirt', 'sports', 'team', 'personalized', 'name'], budget: ['Under $25', '$25-$50'] },
  { store: 'zazzle', icon: '🏡', title: 'Family name sign', desc: 'A custom sign with the family name and year they started.', q: 'personalized family name sign', ages: [20, 110], rel: ['Spouse/Partner', 'Mom', 'Dad', 'Grandparent', 'Friend'], words: ['home', 'decor', 'family', 'wedding', 'anniversary', 'housewarming', 'personalized'], budget: ['$25-$50', '$50-$100'], hol: ['christmas'] },
  { store: 'zazzle', icon: '💌', title: 'Custom anniversary print', desc: 'Their wedding date, names and a special place, framed.', q: 'personalized anniversary gift print', ages: [20, 110], rel: ['Spouse/Partner', 'Mom', 'Dad', 'Grandparent'], words: ['anniversary', 'romantic', 'wedding', 'couples', 'personalized'], budget: ['$25-$50', '$50-$100'], hol: ['valentines'] },
  { store: 'zazzle', icon: '🐾', title: 'Pet photo gift', desc: 'Their dog or cat on a mug, pillow or ornament.', q: 'custom pet photo gift', ages: [8, 110], rel: [], words: ['dog', 'dogs', 'cat', 'cats', 'pets', 'animals', 'personalized'], budget: ['Under $25', '$25-$50'], hol: ['christmas'] },
  { store: 'zazzle', icon: '📓', title: 'Personalized notebook', desc: 'A journal or notebook with their name on the cover.', q: 'personalized notebook journal', ages: [8, 110], rel: ['Teacher', 'Coworker', 'Friend', 'Child', 'Sibling'], words: ['writing', 'school', 'teacher', 'office', 'journal', 'personalized'], budget: ['Under $25'] },
  { store: 'zazzle', icon: '🍎', title: 'Teacher name gift', desc: 'A tumbler, tote or desk sign with their teacher\'s name.', q: 'personalized teacher gift', ages: [20, 99], rel: ['Teacher'], words: ['teacher', 'school', 'personalized'], budget: ['Under $25', '$25-$50'], hol: ['christmas'] },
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
  { icon: '🎁', title: 'Amazon gift card', desc: 'Always fits, arrives instantly by email.', q: 'amazon gift card', ages: [10, 110], rel: [], words: ['gift card', 'anything', 'last minute'], budget: ['Under $25', '$25-$50', '$50-$100', '$100+'] },
  // Pets: matched when the person is saved as a pet (relationship Other, interests like Dog, Cat or Pets)
  { icon: '🦴', title: 'Tough chew toy for the dog', desc: 'A durable toy sized for their mouth. Pick one bigger than they can swallow.', q: 'durable dog chew toy', ages: [0, 25], rel: ['Other'], words: ['dog', 'dogs', 'puppy', 'pets', 'pet', 'gotcha day'], budget: ['Under $25'] },
  { icon: '🎂', title: 'Dog birthday cake mix', desc: 'A dog-safe cake you bake at home. Check the label, and skip anything with xylitol.', q: 'dog birthday cake mix', ages: [0, 25], rel: ['Other'], words: ['dog', 'dogs', 'puppy', 'pets', 'pet', 'birthday'], budget: ['Under $25'] },
  { icon: '🧩', title: 'Dog puzzle feeder', desc: 'Makes them sniff and work for treats. Great for smart or bored dogs.', q: 'dog puzzle toy treat', ages: [0, 25], rel: ['Other'], words: ['dog', 'dogs', 'puppy', 'pets', 'pet'], budget: ['Under $25', '$25-$50'] },
  { icon: '🧣', title: 'Birthday bandana', desc: 'A soft bandana for the party photos.', q: 'dog birthday bandana', ages: [0, 25], rel: ['Other'], words: ['dog', 'dogs', 'puppy', 'cat', 'cats', 'pets', 'pet', 'birthday', 'gotcha day'], budget: ['Under $25'] },
  { icon: '🪶', title: 'Feather wand cat toy', desc: 'Most cats love to chase it. Put it away after play so strings are not swallowed.', q: 'cat wand toy feather', ages: [0, 25], rel: ['Other'], words: ['cat', 'cats', 'kitten', 'pets', 'pet', 'gotcha day'], budget: ['Under $25'] },
  { icon: '🪟', title: 'Cat window perch', desc: 'A sunny seat to watch birds. Check the weight limit before you buy.', q: 'cat window perch', ages: [0, 25], rel: ['Other'], words: ['cat', 'cats', 'kitten', 'pets', 'pet'], budget: ['$25-$50'] },
  { icon: '🌿', title: 'Catnip or silvervine toys', desc: 'Not every cat reacts to catnip. Silvervine works for many cats that ignore it.', q: 'silvervine catnip toys', ages: [0, 25], rel: ['Other'], words: ['cat', 'cats', 'kitten', 'pets', 'pet', 'birthday'], budget: ['Under $25'] },
];

const HOLIDAY_INFO = {
  christmas: { name: 'Christmas', icon: '🎄', rel: '' },
  valentines: { name: "Valentine's Day", icon: '💝', rel: 'Spouse/Partner' },
  easter: { name: 'Easter', icon: '🐣', rel: 'Child' },
  mothersday: { name: "Mother's Day", icon: '💐', rel: 'Mom' },
  fathersday: { name: "Father's Day", icon: '👔', rel: 'Dad' }
};
