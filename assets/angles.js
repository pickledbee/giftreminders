/* =========================================================
   Gift Reminders - specific gift angles for common interests
   Used by the home page gift finder and the gift ideas page,
   so typing "gardening" gives real ideas, not a search for "gardening gifts".
   who: 'kid' (under 13), 'teen', 'adult', 'senior' (65+), or 'any'
   Every link is built with grAmazon(), which adds the affiliate tag.
   ========================================================= */
const ANGLES = {
  gardening: { words: ['garden', 'gardening', 'plants', 'plant', 'flowers', 'herbs'], ideas: [
    { icon: '🧎', title: 'Ergonomic garden kneeler and tool set', why: 'Easy on knees and hands for longer sessions.', q: 'garden kneeler seat with tools', who: 'senior' },
    { icon: '🌿', title: 'Heirloom herb seed starter kit', why: 'Seeds, markers and soil pods for a fresh start.', q: 'heirloom herb seed starter kit', who: 'any' },
    { icon: '🪨', title: 'Personalized garden stone or rain gauge', why: 'A lasting keepsake for their patio or yard.', q: 'personalized garden stone', who: 'adult' },
    { icon: '🧤', title: 'Quality gardening gloves and pruners', why: 'The two tools every gardener wears out.', q: 'gardening gloves and pruners gift set', who: 'adult' },
    { icon: '🌻', title: 'Kids grow-your-own sunflower kit', why: 'Fast-growing, so they see results in days.', q: 'kids grow your own flower kit', who: 'kid' }
  ]},
  art: { words: ['art', 'drawing', 'painting', 'draw', 'paint', 'sketch'], ideas: [
    { icon: '✏️', title: 'Real sketchbook and drawing pencils', why: 'Grown-up supplies make them feel like a real artist.', q: 'sketchbook and drawing pencil set', who: 'any' },
    { icon: '🎨', title: 'Watercolor set with good paper', why: 'Good paper makes a huge difference with watercolor.', q: 'watercolor paint set with paper', who: 'any' },
    { icon: '🗿', title: 'Air-dry clay sculpting kit', why: 'Sculpt with no kiln. A fun next step after drawing.', q: 'air dry clay kit', who: 'any' },
    { icon: '🖌️', title: 'Paint-by-number kit for adults', why: 'Relaxing, and ends with art worth framing.', q: 'paint by number kit for adults', who: 'adult' }
  ]},
  lego: { words: ['lego', 'legos', 'building', 'blocks'], ideas: [
    { icon: '🧱', title: 'LEGO set sized for their age', why: 'Challenging but not frustrating. Check the age on the box.', q: 'lego set', who: 'any' },
    { icon: '🛠️', title: 'Creative LEGO bricks box', why: 'Loose bricks for building whatever they imagine.', q: 'lego classic creative brick box', who: 'kid' },
    { icon: '📚', title: 'LEGO idea book', why: 'Hundreds of build ideas using bricks they already own.', q: 'lego ideas book', who: 'any' },
    { icon: '🗄️', title: 'LEGO storage and play mat', why: 'Keeps the collection organized and off the floor.', q: 'lego storage bin play mat', who: 'any' }
  ]},
  reading: { words: ['reading', 'books', 'book', 'reader', 'read'], ideas: [
    { icon: '📖', title: 'A book light or reading lamp', why: 'Read longer without straining their eyes.', q: 'rechargeable book light', who: 'any' },
    { icon: '🔖', title: 'Personalized bookmarks or book stamp', why: 'A small, personal touch for every book they own.', q: 'personalized book embosser', who: 'adult' },
    { icon: '📚', title: 'The next book in a series they love', why: 'Ask what they just finished, then get the next one.', q: 'book series box set', who: 'any' },
    { icon: '🔍', title: 'Large print book or magnifier lamp', why: 'Makes reading comfortable again.', q: 'magnifying reading lamp', who: 'senior' }
  ]},
  cooking: { words: ['cooking', 'cook', 'chef', 'kitchen', 'baking', 'bake'], ideas: [
    { icon: '🔪', title: 'A good chef\'s knife', why: 'The one kitchen upgrade every cook notices daily.', q: 'chef knife 8 inch', who: 'adult' },
    { icon: '🌶️', title: 'Spice sampler from around the world', why: 'New flavors to try in recipes they already make.', q: 'spice gift set world', who: 'adult' },
    { icon: '👩‍🍳', title: 'Kids cooking set with real tools', why: 'Kid-safe knives and a recipe book to cook together.', q: 'kids cooking set real tools', who: 'kid' },
    { icon: '📗', title: 'A cookbook for their favorite cuisine', why: 'Pick the food they love most and go deeper.', q: 'cookbook', who: 'any' }
  ]},
  music: { words: ['music', 'guitar', 'piano', 'violin', 'singing', 'band'], ideas: [
    { icon: '🎧', title: 'Quality headphones', why: 'Hear their favorite music the way it should sound.', q: 'over ear headphones', who: 'any' },
    { icon: '🎸', title: 'Accessories for their instrument', why: 'Strings, a tuner or a stand. Ask what they play.', q: 'clip on tuner instrument', who: 'any' },
    { icon: '🔊', title: 'Portable Bluetooth speaker', why: 'Music anywhere: kitchen, garage or porch.', q: 'portable bluetooth speaker', who: 'any' },
    { icon: '🎤', title: 'Kids karaoke microphone', why: 'Instant performer, no setup needed.', q: 'kids karaoke microphone bluetooth', who: 'kid' }
  ]},
  sports: { words: ['sports', 'soccer', 'basketball', 'baseball', 'football', 'hockey', 'running'], ideas: [
    { icon: '⚽', title: 'Gear for the sport they play', why: 'Ask what they play, then upgrade one piece of gear.', q: 'sports gear', who: 'any' },
    { icon: '🎒', title: 'A sports bag with a ball pocket', why: 'Gets used every practice and every game.', q: 'sports backpack ball compartment', who: 'any' },
    { icon: '🧊', title: 'Insulated water bottle', why: 'Cold water through a whole game.', q: 'insulated sports water bottle', who: 'any' },
    { icon: '🏟️', title: 'Their team\'s gear', why: 'A hat or shirt from the team they cheer for.', q: 'fan gear hat', who: 'adult' }
  ]},
  gaming: { words: ['gaming', 'video games', 'games', 'gamer', 'nintendo', 'xbox', 'playstation'], ideas: [
    { icon: '🎮', title: 'An extra controller', why: 'More friends can play, and it never goes unused.', q: 'wireless game controller', who: 'any' },
    { icon: '🎧', title: 'Gaming headset with a mic', why: 'Better sound and they can talk with friends.', q: 'gaming headset with mic', who: 'any' },
    { icon: '💳', title: 'A gaming gift card', why: 'They pick the game they want. Arrives by email.', q: 'gaming gift card', who: 'any' },
    { icon: '🗄️', title: 'Controller charging dock', why: 'No more dead controllers mid-game.', q: 'controller charging station', who: 'any' }
  ]},
  outdoors: { words: ['outdoors', 'camping', 'hiking', 'nature', 'fishing', 'hunting'], ideas: [
    { icon: '🔦', title: 'Rechargeable headlamp', why: 'Hands-free light for camping, hiking or the garage.', q: 'rechargeable headlamp', who: 'any' },
    { icon: '🪑', title: 'Comfortable camp chair', why: 'Campfires, games and fishing trips.', q: 'camping chair', who: 'adult' },
    { icon: '🔭', title: 'Kids binoculars and nature kit', why: 'Bugs, birds and stars up close.', q: 'kids binoculars explorer kit', who: 'kid' },
    { icon: '🧭', title: 'Multi-tool', why: 'Useful on every trip and around the house.', q: 'multi tool', who: 'adult' }
  ]},
  science: { words: ['science', 'stem', 'experiments', 'space', 'robots', 'coding'], ideas: [
    { icon: '🧪', title: 'Hands-on experiment kit', why: 'Real experiments with step-by-step guides.', q: 'science experiment kit for kids', who: 'kid' },
    { icon: '🤖', title: 'Build-your-own robot kit', why: 'Building plus a little coding, made fun.', q: 'robot building kit stem', who: 'any' },
    { icon: '🔭', title: 'Beginner telescope', why: 'See the moon\'s craters from the backyard.', q: 'beginner telescope', who: 'any' },
    { icon: '💎', title: 'Crystal or fossil dig kit', why: 'Dig, discover and keep what they find.', q: 'crystal growing kit', who: 'kid' }
  ]},
  coffee: { words: ['coffee', 'tea', 'espresso'], ideas: [
    { icon: '☕', title: 'Coffee sampler from small roasters', why: 'New beans to try each morning.', q: 'coffee sampler gift set', who: 'adult' },
    { icon: '🫖', title: 'Pour-over or French press set', why: 'A better cup, made the slow way.', q: 'pour over coffee set', who: 'adult' },
    { icon: '🔥', title: 'Mug warmer', why: 'Keeps coffee hot through the whole morning.', q: 'mug warmer', who: 'adult' },
    { icon: '🍵', title: 'Tea sampler gift box', why: 'A cozy variety for tea lovers.', q: 'tea sampler gift box', who: 'adult' }
  ]},
  golf: { words: ['golf', 'golfer', 'golfing'], ideas: [
    { icon: '⛳', title: 'Premium golf balls', why: 'Every golfer loses balls. Good ones always get used.', q: 'premium golf balls', who: 'adult' },
    { icon: '🎯', title: 'Indoor putting mat', why: 'Practice at home between rounds.', q: 'indoor putting green mat', who: 'adult' },
    { icon: '📏', title: 'Golf rangefinder', why: 'Exact distances to the pin. A favorite upgrade.', q: 'golf rangefinder', who: 'adult' }
  ]},
  grilling: { words: ['grilling', 'grill', 'bbq', 'barbecue', 'smoking'], ideas: [
    { icon: '🌡️', title: 'Instant-read meat thermometer', why: 'Perfectly cooked every time.', q: 'instant read meat thermometer', who: 'adult' },
    { icon: '🍖', title: 'BBQ rub and sauce sampler', why: 'New flavors for the next cookout.', q: 'bbq rub gift set', who: 'adult' },
    { icon: '🧰', title: 'Grill tool set in a case', why: 'Sturdy tools that last for years.', q: 'grill tool set case', who: 'adult' }
  ]},
  pickleball: { words: ['pickleball'], ideas: [
    { icon: '🟡', title: 'A pack of good pickleballs', why: 'Players go through balls fast, especially outdoors.', q: 'outdoor pickleball balls', who: 'any' },
    { icon: '🎒', title: 'Pickleball bag or sling', why: 'Paddles, balls and water in one place.', q: 'pickleball sling bag', who: 'any' },
    { icon: '🤚', title: 'Paddle overgrips', why: 'Makes an old paddle feel new.', q: 'pickleball overgrip', who: 'any' }
  ]},
  animals: { words: ['animals', 'dogs', 'dog', 'cats', 'cat', 'horses', 'pets'], ideas: [
    { icon: '🐾', title: 'A toy or treat for their pet', why: 'Spoil the pet and you spoil the owner.', q: 'dog toy gift box', who: 'any' },
    { icon: '🖼️', title: 'Custom pet portrait', why: 'Made from a photo of their own pet.', q: 'custom pet portrait from photo', who: 'adult' },
    { icon: '🦒', title: 'Animal encyclopedia for kids', why: 'Big pictures and wild facts.', q: 'animal encyclopedia for kids', who: 'kid' }
  ]},
  crafts: { words: ['crafts', 'craft', 'sewing', 'knitting', 'crochet', 'jewelry'], ideas: [
    { icon: '🧶', title: 'Beginner crochet or knitting kit', why: 'Everything to finish a first project.', q: 'beginner crochet kit', who: 'any' },
    { icon: '📿', title: 'Jewelry making kit', why: 'Make bracelets to keep or give away.', q: 'jewelry making kit', who: 'any' },
    { icon: '🧵', title: 'Organized craft storage', why: 'A home for all their supplies.', q: 'craft storage organizer', who: 'adult' }
  ]},
  photography: { words: ['photography', 'photos', 'camera', 'photo'], ideas: [
    { icon: '📸', title: 'Instant camera', why: 'Prints right away. Great for parties.', q: 'instant camera', who: 'any' },
    { icon: '🖼️', title: 'Digital photo frame the family can send to', why: 'New family photos show up on their own.', q: 'wifi digital photo frame', who: 'senior' },
    { icon: '📱', title: 'Phone tripod with remote', why: 'Better photos and videos, with them in the shot.', q: 'phone tripod with remote', who: 'any' }
  ]}
};

