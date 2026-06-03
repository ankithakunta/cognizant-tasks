/* ================================================================
   CityConnect – js/app.js
   Exercise 11: Debugging helpers logged to Chrome DevTools console
   All other HTML5 exercises wired to the UI
   ================================================================ */

/* ──────────────────────────────────────────────────────────────
   EXERCISE 11 – Debug & DevTools
   console.group, labelled logs, window.debugPortal exposed
   ────────────────────────────────────────────────────────────── */
console.group('🛠 CityConnect – Exercise 11: DevTools Debug Info');
console.log('Page loaded at:', new Date().toLocaleString());
console.log('Document title:', document.title);
console.log('Sections found:', [...document.querySelectorAll('section[id]')].map(s => '#' + s.id));
console.log('External CSS linked:', !!document.querySelector('link[href*="style.css"]'));
console.log('Google Font loaded:', !!document.querySelector('link[href*="fonts.googleapis"]'));
console.log('Embedded <style> present:', !!document.querySelector('style'));
console.log('💡 Tip: Open DevTools → Network tab to verify style.css loaded (status 200).');
console.log('💡 Tip: DevTools → Elements → Computed to inspect Box Model for .eventCard');
console.groupEnd();

/* Expose debug helpers on window for Console tab exploration */
window.debugPortal = {
  getRegistration : () => JSON.parse(sessionStorage.getItem('lastRegistration') || 'null'),
  getPreference   : () => localStorage.getItem('preferredEventType'),
  getAllSections   : () => [...document.querySelectorAll('section[id]')].map(s => s.id),
  getEventCards   : () => document.querySelectorAll('.eventCard').length,
  triggerBreakpoint() {
    /* Set a breakpoint on the next line in DevTools → Sources */
    debugger; // eslint-disable-line no-debugger
    console.log('Breakpoint reached – inspect variables in Sources tab.');
  }
};
console.log('🔧 window.debugPortal available in Console. Try: debugPortal.getAllSections()');


/* ──────────────────────────────────────────────────────────────
   EXERCISE 1 — Document structure verification
   (Confirms inline, internal, and external CSS are all present)
   ────────────────────────────────────────────────────────────── */
(function checkCSSMethods() {
  console.group('📄 Exercise 1 – CSS Inclusion Methods');
  const inlineEl = document.querySelector('[style]');
  console.log('Inline style found on:', inlineEl ? inlineEl.tagName + '#' + inlineEl.id : 'none');
  console.log('Embedded <style>:', document.querySelector('style') ? '✔ present' : '✘ missing');
  console.log('External stylesheet:', document.querySelector('link[rel="stylesheet"]') ? '✔ linked' : '✘ missing');
  console.groupEnd();
})();


/* ──────────────────────────────────────────────────────────────
   NAVIGATION – Mobile toggle + active link highlighting
   (Exercise 10 — responsive)
   ────────────────────────────────────────────────────────────── */
(function initNav() {
  const toggle   = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  /* Mobile toggle */
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  /* Close nav when any link is clicked */
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );

  /* Active section highlight using IntersectionObserver */
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.style.color = '');
        const a = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (a) a.style.color = 'var(--clr-gold)';
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));
  console.log('✅ Navigation initialised');
})();


/* ──────────────────────────────────────────────────────────────
   EXERCISE 4 — Welcome Banner (ID selector styled in CSS)
   Apply highlight class to strong element via JS
   ────────────────────────────────────────────────────────────── */
(function initBanner() {
  const banner = document.getElementById('welcomeBanner');
  const strong = banner && banner.querySelector('strong');
  if (strong) {
    strong.style.background = 'rgba(255,209,102,0.15)';
    strong.style.borderRadius = '4px';
    strong.style.padding = '0 4px';
  }
  console.log('✅ Exercise 3/4 – #welcomeBanner styled');
})();


/* ──────────────────────────────────────────────────────────────
   EVENTS GRID — Build cards with class="eventCard"
   Exercise 3: every card gets .eventCard class selector
   Exercise 8: margin/padding/border applied in CSS on .eventCard
   ────────────────────────────────────────────────────────────── */
