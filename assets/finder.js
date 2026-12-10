/* =========================================================
   Gift Reminders - instant gift finder on the home page
   Uses the same idea list as gifts.html (assets/gifts-data.js).
   No email needed. Answers are remembered on this device only.
   ========================================================= */
(function () {
  const $ = function (id) { return document.getElementById(id); };
  if (!$('finder') || typeof GIFTS === 'undefined') return;

  const WHO = [['Mom', 'Mom'], ['Dad', 'Dad'], ['Spouse/Partner', 'Partner'], ['Child', 'My kid'], ['Grandchild', 'Grandkid'], ['Grandparent', 'Grandparent'], ['Friend', 'Friend'], ['Teacher', 'Teacher'], ['Coworker', 'Coworker']];
  const AGES = [['1', 'Baby'], ['3', '2-4'], ['6', '5-8'], ['10', '9-12'], ['15', '13-17'], ['35', 'Adult'], ['70', '65+']];
  const LOVES = ['Art', 'Reading', 'Sports', 'Cooking', 'Gardening', 'Music', 'Gaming', 'Outdoors', 'Science', 'Coffee'];
  const AGE_WORDS = { '1': 'a baby', '3': 'a little one', '6': 'a 5-8 year old', '10': 'a 9-12 year old', '15': 'a teen', '35': 'an adult', '70': 'someone 65+' };
  const WHO_WORDS = { 'Mom': 'Mom', 'Dad': 'Dad', 'Spouse/Partner': 'your partner', 'Child': 'your kid', 'Grandchild': 'your grandkid', 'Grandparent': 'a grandparent', 'Friend': 'a friend', 'Teacher': 'a teacher', 'Coworker': 'a coworker' };
  // Sensible age if they only pick who it's for
  const WHO_AGE = { 'Mom': '35', 'Dad': '35', 'Spouse/Partner': '35', 'Grandparent': '70', 'Teacher': '35', 'Coworker': '35' };

  let f = { who: '', age: '', budget: '' };
  try { f = Object.assign(f, JSON.parse(localStorage.getItem('gr_finder') || '{}')); } catch (e) { /* ignore */ }
  if (f.love) $('fLove').value = f.love;

  function track(name, extra) { try { if (window.gtag) window.gtag('event', name, extra || {}); } catch (e) { /* ignore */ } }

  function chips(el, list, key) {
    el.innerHTML = list.map(function (c) {
      const on = f[key] === c[0];
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-v="' + grEsc(c[0]) + '">' + grEsc(c[1]) + '</button>';
    }).join('');
    el.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        const v = b.getAttribute('data-v');
        f[key] = f[key] === v ? '' : v;
        if (key === 'who' && f.who && !f.age && WHO_AGE[f.who]) f.age = WHO_AGE[f.who];
        drawAll();
      });
    });
  }
  function terms() { return $('fLove').value.toLowerCase().split(',').map(function (t) { return t.trim(); }).filter(Boolean); }
  function drawLoves() {
    const have = terms();
    $('fLoveChips').innerHTML = LOVES.map(function (v) {
      const on = have.indexOf(v.toLowerCase()) > -1;
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-v="' + v + '">' + v + '</button>';
    }).join('');
    $('fLoveChips').querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        const v = b.getAttribute('data-v');
        let list = $('fLove').value.split(',').map(function (t) { return t.trim(); }).filter(Boolean);
        const i = list.map(function (t) { return t.toLowerCase(); }).indexOf(v.toLowerCase());
        if (i > -1) list.splice(i, 1); else list.push(v);
        $('fLove').value = list.join(', ');
        drawAll();
      });
    });
  }

  // Same scoring idea as the gift page, plus plain-English reasons
  function rank() {
    const age = f.age === '' ? null : Number(f.age);
    const ts = terms();
    return GIFTS.map(function (g) {
      let s = 0; const why = [];
      if (f.who) { if (!g.rel.length) s += 1; else if (g.rel.indexOf(f.who) > -1) { s += 3; why.push('great for ' + (WHO_WORDS[f.who] || f.who)); } else s -= 4; }
      if (age !== null) { if (age >= g.ages[0] && age <= g.ages[1]) { s += 3; why.push('right for their age'); } else s -= 8; }
      if (f.budget) { if (g.budget.indexOf(f.budget) > -1) { s += 2; why.push('fits ' + f.budget); } else s -= 2; }
      let hit = '';
      ts.forEach(function (t) {
        g.words.forEach(function (w) { if (w.indexOf(t) > -1 || t.indexOf(w) > -1) { s += 6; if (!hit) hit = t; } });
      });
      if (hit) why.unshift('matches <b>' + grEsc(hit) + '</b>');
      return { g: g, s: s, why: why, hit: !!hit };
    }).filter(function (x) { return x.s >= 0 && (!ts.length || x.hit); })
      .sort(function (a, b) { return b.s - a.s; }).slice(0, 4);
  }

  function render() {
    const any = f.who || f.age || f.budget || terms().length;
    $('fEmpty').classList.toggle('hidden', !!any);
    $('fResults').classList.toggle('hidden', !any);
    if (!any) return;
    let list = rank();
    const love = $('fLove').value.split(',')[0].trim();
    let head = 'Ideas for ' + (f.who ? WHO_WORDS[f.who] : (AGE_WORDS[f.age] || 'them'));
    if (love) head += ' who loves ' + love.toLowerCase();
    $('fHead').textContent = head;
    const age = f.age === '' ? null : Number(f.age);
    // Specific, age-aware angles for what they love (e.g. gardening for a grandparent)
    const angles = grAngles(love, age, f.budget, f.who).map(function (a) {
      return { g: { icon: a.icon, title: a.title, desc: a.desc, q: a.search, ages: [0, 120] }, why: [], hit: true, search: true };
    });
    if (angles.length) {
      const seen = {};
      list = list.slice(0, 1).concat(angles).filter(function (x) { const k = x.g.title.toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; }).slice(0, 4);
    }
    // Still short and we don't know this interest? Add clearly labeled searches for exactly what they typed.
    if (love && list.length < 3) {
      const forAge = age !== null && age < 18 ? ' for ' + age + ' year old' : (f.who === 'Grandparent' ? ' for grandparents' : '');
      [[love + ' gifts', 'Gift-ready picks for someone who loves ' + love.toLowerCase() + '.'], [love + ' starter kit', 'Something new to try in what they already love.'], [love + ' books', 'Ideas and inspiration to read.']]
        .slice(0, 3 - list.length).forEach(function (e) {
          list.push({ g: { icon: '🔎', title: e[0].charAt(0).toUpperCase() + e[0].slice(1), desc: e[1], q: e[0].toLowerCase() + forAge, ages: [0, 120] }, why: [], hit: false, search: true });
        });
    }
    $('fList').innerHTML = list.length ? list.map(function (x) {
      let search = x.g.q;
      if (!x.search) {
        if (love && search.toLowerCase().indexOf(love.toLowerCase()) === -1 && x.hit) search = love + ' ' + search;
        if (age !== null && age < 18 && x.g.ages[1] < 18) search += ' for ' + age + ' year old';
      }
      return '<div class="f-item"><div class="gift-emoji" aria-hidden="true">' + x.g.icon + '</div><div>' +
        '<h4>' + grEsc(x.g.title) + '</h4>' +
        '<p class="f-why">' + grEsc(x.g.desc) + (x.why.length ? ' <span>Why: ' + x.why.slice(0, 3).join(', ') + '.</span>' : '') + '</p>' +
        '<a class="btn btn-outline" href="' + grStore(x.g, search).href + '" target="_blank" rel="nofollow sponsored noopener" data-idea="' + grEsc(x.g.title) + '">' + grStore(x.g, search).label + '</a>' +
      '</div></div>';
    }).join('') : '<p class="muted">No close matches yet. Try another interest, or <a href="' + grAmazon((love || 'gift') + ' gifts') + '" target="_blank" rel="nofollow sponsored noopener">search Amazon for "' + grEsc(love || 'gift') + ' gifts"</a>.</p>';
    $('fMore').href = 'gifts.html?' + grQuery({ rel: f.who, age: f.age, interest: $('fLove').value.trim(), budget: f.budget });
  }

  function save() {
    try { localStorage.setItem('gr_finder', JSON.stringify({ who: f.who, age: f.age, budget: f.budget, love: $('fLove').value.trim() })); } catch (e) { /* ignore */ }
  }

  let tracked = false;
  function drawAll() {
    chips($('fWho'), WHO, 'who');
    chips($('fAge'), AGES, 'age');
    chips($('fBudget'), GR.BUDGETS.map(function (b) { return [b, b]; }), 'budget');
    drawLoves();
    render();
    save();
    if (!tracked && f.who) { tracked = true; track('finder_used'); grCount('finder_used'); }
  }

  $('fLove').addEventListener('input', function () { drawLoves(); render(); save(); });
  $('fList').addEventListener('click', function (e) {
    const a = e.target.closest('a[data-idea]');
    if (a) track('gift_click', { source: 'finder' }); // idea name and person stay out of analytics
  });
  $('fRemind').addEventListener('click', function () {
    track('finder_to_signup');
    const pre = { interests: $('fLove').value.trim() };
    if (f.who) pre.relationship = f.who;
    if (f.budget) pre.budget = f.budget;
    if (window.grPrefill) window.grPrefill(pre);
  });

  drawAll();
})();
