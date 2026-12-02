/* =========================================================
   Gift Reminders - shared settings and helpers for every page
   ========================================================= */

const GR = {
  // Your Apps Script web app (ends with /exec)
  WEB_APP_URL: 'https://script.google.com/macros/s/AKfycbzvM_OAK02LXEfuZNRMttbZQllP2ZE7JkrMamdJrTHSseKVA_DFwKEyZGqMwgFQgIFNXw/exec',
  // Your Amazon Associates tracking ID
  AMAZON_TAG: 'bumblepickleb-20',
  SITE_NAME: 'Gift Reminders',
  COMPANY: 'Pickled Bee Studios LLC',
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
        '<a class="logo" href="index.html"><span class="logo-mark">' + LOGO_SVG + '</span>' + GR.SITE_NAME + '</a>' +
        '<button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>' +
        '<nav class="nav" aria-label="Main">' +
          link('gifts.html', 'Gift Ideas') +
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

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<a class="logo" href="index.html"><span class="logo-mark">' + LOGO_SVG + '</span>' + GR.SITE_NAME + '</a>' +
            '<p class="small" style="max-width:340px">Free birthday, anniversary and holiday reminders with gift ideas matched to each person. Never scramble for a gift again.</p>' +
          '</div>' +
          '<div><h4>Explore</h4>' +
            '<a href="index.html#signup">Get reminders</a>' +
            '<a href="gifts.html">Gift ideas</a>' +
            '<a href="gifts.html?holiday=christmas">Christmas gifts</a>' +
            '<a href="gifts.html?rel=Grandparent">Gifts for grandparents</a>' +
          '</div>' +
          '<div><h4>Help</h4>' +
            '<a href="manage.html">My reminders</a>' +
            '<a href="index.html#faq">FAQ</a>' +
            '<a href="privacy.html">Privacy and disclosures</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>&copy; ' + new Date().getFullYear() + ' ' + GR.COMPANY + '. All rights reserved.</span>' +
          '<span>As an Amazon Associate we earn from qualifying purchases.</span>' +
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

/* ---------- Small helpers ---------- */
function grEsc(t) {
  return String(t === undefined || t === null ? '' : t).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function grAmazon(query) {
  return 'https://www.amazon.com/s?k=' + encodeURIComponent(query) + '&tag=' + GR.AMAZON_TAG;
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