const EVENTS = [
  { tag:'Civic',   title:'Town Hall Meeting',  date:'Jun 5, 2025',  loc:'City Hall',         fee:'Free', color:'#4895ef',
    img:'https://placehold.co/400x220/0a0e1a/4895ef?text=Town+Hall' },
  { tag:'Culture', title:'Community Art Fair', date:'Jun 12, 2025', loc:'Riverside Park',    fee:'₹150', color:'#e63946',
    img:'https://placehold.co/400x220/1a0a0a/e63946?text=Art+Fair' },
  { tag:'Sports',  title:'City Marathon',      date:'Jun 20, 2025', loc:'Stadium Road',      fee:'₹200', color:'#f4a261',
    img:'https://placehold.co/400x220/1a100a/f4a261?text=Marathon' },
  { tag:'Nature',  title:'Garden Festival',    date:'Jul 3, 2025',  loc:'Botanical Gardens', fee:'₹100', color:'#06d6a0',
    img:'https://placehold.co/400x220/0a1a12/06d6a0?text=Garden+Fest' },
  { tag:'Tech',    title:'Tech Workshop',      date:'Jul 15, 2025', loc:'Innovation Hub',    fee:'₹300', color:'#ffd166',
    img:'https://placehold.co/400x220/1a1a0a/ffd166?text=Tech+Workshop' },
  { tag:'Social',  title:'Cultural Night',     date:'Aug 1, 2025',  loc:'Town Square',       fee:'₹50',  color:'#ce93d8',
    img:'https://placehold.co/400x220/12001a/ce93d8?text=Cultural+Night' },
];

(function buildEventsGrid() {
  const grid = document.getElementById('eventsGrid');
  if (!grid) return;

  EVENTS.forEach((ev, i) => {
    /* Exercise 3: each article gets .eventCard class */
    const card = document.createElement('article');
    card.className = 'event-card eventCard';   /* both general card style + eventCard selector */
    card.style.animationDelay = `${i * 0.08}s`;
    card.classList.add('fadeIn');

    card.innerHTML = `
      <img class="event-card-img" src="${ev.img}" alt="${ev.title}" title="${ev.title}" />
      <div class="event-card-body">
        <div class="event-card-tag" style="color:${ev.color}">${ev.tag}</div>
        <div class="event-card-title">${ev.title}</div>
        <div class="event-card-meta">📅 ${ev.date} &nbsp;|&nbsp; 📍 ${ev.loc}</div>
        <span class="event-card-fee">${ev.fee}</span>
      </div>`;

    grid.appendChild(card);
  });

  console.log('✅ Events grid built –', EVENTS.length, 'cards (each with .eventCard class)');
})();


/* ──────────────────────────────────────────────────────────────
   GALLERY — Image lightbox (double-click to enlarge)
   Exercise 7: images live inside the styled table
   ────────────────────────────────────────────────────────────── */
function enlargeImage(img) {
  const overlay  = document.getElementById('lightboxOverlay');
  const lightImg = document.getElementById('lightboxImg');
  lightImg.src = img.src;
  lightImg.alt = img.alt;
  overlay.classList.add('active');
}

function closeLightbox() {
  document.getElementById('lightboxOverlay').classList.remove('active');
}

/* Close lightbox on Escape key */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

console.log('✅ Gallery lightbox ready – double-click any image');


/* ──────────────────────────────────────────────────────────────
   REGISTRATION FORM
   Exercise 8: outline shown via CSS on focus
   ────────────────────────────────────────────────────────────── */
const EVENT_FEES = {
  townhall : 'Free',
  artfair  : '₹150',
  marathon : '₹200',
  garden   : '₹100',
  workshop : '₹300',
};

/* Show fee when event type is selected */
document.getElementById('eventType') &&
document.getElementById('eventType').addEventListener('change', function () {
  const display = document.getElementById('feeDisplay');
  const amount  = document.getElementById('feeAmount');
  if (this.value) {
    amount.textContent = EVENT_FEES[this.value] || '–';
    display.style.display = 'block';
  } else {
    display.style.display = 'none';
  }
});

/* Registration form submit */
function handleRegister(e) {
  if (e) e.preventDefault();
  const name  = (document.getElementById('fullName').value  || '').trim();
  const email = (document.getElementById('email').value     || '').trim();
  const date  = (document.getElementById('eventDate').value || '').trim();
  const type  = (document.getElementById('eventType').value || '').trim();
  const out   = document.getElementById('formOutput');

  if (!name || !email || !date || !type) {
    out.textContent = '⚠️  Please fill in all required fields.';
    out.className   = 'form-output error';
    return;
  }

  const fee = EVENT_FEES[type] || 'Free';
  out.innerHTML = `✅ Registered! <strong>${name}</strong> for <strong>${type}</strong>
    on <strong>${date}</strong>. Fee: <strong>${fee}</strong>.
    Confirmation sent to <strong>${email}</strong>.`;
  out.className = 'form-output success';

  /* sessionStorage – used by Exercise 8/11 debug */
  sessionStorage.setItem('lastRegistration', JSON.stringify({ name, email, date, type, fee }));
  formDirty = false;
  console.log('✅ Registration saved to sessionStorage');
}

