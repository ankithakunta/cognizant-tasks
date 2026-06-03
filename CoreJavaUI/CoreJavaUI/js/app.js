// ── State ──
const DONE_KEY = 'java_ex_done';
let donSet = new Set(JSON.parse(localStorage.getItem(DONE_KEY) || '[]'));
let currentId = null;
let filterCat = 'all';
let searchQ = '';

// ── Utils ──
function showOutput(id, text, isError = false) {
  const el = document.getElementById(id);
  if (!el) return;
  el.className = 'output-box visible' + (isError ? ' error' : '');
  el.textContent = text;
}
window.showOutput = showOutput;

function saveDone() {
  localStorage.setItem(DONE_KEY, JSON.stringify([...donSet]));
}

function updateProgress() {
  const d = donSet.size, t = exercises.length;
  const pct = Math.round(d / t * 100);
  document.getElementById('progressBadge').textContent = `${d} / ${t} done`;
  document.getElementById('statDone').textContent = d;
  document.getElementById('statPct').textContent = pct + '%';
}

// ── Sidebar ──
function buildSidebar() {
  const list = document.getElementById('exerciseList');
  list.innerHTML = '';
  exercises.forEach(ex => {
    const visible = (filterCat === 'all' || ex.cat === filterCat) &&
      (searchQ === '' || ex.title.toLowerCase().includes(searchQ));
    const done = donSet.has(ex.id);
    const li = document.createElement('div');
    li.className = `ex-item${done ? ' done' : ''}${currentId === ex.id ? ' active' : ''}${visible ? '' : ' hidden'}`;
    li.innerHTML = `<span class="ex-num">${String(ex.id).padStart(2, '0')}</span><span class="ex-title">${ex.title}</span>`;
    li.onclick = () => loadExercise(ex.id);
    list.appendChild(li);
  });
}

// ── Exercise Panel ──
function loadExercise(id) {
  currentId = id;
  const ex = exercises.find(e => e.id === id);
  if (!ex) return;

  document.getElementById('breadcrumb').textContent = `Exercise ${id} › ${ex.title}`;
  buildSidebar();

  const done = donSet.has(id);
  const content = document.getElementById('mainContent');
  content.innerHTML = `
    <div class="ex-panel">
      <div class="ex-header">
        <div class="ex-number-big">#${String(id).padStart(2,'0')}</div>
        <div class="ex-heading">
          <h2>${ex.title}</h2>
          <div class="objective">${ex.objective}</div>
          <span class="cat-tag">${ex.cat}</span>
        </div>
      </div>

      <div class="instructions">
        <h4>Instructions</h4>
        <ul>${ex.instructions.map(i => `<li>${i}</li>`).join('')}</ul>
      </div>

      <div class="code-block">
        <div class="code-block-header">
          <span class="code-lang">Java</span>
          <button class="copy-btn" onclick="copyCode(this, ${id})">Copy</button>
        </div>
        <pre id="codeBlock${id}">${ex.code}</pre>
      </div>

      <div class="interactive-section" id="interactivePanel${id}">
        <h3>⏳ Loading...</h3>
      </div>

      <div class="done-row">
        <button class="mark-done-btn${done ? ' done-state' : ''}" id="doneBtn${id}" onclick="toggleDone(${id})">
          ${done ? '✅ Completed' : '○  Mark as Done'}
        </button>
        <span style="font-size:12px;color:var(--text3);font-family:var(--font-mono)">
          ${done ? 'Great job!' : 'Complete the exercise to mark it done.'}
        </span>
      </div>
    </div>`;

  // Render interactive widget
  const panel = document.getElementById(`interactivePanel${id}`);
  ex.interactive(panel);

  // Scroll to top
  content.scrollTop = 0;
}

// ── Copy code ──
window.copyCode = function(btn, id) {
  const el = document.getElementById(`codeBlock${id}`);
  const text = el.innerText;
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
  });
};

// ── Mark done ──
window.toggleDone = function(id) {
  if (donSet.has(id)) return; // once done, stays done
  donSet.add(id);
  saveDone();
  updateProgress();
  buildSidebar();

  const btn = document.getElementById(`doneBtn${id}`);
  if (btn) {
    btn.textContent = '✅ Completed';
    btn.classList.add('done-state');
    btn.nextElementSibling.textContent = 'Great job!';
  }
};

// ── Filters ──
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterCat = btn.dataset.cat;
    buildSidebar();
  };
});

document.getElementById('searchInput').addEventListener('input', e => {
  searchQ = e.target.value.toLowerCase().trim();
  buildSidebar();
});

// ── Init ──
buildSidebar();
updateProgress();
