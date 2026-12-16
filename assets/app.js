/* =========================================================
   Gift Reminders - shared settings and helpers for every page
   ========================================================= */

const GR = {
  // Your Apps Script web app (ends with /exec)
  WEB_APP_URL: 'https://script.google.com/macros/s/AKfycbzvM_OAK02LXEfuZNRMttbZQllP2ZE7JkrMamdJrTHSseKVA_DFwKEyZGqMwgFQgIFNXw/exec',
  // Your Amazon Associates tracking ID
  AMAZON_TAG: 'bumblepickleb-20',
  // Your Zazzle Ambassador ID (personalized gifts)
  ZAZZLE_ID: '238151359965367235',
  SITE_NAME: 'Gift Reminders',
  COMPANY: 'Gift Reminders',
  MONTHS: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  RELATIONSHIPS: ['Child', 'Spouse/Partner', 'Mom', 'Dad', 'Grandparent', 'Grandchild', 'Niece/Nephew', 'Sibling', 'Friend', 'Teacher', 'Coworker', 'Other'],
  BUDGETS: ['Under $25', '$25-$50', '$50-$100', '$100+']
};

const LOGO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>';

/* ---------- Header and footer (same on every page) ---------- */
(function renderChrome() {
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const link = function (href, text) {
    const active = page === href || (page === '' && href === 'index.html') ? ' class="active"' : '';
    return '<a href="' + href + '"' + active + '>' + text + '</a>';
  };
  const header = document.getElementById('site-header');
  if (header) {
    header.className = 'site-header';
    header.innerHTML =
      '<div class="container">' +
        '<a class="logo" href="index.html"><span class="logo-mark">' + LOGO_SVG + '</span><span class="logo-text">' + GR.SITE_NAME + '<small>A week ahead, every year</small></span></a>' +
        '<a class="header-cta" href="index.html#signup">Get reminders</a>' +
        '<button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>' +
        '<nav class="nav" aria-label="Main">' +
          '<a href="index.html#finder">Gift Finder</a>' +
          link('gifts.html', 'Gift Ideas') +
          link('wishlist.html', 'Wish Lists') +
          '<a href="index.html#how">How It Works</a>' +
          '<a href="index.html#faq">FAQ</a>' +
          link('manage.html', 'My Reminders') +
          '<a class="btn btn-sm" href="index.html#signup">Get Free Reminders</a>' +
        '</nav>' +
      '</div>';
    const btn = header.querySelector('.menu-toggle');
    const nav = header.querySelector('.nav');
    btn.addEventListener('click', function () {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') nav.classList.remove('open'); });
  }

  // Kate Stenson Music banner, right under the header on every public page (not the private My Reminders page).
  if (header && page !== 'manage.html') {
    header.insertAdjacentHTML('afterend', '<div class="promo-banner" style="display:flex;justify-content:center;padding:12px 16px 4px">' +
      '<a href="https://katestensonmusic.com/" target="_blank" rel="noopener noreferrer sponsored" style="display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;max-width:468px;min-height:58px;box-sizing:border-box;padding:8px 14px;border-radius:12px;background:linear-gradient(90deg,#6D28D9 0%,#9333EA 50%,#EC4899 100%);text-decoration:none;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,sans-serif;box-shadow:0 4px 12px rgba(109,40,217,0.25);"><span style="display:flex;align-items:center;gap:10px;min-width:0;"><span style="width:34px;height:34px;border-radius:8px;background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.35);display:flex;align-items:center;justify-content:center;color:#FDE047;flex-shrink:0;"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg></span><span style="min-width:0;display:block;"><span style="display:block;font-size:14.5px;font-weight:700;color:#ffffff;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Hire a Live Violinist &amp; Singer</span><span style="display:block;font-size:11px;font-weight:500;color:rgba(255,255,255,0.95);line-height:1.25;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Kate Stenson Music &bull; Weddings &amp; Parties (NE WI)</span></span></span><span style="flex-shrink:0;padding:6px 12px;border-radius:999px;background:#FDE047;color:#1E1B4B;font-size:11px;font-weight:800;white-space:nowrap;">Visit Website &rarr;</span></a>' + '</div>');
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<a class="logo" href="index.html"><span class="logo-mark">' + LOGO_SVG + '</span>' + GR.SITE_NAME + '</a>' +
            '<p class="footer-slogan">Be the one who always remembers.</p>' +
            '<p class="small" style="max-width:340px">Free birthday, anniversary and holiday reminders with gift ideas matched to each person. Never scramble for a gift again.</p>' +
          '</div>' +
          '<div><h4>Explore</h4>' +
            '<a href="index.html#signup">Get free reminders</a>' +
            '<a href="index.html#finder">Gift finder</a>' +
            '<a href="gifts.html">Gift ideas</a>' +
            '<a href="guides.html">Gift guides</a>' +
            '<a href="wishlist.html">Make a wish list</a>' +
            '<a href="birthday-challenge.html">The Birthday Challenge</a>' +
            '<a href="my-birthday.html">Share your birthday</a>' +
          '</div>' +
          '<div><h4>Help and trust</h4>' +
            '<a href="manage.html">My reminders</a>' +
            '<a href="index.html#faq">FAQ</a>' +
            '<a href="about.html">About</a>' +
            '<a href="how-we-pick-gift-ideas.html">How we pick gift ideas</a>' +
            '<a href="privacy.html">Privacy and disclosures</a>' +
            '<a href="terms.html">Terms of use</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>&copy; ' + new Date().getFullYear() + ' ' + GR.COMPANY + '. All rights reserved.</span>' +
          '<span>As an Amazon Associate we earn from qualifying purchases. We also earn a commission on Zazzle purchases.</span>' +
          '<span>Product and brand names belong to their owners and don\'t imply endorsement.</span>' +
        '</div>' +
      '</div>';
  }
})();

/* ---------- Talking to Apps Script ---------- */
async function grApi(action, payload) {
  const res = await fetch(GR.WEB_APP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // plain text avoids a browser CORS block
    body: JSON.stringify(Object.assign({ action: action }, payload || {}))
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}

/* ---------- Anonymous usage counts for the Stats page ----------
   Sends only an event name, like "video_play". No names, emails or cookies.
   Each browser counts once per visit per event. */
function grCount(ev) {
  try {
    // The owner's own visits: open any page once with ?notrack=1 to stop counting this browser (?notrack=0 to undo).
    const nt = new URLSearchParams(location.search).get('notrack');
    if (nt === '1') localStorage.setItem('gr_notrack', '1');
    if (nt === '0') localStorage.removeItem('gr_notrack');
    if (localStorage.getItem('gr_notrack') === '1') return;
    if (sessionStorage.getItem('grc_' + ev)) return;
    sessionStorage.setItem('grc_' + ev, '1');
  } catch (e) { /* storage blocked: still count */ }
  const body = JSON.stringify({ action: 'count', event: ev });
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(GR.WEB_APP_URL, new Blob([body], { type: 'text/plain' }))) return;
  } catch (e) { /* fall through */ }
  try { fetch(GR.WEB_APP_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: body }); } catch (e) { /* ignore */ }
}