document.getElementById('registrationForm') &&
document.getElementById('registrationForm').addEventListener('submit', handleRegister);

/* Track form dirty state for onbeforeunload (Exercise 7-JS) */
let formDirty = false;
document.getElementById('registrationForm') &&
document.getElementById('registrationForm').addEventListener('input', () => { formDirty = true; });


/* ──────────────────────────────────────────────────────────────
   EXERCISE 8 — Box Model Demo: display:none vs visibility:hidden
   ────────────────────────────────────────────────────────────── */
function toggleDisplayBox() {
  const box = document.getElementById('displayBox');
  box.classList.toggle('hidden-display');
  console.log('Exercise 8 – displayBox display:', box.classList.contains('hidden-display') ? 'none' : 'block');
}

function toggleVisibilityBox() {
  const box = document.getElementById('visibilityBox');
  box.classList.toggle('hidden-visibility');
  console.log('Exercise 8 – visibilityBox visibility:', box.classList.contains('hidden-visibility') ? 'hidden' : 'visible');
}


/* ──────────────────────────────────────────────────────────────
   FEEDBACK FORM — Event handlers (blur, change, keyup, click)
   ────────────────────────────────────────────────────────────── */

/* onblur: phone number validation */
function validatePhone(input) {
  const hintId = input.id === 'phone' ? 'phoneHint' : 'fbPhoneHint';
  const hint   = document.getElementById(hintId);
  if (!hint) return;
  const digits = input.value.replace(/\D/g, '');
  if (!input.value) {
    hint.textContent = '';
    hint.className   = 'field-hint';
  } else if (digits.length >= 10 && digits.length <= 13) {
    hint.textContent = '✔ Valid phone number';
    hint.className   = 'field-hint ok';
  } else {
    hint.textContent = '✘ Enter 10–13 digits';
    hint.className   = 'field-hint err';
  }
}

document.getElementById('phone') &&
document.getElementById('phone').addEventListener('blur', function () { validatePhone(this); });

/* onchange: show event fee in feedback form */
function showEventFee(select) {
  const tag = document.getElementById('eventFeeTag');
  if (!tag) return;
  const opt = select.options[select.selectedIndex];
  tag.textContent = select.value
    ? '💰 Event Fee: ' + (opt.getAttribute('data-fee') || '–')
    : '';
}

/* onkeyup / onkeydown: character counter */
function countChars(textarea) {
  const counter = document.getElementById('charCounter');
  if (!counter) return;
  const len = textarea.value.length;
  const max = parseInt(textarea.getAttribute('maxlength')) || 300;
  counter.textContent = `${len} / ${max}`;
  counter.style.color = len >= max * 0.85 ? 'var(--clr-accent)' : '';
}

/* onclick: feedback submit */
function submitFeedback() {
  const event = (document.getElementById('fbEvent').value || '').trim();
  const text  = (document.getElementById('fbText').value  || '').trim();
  const out   = document.getElementById('feedbackOutput');

  if (!event || !text) {
    out.textContent = '⚠️  Please select an event and write your feedback.';
    out.className   = 'form-output error';
    return;
  }

  out.innerHTML = `✅ Thank you! Your feedback for <strong>${event}</strong> has been received.`;
  out.className = 'form-output success';
  console.log('Feedback submitted:', { event, text });
}


/* ──────────────────────────────────────────────────────────────
   VIDEO — oncanplay event
   ────────────────────────────────────────────────────────────── */
function videoReady() {
  const s = document.getElementById('videoStatus');
  if (s) { s.textContent = '▶ Video ready to play!'; s.classList.add('ready'); }
  console.log('✅ Video – oncanplay fired');
}

/* onbeforeunload: warn if form has unsaved data */
window.addEventListener('beforeunload', e => {
  if (formDirty) {
    const msg = 'You have unsaved registration details. Leave anyway?';
    e.preventDefault();
    e.returnValue = msg;
    return msg;
  }
});


/* ──────────────────────────────────────────────────────────────
   PREFERENCES — localStorage + sessionStorage (Exercise 8/11)
   ────────────────────────────────────────────────────────────── */
(function restorePreferences() {
  const saved  = localStorage.getItem('preferredEventType');
  const sel    = document.getElementById('prefEventType');
  const status = document.getElementById('prefStatus');
  if (saved && sel) {
    sel.value = saved;
    if (status) { status.textContent = `🔖 Restored: ${saved}`; status.style.color = 'var(--clr-gold)'; }
  }
  console.log('✅ Preferences – localStorage:', saved || 'none');
})();