// Returns specific ideas for what they typed, matched to age. Empty if we don't know the interest.
function grAngles(text, age, budget, rel) {
  const t = (text || '').toLowerCase().trim();
  if (!t) return [];
  let found = null;
  Object.keys(ANGLES).some(function (k) {
    if (ANGLES[k].words.some(function (w) { return t === w || new RegExp('(^|[^a-z])' + w + '([^a-z]|$)').test(t) || (w.indexOf(t) === 0 && t.length > 3); })) { found = ANGLES[k]; return true; }
    return false;
  });
  if (!found) return [];
  // A pet saved as "Other" who loves dogs or cats is the pet itself: show pet gifts, not kid gifts.
  if (rel === 'Other' && found === ANGLES.animals) {
    const cat = /cat|kitten/.test(t);
    return (cat ? [
      { icon: '🧶', title: 'Cat toy variety pack', desc: 'Balls, mice and crinkle toys to find their favorite.', search: 'cat toy variety pack' },
      { icon: '🕳️', title: 'Crinkle cat tunnel', desc: 'A hiding place and a racetrack in one.', search: 'cat tunnel crinkle' },
      { icon: '🐟', title: 'Cat treat sampler', desc: 'A few flavors for a birthday treat.', search: 'cat treats variety pack' }
    ] : [
      { icon: '🎁', title: 'Dog birthday toy bundle', desc: 'A few new toys to open on their day.', search: 'dog birthday toy gift set' },
      { icon: '👅', title: 'Lick mat for treats', desc: 'Spread on something dog-safe. Calming and slow.', search: 'dog lick mat' },
      { icon: '🍪', title: 'Dog treat sampler', desc: 'A special treat they only get on big days.', search: 'dog treats variety pack' }
    ]);
  }
  const group = age === null || age === undefined || age === '' ? 'any' : (age < 13 ? 'kid' : age < 18 ? 'teen' : age >= 65 ? 'senior' : 'adult');
  const fits = function (w) {
    if (w === 'any' || group === 'any') return true;
    if (w === 'kid') return group === 'kid';
    if (w === 'adult') return group === 'adult' || group === 'senior' || group === 'teen';
    if (w === 'senior') return group === 'senior';
    return true;
  };
  // Ideas made for this exact group come first
  const list = found.ideas.filter(function (x) { return fits(x.who); })
    .sort(function (a, b) { return (b.who === group ? 1 : 0) - (a.who === group ? 1 : 0); });
  const m = (budget || '').match(/\$(\d+)(?!.*\$\d)/);
  const under = budget && budget !== '$100+' && m ? ' under $' + m[1] : '';
  const kidAge = group === 'kid' || group === 'teen' ? ' for ' + age + ' year old' : '';
  return list.map(function (x) {
    return { icon: x.icon, title: x.title, desc: x.why, search: x.q + (x.who === 'kid' || x.who === 'any' ? kidAge : '') + under };
  });
}