(function countPage() {
  const page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
  const map = { index: 'visit_home', '': 'visit_home', gifts: 'visit_gifts', wishlist: 'visit_wishlist', manage: 'visit_manage', 'birthday-challenge': 'visit_challenge', 'my-birthday': 'visit_my_birthday' };
  let ev = map[page];
  if (!ev && (page === 'guides' || /gifts-for|gifts-under|anniversary-gifts|gift-ideas|basket-ideas|amazon-finds/.test(page))) ev = 'visit_guides';
  if (ev) grCount(ev);
  // Extra anonymous counts for the Stats page: which page, where the visit came from,
  // what kind of device, and first visit or returning. Short labels only, never names.
  const slug = page.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60) || 'index';
  grCount('page:' + slug);
  try {
    if (!sessionStorage.getItem('gr_visit')) {
      sessionStorage.setItem('gr_visit', '1');
      grCount('src:' + visitSource());
      const w = Math.min(screen.width || innerWidth, innerWidth);
      grCount('dev:' + (w < 600 ? 'mobile' : w < 1024 && matchMedia('(pointer: coarse)').matches ? 'tablet' : 'desktop'));
      grCount('visitor:' + (localStorage.getItem('gr_seen') ? 'return' : 'new'));
      localStorage.setItem('gr_seen', '1');
    }
  } catch (e) { /* storage blocked: skip the extras */ }
  document.addEventListener('click', function (e) {
    const a = e.target.closest && e.target.closest('a[href*="amazon.com"]');
    if (a) { grCount('gift_click'); grCount('amz:' + slug); }
  }, true);
})();