function savePreference() {
  const val    = (document.getElementById('prefEventType').value || '').trim();
  const status = document.getElementById('prefStatus');
  if (!val) { status.textContent = '⚠️  Select an event type first.'; status.style.color = 'var(--clr-accent)'; return; }
  localStorage.setItem('preferredEventType', val);
  sessionStorage.setItem('sessionPref', val);
  status.textContent  = `✔ "${val}" saved to localStorage.`;
  status.style.color  = 'var(--clr-green)';
  console.log('Exercise 8 – preference saved:', val);
}

function clearPreferences() {
  localStorage.clear();
  sessionStorage.clear();
  document.getElementById('prefEventType').value = '';
  const s = document.getElementById('prefStatus');
  s.textContent = '🗑 All preferences cleared.';
  s.style.color = 'var(--clr-accent)';
  console.log('Exercise 8 – localStorage & sessionStorage cleared');
}


/* ──────────────────────────────────────────────────────────────
   GEOLOCATION — Exercise 9 (HTML5)
   ────────────────────────────────────────────────────────────── */
const NEARBY_EVENTS = [
  { name:'Town Hall Meeting', dist:'0.8 km', date:'Jun 5',  tag:'Civic'   },
  { name:'Art Fair',          dist:'1.2 km', date:'Jun 12', tag:'Culture' },
  { name:'City Marathon',     dist:'2.0 km', date:'Jun 20', tag:'Sports'  },
  { name:'Garden Festival',   dist:'3.5 km', date:'Jul 3',  tag:'Nature'  },
];

function findLocation() {
  const out    = document.getElementById('locationOutput');
  const nearby = document.getElementById('nearbyEvents');
  out.innerHTML    = '<p class="placeholder-text">📡 Detecting location…</p>';
  nearby.innerHTML = '';

  if (!navigator.geolocation) {
    out.innerHTML = '<div class="location-error">❌ Geolocation not supported by your browser.</div>';
    return;
  }

  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude, accuracy } = pos.coords;
      out.innerHTML = `<div class="location-box">
        <strong>📍 Your Location</strong><br/>
        Latitude: <strong>${latitude.toFixed(5)}</strong><br/>
        Longitude: <strong>${longitude.toFixed(5)}</strong><br/>
        Accuracy: <strong>±${Math.round(accuracy)} m</strong>
      </div>`;

      NEARBY_EVENTS.forEach((ev, i) => {
        const card = document.createElement('div');
        card.className = 'nearby-card';
        card.style.animationDelay = `${i * 0.1}s`;
        card.innerHTML = `<div class="tag">${ev.tag}</div>
          <strong>${ev.name}</strong>
          <p>📅 ${ev.date} | 📍 ${ev.dist} away</p>`;
        nearby.appendChild(card);
      });

      console.log('Geolocation success:', { latitude, longitude, accuracy });
    },
    err => {
      const msgs = { 1:'🔒 Permission denied.', 2:'📡 Position unavailable.', 3:'⏱ Request timed out.' };
      out.innerHTML = `<div class="location-error">${msgs[err.code] || '❌ Unknown error.'}</div>`;
      console.warn('Geolocation error:', err.message);
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
}


/* ──────────────────────────────────────────────────────────────
   SCROLL REVEAL — lightweight IntersectionObserver animation
   ────────────────────────────────────────────────────────────── */
(function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.event-card, .nearby-card, .preferences-card, .form-card, .video-wrapper, .bulletin-columns, .map-card, .box-model-demo'
  );

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('fadeIn');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => obs.observe(el));
})();


/* ──────────────────────────────────────────────────────────────
   EXERCISE 11 — Final debug summary
   ────────────────────────────────────────────────────────────── */
console.group('✅ Exercise 11 – All Modules Loaded');
console.table({
  'Ex 1 – CSS Methods'      : '✔ Inline + Embedded + External',
  'Ex 2 – CSS Syntax'       : '✔ Comments + indentation in style.css',
  'Ex 3 – Selectors'        : '✔ *, h2, #mainHeader, .eventCard, h3+p',
  'Ex 4 – Colors'           : '✔ HEX, RGBA, gradient, bg-image',
  'Ex 5 – Typography'       : '✔ Playfair + Nunito, letter-spacing',
  'Ex 6 – Links & Lists'    : '✔ :link :hover :active :visited, no bullets',
  'Ex 7 – Tables'           : '✔ border-collapse, zebra, center align',
  'Ex 8 – Box Model'        : '✔ margin/padding/border/outline + demo',
  'Ex 9 – Multi-column'     : '✔ column-count:2, column-gap, column-rule',
  'Ex 10 – Media Queries'   : '✔ @media 768px, vw/vh/% units, Flexbox+Grid',
  'Ex 11 – DevTools'        : '✔ console.group, debugger, window.debugPortal',
});
console.groupEnd();
