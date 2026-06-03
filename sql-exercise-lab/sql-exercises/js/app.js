// app.js – UI logic for SQL Exercise Lab

// =====================================================
// PROGRESS (localStorage)
// =====================================================
function getCompleted() {
  try { return JSON.parse(localStorage.getItem('sqllab_completed') || '[]'); }
  catch { return []; }
}

function setCompleted(arr) {
  localStorage.setItem('sqllab_completed', JSON.stringify(arr));
}

function toggleComplete(id) {
  const c = getCompleted();
  const idx = c.indexOf(id);
  if (idx === -1) c.push(id);
  else c.splice(idx, 1);
  setCompleted(c);
  return c.includes(id);
}

function isCompleted(id) {
  return getCompleted().includes(id);
}

function updateProgress() {
  const el = document.getElementById('progressCount');
  if (el) el.textContent = getCompleted().length;
}

// =====================================================
// SYNTAX HIGHLIGHT (simple keyword coloring)
// =====================================================
const SQL_KW = /\b(SELECT|FROM|JOIN|LEFT|RIGHT|INNER|OUTER|ON|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|AS|DISTINCT|AND|OR|NOT|IN|IS|NULL|COUNT|SUM|AVG|MAX|MIN|ROUND|DATE_SUB|DATE_FORMAT|CURDATE|TIMESTAMPDIFF|TIME|GROUP_CONCAT|INTERVAL|DAY|MONTH|MINUTE|CASE|WHEN|THEN|ELSE|END|BY|ASC|DESC|INSERT|UPDATE|DELETE|CREATE|DROP|ALTER|SEPARATOR)\b/g;

function highlightSQL(sql) {
  return sql
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/('.*?')/g, '<span class="str">$1</span>')
    .replace(/--.*$/gm, '<span class="cm">$&</span>')
    .replace(SQL_KW, '<span class="kw">$&</span>')
    .replace(/\b(\d+)\b/g, '<span class="num">$1</span>');
}

// =====================================================
// CATEGORY TAG HTML
// =====================================================
function catTag(cat, small = false) {
  const c = CATEGORIES[cat] || { label: cat, color: '#888' };
  const cls = small ? 'ex-tag tag-bg-' + cat : 'ex-row-cat tag-bg-' + cat;
  return `<span class="${cls}">${c.label}</span>`;
}

// =====================================================
// DASHBOARD GRID
// =====================================================
function renderDashboardGrid() {
  const el = document.getElementById('dashboardGrid');
  if (!el) return;
  el.innerHTML = EXERCISES.map(ex => `
    <div class="ex-card ${isCompleted(ex.id) ? 'completed' : ''}"
         onclick="openModal(${ex.id})" data-id="${ex.id}">
      <div class="ex-num">Exercise ${String(ex.id).padStart(2, '0')}</div>
      <div class="ex-title">${ex.title}</div>
      ${catTag(ex.category, true)}
    </div>
  `).join('');
}

// =====================================================
// EXERCISES LIST (exercises.html)
// =====================================================
let currentFilter = 'all';
let currentSearch = '';

function renderExercisesList(filter = currentFilter, search = currentSearch) {
  const el = document.getElementById('exercisesList');
  if (!el) return;

  let data = EXERCISES;
  if (filter !== 'all') data = data.filter(e => e.category === filter);
  if (search.trim()) {
    const q = search.toLowerCase();
    data = data.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.problem.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
    );
  }

  if (data.length === 0) {
    el.innerHTML = `<div style="text-align:center;padding:48px;color:var(--text3);font-family:var(--font-mono);">No exercises match your search.</div>`;
    return;
  }

  el.innerHTML = data.map(ex => `
    <div class="exercise-row ${isCompleted(ex.id) ? 'completed' : ''}"
         onclick="openModal(${ex.id})" data-id="${ex.id}">
      <div class="ex-row-header">
        <span class="ex-row-num">${String(ex.id).padStart(2, '0')}</span>
        <span class="ex-row-title">${ex.title}</span>
        ${catTag(ex.category)}
        <span class="ex-row-check">${isCompleted(ex.id) ? '✓' : ''}</span>
      </div>
    </div>
  `).join('');
}