// Where this visit came from, as one short word.
function visitSource() {
  const q = new URLSearchParams(location.search);
  const med = (q.get('utm_medium') || '').toLowerCase();
  const src = (q.get('utm_source') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30);
  if (med === 'email' || src === 'reminder' || src === 'holiday') return 'email';
  let host = '';
  try { host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''; } catch (e) { host = ''; }
  const known = [[/google\./, 'google'], [/bing\./, 'bing'], [/duckduckgo\./, 'duckduckgo'], [/yahoo\./, 'yahoo'],
    [/facebook\.|fb\.|messenger\./, 'facebook'], [/pinterest\.|pin\.it/, 'pinterest'], [/instagram\./, 'instagram'],
    [/(^|\.)t\.co$|twitter\.|(^|\.)x\.com$/, 'x'], [/reddit\./, 'reddit'], [/youtube\.|youtu\.be/, 'youtube'],
    [/mail\.|outlook\./, 'email']];
  for (let i = 0; i < known.length; i++) if (known[i][0].test(host)) return known[i][1];
  if (src && /^(facebook|fb|pinterest|instagram|google|bing|reddit|youtube|x|twitter|email|tiktok)$/.test(src)) return src === 'fb' ? 'facebook' : src === 'twitter' ? 'x' : src;
  if (host && host !== location.hostname) return 'other-site';
  return 'direct';
}

/* ---------- Small helpers ---------- */
function grEsc(t) {
  return String(t === undefined || t === null ? '' : t).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function grAmazon(query) {
  return 'https://www.amazon.com/s?k=' + encodeURIComponent(query) + '&tag=' + GR.AMAZON_TAG;
}

// Zazzle search link with your Ambassador ID (rf=) so personalized-gift sales are credited to you.
function grZazzle(query) {
  return 'https://www.zazzle.com/s/' + encodeURIComponent(String(query).trim()).replace(/%20/g, '+') + '?rf=' + GR.ZAZZLE_ID;
}

// The right store link for a gift idea: Zazzle ideas go to Zazzle, everything else to Amazon.
function grStore(g, search) {
  if (g && g.store === 'zazzle') return { href: grZazzle(search || g.q), label: 'Personalize it on Zazzle', store: 'zazzle' };
  return { href: grAmazon(search || (g && g.q) || ''), label: 'See options on Amazon', store: 'amazon' };
}


function grQuery(obj) {
  return Object.keys(obj).filter(function (k) { return obj[k] !== '' && obj[k] !== null && obj[k] !== undefined; })
    .map(function (k) { return k + '=' + encodeURIComponent(obj[k]); }).join('&');
}

function grNextDate(month, day) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const make = function (y) { const last = new Date(y, month, 0).getDate(); return new Date(y, month - 1, Math.min(day, last)); };
  let d = make(today.getFullYear());
  if (d < today) d = make(today.getFullYear() + 1);
  return d;
}

function grYmd(d) {
  return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
}

// Google Calendar "add event" link that repeats every year.
function grCalendarLink(p) {
  const start = grNextDate(Number(p.month), Number(p.day));
  const end = new Date(start.getTime() + 86400000);
  const title = p.occasion === 'Anniversary' ? p.person + ' - Anniversary' : p.person + "'s " + (p.occasion || 'Birthday');
  return 'https://calendar.google.com/calendar/render?' + grQuery({
    action: 'TEMPLATE', text: title, dates: grYmd(start) + '/' + grYmd(end),
    recur: 'RRULE:FREQ=YEARLY', details: 'Gift ideas: ' + new URL('gifts.html', location.href).href
  });
}

// Link that lets Grandma (or anyone) sign up for the same date.
function grInviteLink(p, fromName) {
  return new URL('index.html', location.href).href.split('?')[0] + '?' + grQuery({
    invite: '1', from: fromName || '', p: p.person, o: p.occasion, m: p.month, d: p.day, y: p.year || '', i: p.interests || ''
  }) + '#signup';
}

