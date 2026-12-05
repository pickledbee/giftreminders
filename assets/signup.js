/* =========================================================
   Gift Reminders - 3-step signup on the home page
   Step 1: who and when   Step 2: gift details (optional)   Step 3: your email
   ========================================================= */
(function () {
  const $ = function (id) { return document.getElementById(id); };
  const card = $('signup');
  if (!card) return;

  const OCCASIONS = ['Birthday', 'Anniversary', 'Other'];
  const INTERESTS = ['LEGO', 'Books', 'Art', 'Sports', 'Video games', 'Music', 'Outdoors', 'Cooking', 'Animals', 'Science', 'Fashion', 'Tech'];
  const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  let people = [];        // everyone added so far
  let editIndex = -1;     // which person step 1 and 2 are editing (-1 = a new one)
  let step = 1;
  let occasion = 'Birthday';
  let budget = '$25-$50';
  let editToken = '';
  let annType = 'Wedding';
  const ANN_TYPES = ['Wedding', 'Dating', 'Work', 'Gotcha Day', 'Other'];
  const ANN_REL = { Wedding: 'Spouse/Partner', Dating: 'Spouse/Partner', Work: 'Coworker', 'Gotcha Day': 'Other', Other: 'Other' };
  const YEAR_LABEL = { Wedding: 'Wedding year', Dating: 'Year you started dating', Work: 'Year they started', 'Gotcha Day': 'Year adopted', Other: 'Year it started' };
  let remindDays = 7;
  const DAY_CHOICES = [[7, '1 week before'], [14, '2 weeks before'], [30, '1 month before']];
  const q = new URLSearchParams(window.__grQuery || location.search);
  const isInvite = !!(q.get('invite') && q.get('p'));

  /* ---------- Analytics: see where people drop off (no names sent) ---------- */
  function track(name, extra) {
    try { if (window.gtag) window.gtag('event', name, extra || {}); } catch (e) { /* ignore */ }
  }

  /* ---------- Headline test: half see the new message, half the original ---------- */
  (function headlineTest() {
    let v = '';
    try { v = localStorage.getItem('gr_head') || ''; } catch (e) { /* ignore */ }
    if (v !== 'A' && v !== 'B') { v = Math.random() < 0.5 ? 'A' : 'B'; try { localStorage.setItem('gr_head', v); } catch (e) { /* ignore */ } }
    if (q.get('head') === 'A' || q.get('head') === 'B') v = q.get('head');
    const h = $('heroHead');
    if (h && v === 'B') h.innerHTML = 'Never miss a birthday <span>or the perfect gift</span> again.';
    window.__grHead = v;
    track('headline_seen', { variant: v });
  })();

  /* ---------- Build the dropdowns and chips ---------- */
  $('pMonth').insertAdjacentHTML('beforeend', GR.MONTHS.map(function (m, i) { return '<option value="' + (i + 1) + '">' + m + '</option>'; }).join(''));
  function fillDays() {
    const m = Number($('pMonth').value);
    const max = m ? new Date(2024, m, 0).getDate() : 31; // 2024 is a leap year, so Feb 29 is allowed
    const keep = $('pDay').value;
    let html = '<option value="">Day</option>';
    for (let d = 1; d <= max; d++) html += '<option value="' + d + '">' + d + '</option>';
    $('pDay').innerHTML = html;
    if (keep && Number(keep) <= max) $('pDay').value = keep;
  }
  fillDays();
  $('pRel').innerHTML = grOptions(GR.RELATIONSHIPS, 'Child');

  function chipRow(el, list, isOn, onTap) {
    el.innerHTML = list.map(function (v) {
      return '<button type="button" class="chip' + (isOn(v) ? ' on' : '') + '" data-v="' + grEsc(v) + '" aria-pressed="' + (isOn(v) ? 'true' : 'false') + '">' + grEsc(v) + '</button>';
    }).join('');
    el.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () { onTap(b.getAttribute('data-v')); });
    });
  }
  function drawOccasions() {
    chipRow($('occasionChips'), OCCASIONS, function (v) { return v === occasion; }, function (v) { occasion = v; drawOccasions(); updateWhen(); updatePreview(); });
    $('occNameWrap').classList.toggle('hidden', occasion !== 'Other');
    $('annTypeWrap').classList.toggle('hidden', occasion !== 'Anniversary');
    if (occasion === 'Anniversary' && ANN_REL[annType]) $('pRel').value = ANN_REL[annType];
    syncYear();
    if (occasion === 'Other' && window.innerWidth > 900) setTimeout(function () { $('pOccName').focus(); }, 50);
  }
  function drawBudgets() {
    chipRow($('budgetChips'), GR.BUDGETS, function (v) { return v === budget; }, function (v) { budget = v; drawBudgets(); updatePreview(); });
  }
  function interestList() {
    return $('pInterests').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function drawInterests() {
    const have = interestList().map(function (s) { return s.toLowerCase(); });
    chipRow($('interestChips'), INTERESTS, function (v) { return have.indexOf(v.toLowerCase()) > -1; }, function (v) {
      let list = interestList();
      const i = list.map(function (s) { return s.toLowerCase(); }).indexOf(v.toLowerCase());
      if (i > -1) list.splice(i, 1); else list.push(v);
      $('pInterests').value = list.join(', ');
      drawInterests(); updatePreview();
    });
  }
  function drawDays() {
    const el = $('daysChips');
    el.innerHTML = DAY_CHOICES.map(function (c) {
      return '<button type="button" class="chip' + (c[0] === remindDays ? ' on' : '') + '" aria-pressed="' + (c[0] === remindDays) + '" data-v="' + c[0] + '">' + c[1] + '</button>';
    }).join('');
    el.querySelectorAll('.chip').forEach(function (b) { b.addEventListener('click', function () { remindDays = Number(b.getAttribute('data-v')); drawDays(); }); });
  }
  drawOccasions(); drawBudgets(); drawInterests(); drawDays();

  /* ---------- Dates in plain words ---------- */
  function fmt(d) { return DAY_NAMES[d.getDay()] + ', ' + GR.MONTHS[d.getMonth()] + ' ' + d.getDate(); }
  function daysAway(d) { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((d - t) / 86400000); }
  function whenWords(d) {
    const n = daysAway(d);
    if (n === 0) return 'today';
    if (n === 1) return 'tomorrow';
    if (n < 7) return 'this ' + DAY_NAMES[d.getDay()];
    if (n < 14) return 'next ' + DAY_NAMES[d.getDay()];
    return 'on ' + GR.MONTHS[d.getMonth()] + ' ' + d.getDate();
  }
  function occasionWord(o) {
    if (o === 'Other') return ($('pOccName').value.trim() || 'special day').toLowerCase();
    if (o === 'Anniversary') { const l = annLabel(currentAnnType()); return l === 'Gotcha Day' ? l : l.toLowerCase(); }
    return o.toLowerCase();
  }
  function annLabel(type) {
    const t = (type || '').trim();
    if (!t) return 'Anniversary';
    if (t.toLowerCase() === 'gotcha day') return 'Gotcha Day';
    return /anniversary/i.test(t) ? t : t + ' anniversary';
  }
  function currentAnnType() { return annType === 'Other' ? ($('pAnnOther').value.trim() || 'Special') : annType; }
  function occLabel(p) {
    if (p.occasion === 'Other' && p.occasionName) return p.occasionName;
    if (p.occasion === 'Anniversary') return annLabel(p.occasionName);
    return p.occasion;
  }
  function occIcon(p) {
    if (p.occasion === 'Other') return '⭐';
    if (p.occasion !== 'Anniversary') return '🎂';
    const t = (p.occasionName || 'wedding').toLowerCase();
    return t === 'gotcha day' ? '🐾' : t === 'work' ? '💼' : (t === 'wedding' || t === 'dating') ? '💍' : '🎉';
  }
  function lowerLabel(p) { const l = occLabel(p); return l === 'Gotcha Day' ? l : l.toLowerCase(); }
  function ordinal(n) { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  function drawAnn() {
    const el = $('annChips');
    el.innerHTML = ANN_TYPES.map(function (t) {
      return '<button type="button" class="chip' + (t === annType ? ' on' : '') + '" aria-pressed="' + (t === annType) + '" data-v="' + t + '">' + t + '</button>';
    }).join('');
    el.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        annType = b.getAttribute('data-v');
        if (ANN_REL[annType]) $('pRel').value = ANN_REL[annType];
        if (annType === 'Gotcha Day' && !$('pInterests').value.trim()) { $('pInterests').value = 'Pets'; drawInterests(); }
        $('pAnnOther').classList.toggle('hidden', annType !== 'Other');
        if (annType === 'Other') setTimeout(function () { $('pAnnOther').focus(); }, 50);
        drawAnn(); syncYear(); updateWhen(); updatePreview();
      });
    });
  }
  function syncYear() {
    const isAnn = occasion === 'Anniversary';
    $('yearLabel').textContent = isAnn ? (YEAR_LABEL[annType] || 'Year it started') : 'Year born';
    $('yearNote').textContent = isAnn ? 'We count the years for you automatically.' : 'We update their age automatically every year.';
  }
  function nameNow() { return $('pPerson').value.trim(); }
  function possessive(n) { return n ? n + (/s$/i.test(n) ? "'" : "'s") : 'Their'; }

  /* Step 1: tells them the exact day their email will arrive */
  function updateWhen() {
    const m = Number($('pMonth').value), d = Number($('pDay').value);
    const line = $('whenLine');
    if (!m || !d) { line.classList.add('hidden'); return; }
    const date = grNextDate(m, d);
    const away = daysAway(date);
    const who = possessive(nameNow());
    if (away > 7) {
      const send = new Date(date.getTime() - 7 * 86400000);
      line.innerHTML = '📬 We\'ll email you on <b>' + fmt(send) + '</b>, one week before ' + grEsc(who.toLowerCase() === 'their' ? 'their' : who) + ' ' + occasionWord(occasion) + ' (' + GR.MONTHS[m - 1] + ' ' + d + ').';
    } else {
      line.innerHTML = '⏰ That\'s ' + (away === 0 ? '<b>today</b>' : 'only <b>' + away + ' day' + (away === 1 ? '' : 's') + '</b> away') + '. After you sign up, tap Browse gift ideas to shop now. We\'ll remind you a week early every year after.';
    }
    line.classList.remove('hidden');
  }

  /* Step 2: a live mini version of the email they'll get */
  function updatePreview() {
    const n = nameNow() || 'Emma';
    const m = Number($('pMonth').value) || 1, d = Number($('pDay').value) || 1;
    const date = grNextDate(m, d);
    const send = new Date(date.getTime() - 7 * 86400000);
    const year = Number($('pYear').value);
    const years = year > 1900 ? date.getFullYear() - year : 0;
    let title;
    if (occasion === 'Birthday' && years > 0) title = n + ' turns ' + years + ' ' + whenWords(date) + '!';
    else if (occasion === 'Anniversary' && years > 0) {
      const t = currentAnnType().toLowerCase();
      if (t === 'wedding' || t === 'dating') title = n + ': ' + years + (years === 1 ? ' year' : ' years') + ' together ' + whenWords(date) + '!';
      else if (t === 'gotcha day') title = possessive(n) + ' ' + ordinal(years) + ' Gotcha Day is ' + whenWords(date) + '!';
      else title = possessive(n) + ' ' + years + '-year ' + annLabel(currentAnnType()).toLowerCase() + ' is ' + whenWords(date) + '!';
    }
    else title = possessive(n) + ' ' + occasionWord(occasion) + ' is ' + whenWords(date) + '!';
    $('pvMeta').textContent = daysAway(date) > 7 ? 'Arrives ' + fmt(send) + ' · 7 days ahead' : 'Arrives a week ahead every year';
    $('pvTitle').textContent = title;
    const ints = interestList();
    $('pvLine').textContent = 'Gift ideas for someone who loves ' + (ints.length ? ints.slice(0, 3).join(', ') : 'surprises') + ' · ' + budget;
    const wish = $('pWish').value.trim();
    $('pvWish').classList.toggle('hidden', !wish);
    $('pvWish').innerHTML = wish ? '<b>⭐ ' + grEsc(possessive(n)) + ' wish list</b>' + grEsc(wish.split(',').slice(0, 3).join(', ')) : '';
    document.querySelectorAll('.who-name').forEach(function (el) {
      el.textContent = nameNow() || (el.closest('label') ? 'They' : 'them');
    });
  }

  /* ---------- Moving between steps ---------- */
  function go(n) {
    step = n;
    document.querySelectorAll('.wizard .step').forEach(function (el) { el.classList.toggle('hidden', Number(el.getAttribute('data-step')) !== n); });
    document.querySelectorAll('.progress-dot').forEach(function (el) {
      const k = Number(el.getAttribute('data-dot'));
      el.classList.toggle('on', k <= n);
      el.classList.toggle('done', k < n);
    });
    hideMsg();
    if (n === 2) updatePreview();
    if (n === 3) drawPeople();
    const top = card.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.6) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const first = document.querySelector('.wizard .step[data-step="' + n + '"] input:not(.trap), .wizard .step[data-step="' + n + '"] select');
    if (first && !first.value && window.innerWidth > 900) setTimeout(function () { first.focus({ preventScroll: true }); }, 250);
    track('signup_step', { step: n, variant: window.__grHead });
    if (n === 2) grCount('signup_start');
  }

  function showMsg(text, ok) {
    const msg = $('formMsg');
    msg.textContent = text;
    msg.className = 'alert ' + (ok ? 'alert-ok' : 'alert-err');
  }
  function hideMsg() { $('formMsg').className = 'alert hidden'; }

  function readPerson() {
    return {
      person: nameNow(), occasion: occasion, occasionName: occasion === 'Other' ? $('pOccName').value.trim() : occasion === 'Anniversary' ? currentAnnType() : '', lastGift: $('pLast').value.trim(),
      month: Number($('pMonth').value), day: Number($('pDay').value),
      year: $('pYear').value.trim(), relationship: $('pRel').value, budget: budget,
      interests: $('pInterests').value.trim(), wish: $('pWish').value.trim()
    };
  }
  function loadPerson(p) {
    p = p || {};
    $('pPerson').value = p.person || '';
    occasion = OCCASIONS.indexOf(p.occasion) > -1 ? p.occasion : 'Birthday';
    $('pOccName').value = occasion === 'Other' ? (p.occasionName || '') : '';
    if (occasion === 'Anniversary') {
      const t = p.occasionName || 'Wedding';
      annType = ANN_TYPES.indexOf(t) > -1 ? t : 'Other';
      $('pAnnOther').value = annType === 'Other' ? t : '';
    } else { annType = 'Wedding'; $('pAnnOther').value = ''; }
    $('pAnnOther').classList.toggle('hidden', annType !== 'Other');
    $('annTypeWrap').classList.toggle('hidden', occasion !== 'Anniversary');
    drawAnn(); syncYear();
    $('pLast').value = p.lastGift || '';
    $('occNameWrap').classList.toggle('hidden', occasion !== 'Other');
    $('pMonth').value = p.month ? String(p.month) : '';
    fillDays();
    $('pDay').value = p.day ? String(p.day) : '';
    $('pYear').value = p.year || '';
    $('pRel').value = GR.RELATIONSHIPS.indexOf(p.relationship) > -1 ? p.relationship : 'Child';
    budget = GR.BUDGETS.indexOf(p.budget) > -1 ? p.budget : '$25-$50';
    $('pInterests').value = p.interests || '';
    $('pWish').value = (p.wish || '').slice(0, 300);
    drawOccasions(); drawBudgets(); drawInterests(); updateWhen();
  }

  function checkStep1() {
    if (!nameNow()) { showMsg('Please type a first name or nickname.'); $('pPerson').focus(); return false; }
    if (!$('pMonth').value) { showMsg('Please pick the month.'); $('pMonth').focus(); return false; }
    if (!$('pDay').value) { showMsg('Please pick the day.'); $('pDay').focus(); return false; }
    return true;
  }

  function savePerson() {
    const p = readPerson();
    if (editIndex > -1 && people[editIndex]) people[editIndex] = p; else people.push(p);
    editIndex = -1;
  }

  /* Step 3 list of everyone added */
  function drawPeople() {
    const box = $('peopleList');
    box.innerHTML = people.map(function (p, i) {
      return '<div class="person-chip">' +
        '<span class="pc-icon">' + occIcon(p) + '</span>' +
        '<span class="pc-text"><b>' + grEsc(p.person) + '</b><small>' + grEsc(occLabel(p)) + ' · ' + GR.MONTHS[p.month - 1] + ' ' + p.day + '</small></span>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-edit="' + i + '">Edit</button>' +
        '<button type="button" class="btn btn-ghost btn-sm pc-remove" data-remove="' + i + '" aria-label="Remove ' + grEsc(p.person) + '">✕</button>' +
      '</div>';
    }).join('');
    box.querySelectorAll('[data-edit]').forEach(function (b) {
      b.addEventListener('click', function () { editIndex = Number(b.getAttribute('data-edit')); loadPerson(people[editIndex]); go(1); });
    });
    box.querySelectorAll('[data-remove]').forEach(function (b) {
      b.addEventListener('click', function () {
        people.splice(Number(b.getAttribute('data-remove')), 1);
        if (!people.length) { loadPerson({}); go(1); } else drawPeople();
      });
    });
  }

  /* ---------- Button wiring ---------- */
  card.addEventListener('input', hideMsg);
  card.addEventListener('change', hideMsg);
  $('pMonth').addEventListener('change', function () { fillDays(); updateWhen(); });
  $('pDay').addEventListener('change', updateWhen);
  $('pPerson').addEventListener('input', function () { updateWhen(); });
  $('pOccName').addEventListener('input', function () { updateWhen(); updatePreview(); });
  $('pAnnOther').addEventListener('input', function () { updateWhen(); updatePreview(); });
  ['pYear', 'pWish', 'pRel'].forEach(function (id) { $(id).addEventListener('input', updatePreview); });
  $('pInterests').addEventListener('input', function () { drawInterests(); updatePreview(); });

  $('next1').addEventListener('click', function () { if (checkStep1()) go(2); });
  $('next2').addEventListener('click', function () { savePerson(); go(3); });
  document.querySelectorAll('[data-back]').forEach(function (b) {
    b.addEventListener('click', function () {
      const to = Number(b.getAttribute('data-back'));
      if (to === 2 && people.length) { editIndex = people.length - 1; loadPerson(people[editIndex]); }
      go(to);
    });
  });
  $('addPerson').addEventListener('click', function () { editIndex = -1; loadPerson({}); go(1); });

  // Enter key moves forward instead of doing nothing
  card.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.target.tagName === 'BUTTON') return;
    e.preventDefault();
    if (step === 1) $('next1').click(); else if (step === 2) $('next2').click(); else $('submitBtn').click();
  });

  /* ---------- Remember name and email on this device ---------- */
  try {
    const saved = JSON.parse(localStorage.getItem('gr_me') || '{}');
    if (saved.name) $('name').value = saved.name;
    if (saved.email) $('email').value = saved.email;
  } catch (e) { /* storage blocked, that's fine */ }

  /* ---------- Send it ---------- */
  $('submitBtn').addEventListener('click', async function () {
    hideMsg();
    const name = $('name').value.trim();
    const email = $('email').value.trim();
    if (!people.length) { go(1); return showMsg('Add at least one person first.'); }
    if (!name) { $('name').focus(); return showMsg('Please enter your first name.'); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('email').focus(); return showMsg('Please check your email address.'); }

    const btn = $('submitBtn');
    btn.disabled = true;
    btn.textContent = 'Saving...';
    try {
      let data;
      if (editToken) {
        try { data = await grApi('changeEmail', { token: editToken, email: email }); }
        catch (e) { if (/Unknown action/i.test(e.message)) editToken = ''; else throw e; }
      }
      if (!data) data = await grApi('signup', {
        name: name, email: email, source: 'website', invite: isInvite ? (q.get('from') || 'family') : '',
        holidays: $('holidays').checked, remindDays: remindDays, website: $('website').value, dates: people
      });
      if (data.editToken) editToken = data.editToken;
      try { localStorage.setItem('gr_me', JSON.stringify({ name: name, email: email })); } catch (e) { /* ignore */ }
      track('sign_up', { method: 'website', people: people.length, variant: window.__grHead });
      showSuccess(name, email, data.status);
    } catch (err) {
      showMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Set up my free reminders';
    }
  });

  function showSuccess(name, email, status) {
    $('wizardSteps').classList.add('hidden');
    $('inviteBanner').classList.add('hidden');
    $('successBox').classList.remove('hidden');

    // The first reminder they'll get, so "what happens next" has a real date
    const soonest = people.map(function (p) {
      const date = grNextDate(p.month, p.day);
      return { p: p, date: date, send: new Date(date.getTime() - remindDays * 86400000) };
    }).sort(function (a, b) { return a.date - b.date; })[0];
    const firstEmail = daysAway(soonest.date) > remindDays
      ? 'On <b>' + fmt(soonest.send) + '</b> we\'ll email you gift ideas for ' + grEsc(soonest.p.person) + '.'
      : grEsc(possessive(soonest.p.person)) + ' day is coming up fast. <a href="gifts.html?' + grQuery({ interest: (soonest.p.interests || '').split(',')[0].trim(), rel: soonest.p.relationship, budget: soonest.p.budget }) + '">Browse gift ideas now</a>.';

    const steps = [];
    if (status === 'Active') {
      $('successTitle').textContent = 'Saved! You\'re all set.';
    } else {
      $('successTitle').textContent = 'One last step: confirm your email';
      $('successBox').classList.add('needs-confirm');
      steps.push('<b class="must">Important:</b> open the email we just sent to <b>' + grEsc(email) + '</b> and tap <b>Confirm my email</b>. Your reminders don\'t start until you do.<span class="spam-tip">📥 Not there in 2 minutes? Check Spam, and in Gmail the Promotions tab. Moving it to your inbox makes sure every reminder arrives. <button type="button" class="link-btn inline" id="resendBtn">Resend the email</button></span>');
    }
    steps.push(firstEmail);
    steps.push('Tap a gift idea and you\'re done. It repeats every year on its own.');
    steps.push('Need to change something later? Every email has a link to edit your list. No password needed.');
    $('nextSteps').innerHTML = steps.map(function (s) { return '<li><span>' + s + '</span></li>'; }).join('');
    if (status !== 'Active') $('nextSteps').firstChild.firstChild.insertAdjacentHTML('beforeend', '<button type="button" class="link-btn" id="fixEmailBtn">✏️ Typo in your email? Fix it</button>');
    const rb = $('resendBtn');
    if (rb) rb.addEventListener('click', async function () {
      rb.disabled = true; rb.textContent = 'Sending...';
      try { await grApi('resend', { email: email }); rb.textContent = '✓ Sent again. Give it a minute.'; track('resend_confirm'); }
      catch (e) { rb.textContent = 'Couldn\'t resend right now. Try again in a few minutes.'; rb.disabled = false; }
    });
    const fb = $('fixEmailBtn');
    if (fb) fb.addEventListener('click', function () {
      track('fix_email');
      $('successBox').classList.add('hidden');
      $('wizardSteps').classList.remove('hidden');
      go(3);
      showMsg('Fix your email below, then tap the button again. We\'ll send a fresh confirmation.', true);
      setTimeout(function () { $('email').focus(); $('email').select(); }, 300);
    });

    // Instant reward: countdown and five ideas for each person, right now
    const disc = '<p class="finder-disc">General ideas, not specific products. Links open Amazon search results. As an Amazon Associate we earn from qualifying purchases, at no extra cost to you.</p>';
    $('rewardBox').innerHTML = '<h3 class="reward-title">Don\'t wait for the email. Here are ideas now:</h3>' + disc +
      people.slice(0, 3).map(function (p, i) {
        const d = daysAway(grNextDate(p.month, p.day));
        const icon = occIcon(p);
        const when = d === 0 ? 'is today!' : d === 1 ? 'is tomorrow!' : 'is in <b>' + d + ' days</b>';
        const ideas = grIdeasFor(p, 5);
        return '<details class="reward-person"' + (i === 0 ? ' open' : '') + '><summary><span class="rp-icon">' + icon + '</span><span>' + grEsc(possessive(p.person)) + ' ' + grEsc(lowerLabel(p)) + ' ' + when + '</span></summary>' +
          '<ol class="reward-ideas">' + ideas.map(function (x) {
            return '<li><span class="ri-icon">' + x.icon + '</span><span class="ri-text"><b>' + grEsc(x.title) + '</b><small>' + grEsc(x.desc) + '</small></span>' +
              '<a class="btn btn-outline btn-sm" href="' + grAmazon(x.search) + '" target="_blank" rel="nofollow sponsored noopener" data-reward="1">See options</a></li>';
          }).join('') + '</ol>' +
          '<a class="small" href="gifts.html?' + grQuery({ name: p.person, rel: p.relationship, interest: (p.interests || '').split(',')[0].trim(), budget: p.budget }) + '">More ideas for ' + grEsc(p.person) + ' →</a>' +
        '</details>';
      }).join('') +
      '<div class="free-ideas"><h4>💌 Ideas that cost nothing</h4><div class="free-grid">' +
        FREE_IDEAS.slice(0, 3).map(function (f) { return '<div class="free-card"><span>' + f.icon + '</span><b>' + f.title + '</b><small>' + f.desc + '</small></div>'; }).join('') +
      '</div></div>';
    $('rewardBox').querySelectorAll('[data-reward]').forEach(function (a) { a.addEventListener('click', function () { track('gift_click', { source: 'signup_reward' }); }); });

    $('successPeople').innerHTML =
      '<p class="small muted" style="margin-bottom:6px">Optional extras:</p>' +
      people.map(function (p, i) {
        return '<div class="share-row"><div><b>' + grEsc(p.person) + '</b><div class="small muted">' + grEsc(occLabel(p)) + ' · ' + GR.MONTHS[p.month - 1] + ' ' + p.day + '</div></div>' +
          '<div class="share-actions">' +
            '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="' + grCalendarLink(p) + '">📅 Add to calendar</a>' +
            '<button class="btn btn-sm" type="button" data-share="' + i + '">💌 Remind family too</button>' +
          '</div></div>';
      }).join('');
    $('successBox').querySelectorAll('[data-share]').forEach(function (b) {
      b.addEventListener('click', function () {
        const p = people[Number(b.getAttribute('data-share'))];
        grCount('invite_family');
        grShare(grInviteLink(p, name), 'Get a reminder before ' + p.person + "'s " + p.occasion.toLowerCase());
      });
    });
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  $('inviteFamily').addEventListener('click', function () {
    track('invite_family');
    grCount('invite_family');
    grShare('https://weekaheadgifts.com/', 'Be the one who always remembers. I use Gift Reminders: it emails you a week before birthdays with gift ideas. It\'s free.');
  });

  $('againBtn').addEventListener('click', function () {
    $('successBox').classList.add('hidden');
    $('wizardSteps').classList.remove('hidden');
    people = []; editIndex = -1;
    loadPerson({}); go(1);
  });

  /* ---------- Links from other pages, emails and family invites ---------- */
  if (isInvite) {
    const banner = $('inviteBanner');
    const from = q.get('from') || 'Your family';
    const isSelf = q.get('self') === '1'; // someone shared their OWN birthday from my-birthday.html
    const m0 = Number(q.get('m')), d0 = Number(q.get('d'));
    banner.textContent = isSelf
      ? '🎂 ' + q.get('p') + ' shared their birthday with you' + (m0 && d0 ? ': ' + GR.MONTHS[m0 - 1] + ' ' + d0 : '') + ". Add your email and we'll send you a reminder a week before, with gift ideas."
      : '💌 ' + from + ' wants you to get a reminder before ' + q.get('p') + "'s " + (q.get('o') || 'birthday').toLowerCase() + '. Just add your name and email below.';
    banner.classList.remove('hidden');
    track(isSelf ? 'birthday_link_opened' : 'invite_opened');
    people = [{ person: q.get('p'), occasion: OCCASIONS.indexOf(q.get('o')) > -1 ? q.get('o') : 'Birthday', month: m0, day: d0, year: isSelf ? '' : (q.get('y') || ''), relationship: isSelf ? 'Friend' : 'Grandchild', budget: '$25-$50', interests: q.get('i') || '', wish: '' }];
    if (people[0].month && people[0].day) { go(3); } else { loadPerson(people[0]); people = []; go(1); }
  } else if (q.get('p') || q.get('m') || q.get('i') || q.get('rel') || q.get('b')) {
    loadPerson({ person: q.get('p'), occasion: q.get('o'), month: q.get('m'), day: q.get('d'), interests: q.get('i'), relationship: q.get('rel'), budget: q.get('b'), wish: q.get('w') });
    go(q.get('p') && q.get('m') && q.get('d') ? 2 : 1);
  } else {
    loadPerson({});
    step = 1;
  }

  /* ---------- The gift finder hands its answers to the signup ---------- */
  window.grPrefill = function (pre) {
    const cur = readPerson();
    $('wizardSteps').classList.remove('hidden');
    $('successBox').classList.add('hidden');
    editIndex = -1;
    loadPerson(Object.assign(cur, pre));
    go(1);
    setTimeout(function () { if (!nameNow()) $('pPerson').focus({ preventScroll: true }); }, 400);
  };

  const heroStart = $('heroStart');
  if (heroStart) heroStart.addEventListener('click', function (e) {
    e.preventDefault();
    track('hero_cta');
    if (!$('successBox').classList.contains('hidden') || step !== 1) { /* keep where they are */ }
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { if (step === 1) $('pPerson').focus({ preventScroll: true }); }, 500);
  });

  /* ---------- Phone-only floating button when the form is off screen ---------- */
  const sticky = $('stickyCta');
  if (sticky && 'IntersectionObserver' in window) {
    let formVisible = true;
    let finderVisible = false;
    const finder = $('finder');
    function update() {
      const below = card.getBoundingClientRect().bottom < 0;
      sticky.classList.toggle('hidden', formVisible || finderVisible || !below || !$('successBox').classList.contains('hidden'));
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.target === card) formVisible = en.isIntersecting; else finderVisible = en.isIntersecting; });
      update();
    }, { threshold: 0.05 });
    io.observe(card);
    if (finder) io.observe(finder);
    sticky.addEventListener('click', function () { track('sticky_cta_tap'); });
  }
})();