function filterByCategory(cat) {
  currentFilter = cat;
  // Update chips
  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('active', c.dataset.cat === cat);
  });
  renderExercisesList();
}

function initFilters() {
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      filterByCategory(chip.dataset.cat);
    });
  });

  // Sidebar category links
  document.querySelectorAll('.cat-filter').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      filterByCategory(link.dataset.cat);
    });
  });
}

function initSearch() {
  const input = document.getElementById('searchBox');
  if (!input) return;
  input.addEventListener('input', () => {
    currentSearch = input.value;
    renderExercisesList();
  });
}

// =====================================================
// MODAL
// =====================================================
let currentModalId = null;

function openModal(id) {
  const ex = EXERCISES.find(e => e.id === id);
  if (!ex) return;
  currentModalId = id;

  document.getElementById('modalNum').textContent = `Exercise ${String(id).padStart(2,'0')} · ${CATEGORIES[ex.category]?.label}`;
  document.getElementById('modalTitle').textContent = ex.title;
  document.getElementById('modalProblem').textContent = ex.problem;
  document.getElementById('modalSQL').innerHTML = highlightSQL(ex.sql);
  document.getElementById('modalExplanation').textContent = ex.explanation;

  const completeBtn = document.getElementById('completeBtn');
  updateCompleteBtnState(completeBtn, isCompleted(id));

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
  currentModalId = null;
}

function updateCompleteBtnState(btn, isMarked) {
  if (!btn) return;
  btn.textContent = isMarked ? '✓ Completed!' : '✓ Mark Complete';
  btn.classList.toggle('marked', isMarked);
}

function initModal() {
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;

  document.getElementById('modalClose').addEventListener('click', closeModal);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') navigateModal(1);
    if (e.key === 'ArrowLeft') navigateModal(-1);
  });

  document.getElementById('prevBtn').addEventListener('click', () => navigateModal(-1));
  document.getElementById('nextBtn').addEventListener('click', () => navigateModal(1));

  document.getElementById('completeBtn').addEventListener('click', () => {
    if (!currentModalId) return;
    const nowComplete = toggleComplete(currentModalId);
    updateCompleteBtnState(document.getElementById('completeBtn'), nowComplete);
    updateProgress();
    // Refresh row/card styling
    refreshCardState(currentModalId, nowComplete);
  });

  // Copy button
  document.getElementById('copyBtn').addEventListener('click', () => {
    const ex = EXERCISES.find(e => e.id === currentModalId);
    if (!ex) return;
    navigator.clipboard.writeText(ex.sql).then(() => {
      const btn = document.getElementById('copyBtn');
      btn.textContent = '✓ Copied!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = '⧉ Copy';
        btn.classList.remove('copied');
      }, 2000);
    });
  });
}

function navigateModal(dir) {
  if (!currentModalId) return;
  const visibleExercises = getVisibleExercises();
  const idx = visibleExercises.findIndex(e => e.id === currentModalId);
  const newIdx = idx + dir;
  if (newIdx >= 0 && newIdx < visibleExercises.length) {
    openModal(visibleExercises[newIdx].id);
  }
}

function getVisibleExercises() {
  let data = EXERCISES;
  if (currentFilter !== 'all') data = data.filter(e => e.category === currentFilter);
  if (currentSearch.trim()) {
    const q = currentSearch.toLowerCase();
    data = data.filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.problem.toLowerCase().includes(q)
    );
  }
  return data;
}

function refreshCardState(id, isMarked) {
  // Update exercise rows
  document.querySelectorAll(`[data-id="${id}"]`).forEach(el => {
    el.classList.toggle('completed', isMarked);
    const check = el.querySelector('.ex-row-check');
    if (check) check.textContent = isMarked ? '✓' : '';
  });
}

// =====================================================
// SIDEBAR TOGGLE (mobile)
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    document.addEventListener('click', e => {
      if (!sidebar.contains(e.target) && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
      }
    });
  }
});