async function grShare(url, title) {
  if (navigator.share) {
    try { await navigator.share({ title: title, text: title, url: url }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  grCopy(url, 'Link copied. Paste it in a text or email.');
}

function grCopy(text, msg) {
  const done = function () { grToast(msg || 'Copied'); };
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { window.prompt('Copy this link:', text); });
  else window.prompt('Copy this link:', text);
}

function grToast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(function () { t.classList.remove('show'); }, 2600);
}

function grOptions(list, selected) {
  return list.map(function (v) { return '<option' + (v === selected ? ' selected' : '') + '>' + grEsc(v) + '</option>'; }).join('');
}

/* ---------- Seasonal banner (switches itself by date) ---------- */
(function seasonBar() {
  const el = document.getElementById('season-bar');
  if (!el) return;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  function nthSunday(y, m, n) { const f = new Date(y, m, 1); return new Date(y, m, 1 + ((7 - f.getDay()) % 7) + (n - 1) * 7); }
  function easter(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return new Date(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
  }
  // Each holiday's banner shows for this many days before it.
  const list = [];
  [today.getFullYear(), today.getFullYear() + 1].forEach(function (y) {
    list.push({ key: 'valentines', icon: '💝', name: "Valentine's Day", date: new Date(y, 1, 14), window: 30, line: 'Find something thoughtful for your favorite person.' });
    list.push({ key: 'easter', icon: '🐣', name: 'Easter', date: easter(y), window: 25, line: 'Easter basket ideas the kids will love.' });
    list.push({ key: 'mothersday', icon: '💐', name: "Mother's Day", date: nthSunday(y, 4, 2), window: 25, line: "Don't let Mom's day sneak up on you." });
    list.push({ key: 'fathersday', icon: '👔', name: "Father's Day", date: nthSunday(y, 5, 3), window: 25, line: 'Gift ideas Dad will actually use.' });
    list.push({ key: 'christmas', icon: '🎄', name: 'Christmas', date: new Date(y, 11, 25), window: 55, line: 'Get ideas for everyone on your list.' });
  });
  const now = list.filter(function (h) { const away = Math.round((h.date - today) / 86400000); h.away = away; return away >= 0 && away <= h.window; })
    .sort(function (a, b) { return a.away - b.away; })[0];
  if (!now) return;
  const when = now.away === 0 ? 'is today!' : now.away === 1 ? 'is tomorrow!' : 'is in ' + now.away + ' days.';
  el.className = 'season';
  el.innerHTML = '<div class="container"><span>' + now.icon + ' <b>' + now.name + ' ' + when + '</b> <span class="season-line">' + now.line + '</span></span>' +
    '<a href="' + ({ christmas: 'christmas-gift-ideas.html', valentines: 'valentines-day-gift-ideas.html', easter: 'easter-basket-ideas.html', mothersday: 'mothers-day-gift-ideas.html', fathersday: 'fathers-day-gift-ideas.html' }[now.key] || ('gifts.html?holiday=' + now.key)) + '">Shop ' + now.name + ' ideas</a>' +
    '<a class="season-2" href="index.html#signup">Remind me every year</a></div>';
})();

/* ---------- Wish list builder: add an item from any page ---------- */
function grAddToWishList(item) {
  let d = {};
  try { d = JSON.parse(localStorage.getItem('gr_wish_draft') || '{}'); } catch (e) { d = {}; }
  if (!Array.isArray(d.items)) d.items = [];
  item = String(item).replace(/\|/g, '/').trim().slice(0, 80);
  if (d.items.indexOf(item) > -1) { grToast('Already on your wish list'); return; }
  if (d.items.length >= 20) { grToast('Your wish list is full (20 items)'); return; }
  d.items.push(item);
  try { localStorage.setItem('gr_wish_draft', JSON.stringify(d)); } catch (e) { grToast('Could not save. Your browser may be blocking storage.'); return; }
  grToast('⭐ Added to your wish list (' + d.items.length + '). Tap "Wish Lists" up top to share it.');
}