/* ---------- Free, no-cost ideas: thoughtfulness, not just shopping ---------- */
const FREE_IDEAS = [
  { icon: '✉️', title: 'Write a handwritten letter', desc: 'Share three favorite memories. It often gets kept for years.' },
  { icon: '📞', title: 'Call them on the day', desc: 'Even five minutes. A voice means more than a text.' },
  { icon: '🍪', title: 'Make something homemade', desc: 'Cookies, a card, or their favorite meal.' },
  { icon: '📸', title: 'Make a photo memory', desc: 'A few photos of the two of you, printed or in a collage.' },
  { icon: '🎟️', title: 'Plan time together', desc: 'An afternoon doing something they love, with you.' },
  { icon: '🎥', title: 'Record a family video', desc: 'Everyone says one thing they love about them.' }
];

// Five gift ideas for one person: specific angles first, then the best catalog matches.
function grIdeasFor(p, n) {
  n = n || 5;
  let age = null;
  if (p.occasion === 'Birthday' && Number(p.year) > 1900) {
    const next = typeof grNextDate === 'function' ? grNextDate(p.month, p.day) : new Date();
    age = next.getFullYear() - Number(p.year);
  }
  const interest = String(p.interests || '').split(',')[0].trim();
  const out = [], seen = {};
  function add(x) { const k = x.title.toLowerCase(); if (!seen[k] && out.length < n) { seen[k] = 1; out.push(x); } }
  (typeof grAngles === 'function' ? grAngles(interest, age, p.budget, p.relationship) : []).forEach(add);
  if (typeof GIFTS !== 'undefined') {
    const forAge = age !== null && age < 18 ? ' for ' + age + ' year old' : '';
    GIFTS.map(function (g) {
      let s = 0;
      if (p.relationship && g.rel.length) { if (g.rel.indexOf(p.relationship) > -1) s += 3; else s -= 4; }
      if (age !== null) { if (age >= g.ages[0] && age <= g.ages[1]) s += 3; else s -= 8; }
      if (p.budget && g.budget.indexOf(p.budget) > -1) s += 2;
      if (interest && g.words.some(function (w) { return interest.toLowerCase().indexOf(w) > -1; })) s += 6;
      return { g: g, s: s };
    }).filter(function (x) { return x.s >= 0; }).sort(function (a, b) { return b.s - a.s; })
      .forEach(function (x) { add({ icon: x.g.icon, title: x.g.title, desc: x.g.desc, search: x.g.q + (x.g.ages[1] < 18 ? forAge : '') }); });
  }
  return out;
}
