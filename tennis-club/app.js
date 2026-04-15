/* ─── Data ─────────────────────────────────────────────────── */

const DEFAULT_EVENTS = [
  { id: 1,  date: '2026-04-15', title: 'Committee Meeting',   time: '19:30', description: 'Monthly committee meeting. Members may attend as observers.' },
  { id: 2,  date: '2026-04-18', title: 'Club Championship',   time: '10:00', description: 'Annual club championship qualifier round. All skill levels welcome.' },
  { id: 3,  date: '2026-04-20', title: 'Junior Training',     time: '14:00', description: 'Weekly junior training session for ages 8–16. Bring a racket and water.' },
  { id: 4,  date: '2026-04-22', title: "Ladies' Evening",     time: '18:00', description: 'Social doubles evening for ladies members. Refreshments provided.' },
  { id: 5,  date: '2026-04-25', title: "Men's Doubles",       time: '09:00', description: "Men's doubles round-robin tournament. Sign up with the club office." },
  { id: 6,  date: '2026-04-27', title: 'Club Practice',       time: '11:00', description: 'Open club practice session for all members. Courts 1–4 reserved.' },
  { id: 7,  date: '2026-05-02', title: 'Beginners Clinic',    time: '10:00', description: 'Free introductory session for new and prospective members.' },
  { id: 8,  date: '2026-05-08', title: 'Spring Tournament',   time: '09:00', description: 'Annual spring tournament. Pre-registration required via the club office.' },
  { id: 9,  date: '2026-05-15', title: 'Club BBQ & Social',   time: '13:00', description: 'Annual club BBQ and social event. Families welcome.' },
];

const ADMIN_PASSWORD = 'tennis2026';
const STORAGE_KEY    = 'atc_events_v1';
const MONTH_NAMES    = ['January','February','March','April','May','June',
                        'July','August','September','October','November','December'];

/* ─── State ────────────────────────────────────────────────── */

let events       = [];
let isAdmin      = false;
let calMonth     = new Date().getMonth();
let calYear      = new Date().getFullYear();
let selectedDate = formatDate(new Date());   // pre-select today
let editingEvent = null;                     // event object being edited, or null

/* ─── Helpers ──────────────────────────────────────────────── */

function formatDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function formatDateLong(ds) {
  const [y, m, d] = ds.split('-').map(Number);
  return new Date(y, m-1, d).toLocaleDateString('en-GB', { weekday:'long', day:'numeric', month:'long' });
}

function eventsForDate(ds) {
  return events.filter(e => e.date === ds).sort((a,b) => a.time.localeCompare(b.time));
}

function nextId() {
  return events.length ? Math.max(...events.map(e => e.id)) + 1 : 1;
}

function safe(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(str));
  return d.innerHTML;
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

/* ─── Calendar rendering ───────────────────────────────────── */

function renderCalendar() {
  document.getElementById('month-year').textContent = `${MONTH_NAMES[calMonth]} ${calYear}`;

  const grid    = document.getElementById('cal-grid');
  const todayDs = formatDate(new Date());

  // Remove old day cells (keep the 7 day-header divs at the top)
  grid.querySelectorAll('.day-cell').forEach(el => el.remove());

  const firstDow  = (new Date(calYear, calMonth, 1).getDay() + 6) % 7; // Mon=0
  const daysInMon = new Date(calYear, calMonth + 1, 0).getDate();

  for (let i = 0; i < firstDow; i++) {
    const empty = document.createElement('div');
    empty.className = 'day-cell empty';
    grid.appendChild(empty);
  }

  for (let d = 1; d <= daysInMon; d++) {
    const ds  = formatDate(new Date(calYear, calMonth, d));
    const evs = eventsForDate(ds);

    const cell = document.createElement('div');
    cell.className = 'day-cell'
      + (ds === todayDs      ? ' today'    : '')
      + (ds === selectedDate ? ' selected' : '');

    // Day number
    const num = document.createElement('span');
    num.textContent = d;
    cell.appendChild(num);

    // Event dots
    if (evs.length) {
      const dots = document.createElement('div');
      dots.className = 'event-dots';
      for (let k = 0; k < Math.min(evs.length, 3); k++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        dots.appendChild(dot);
      }
      cell.appendChild(dots);
    }

    // Admin + button
    const addBtn = document.createElement('button');
    addBtn.className = 'day-add-btn';
    addBtn.textContent = '+';
    addBtn.title = 'Add event';
    addBtn.addEventListener('click', e => { e.stopPropagation(); openEventModal(ds, null); });
    cell.appendChild(addBtn);

    cell.addEventListener('click', () => {
      selectedDate = ds;
      renderCalendar();
      renderEventPanel();
    });

    grid.appendChild(cell);
  }
}

/* ─── Event panel ──────────────────────────────────────────── */

function renderEventPanel() {
  const panel = document.getElementById('event-panel');

  if (!selectedDate) {
    panel.innerHTML = `
      <div class="event-placeholder">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span>Select a date to see events</span>
      </div>`;
    return;
  }

  const evs = eventsForDate(selectedDate);
  const adminBtn = isAdmin
    ? `<button class="admin-add-btn" onclick="openEventModal('${selectedDate}', null)">+ Add Event</button>`
    : '';

  const items = evs.length
    ? evs.map(ev => `
        <div class="event-item">
          <span class="event-time">${safe(ev.time)}</span>
          <div class="event-body">
            <h4>${safe(ev.title)}</h4>
            <p>${safe(ev.description)}</p>
          </div>
          <div class="event-actions">
            <button class="event-edit-btn" onclick="openEventModal('${ev.date}', ${ev.id})">Edit</button>
            <button class="event-del-btn"  onclick="deleteEvent(${ev.id})">Delete</button>
          </div>
        </div>`).join('')
    : '<p class="no-events">No events scheduled for this day.</p>';

  panel.innerHTML = `
    <div class="event-panel-header">
      <span>${formatDateLong(selectedDate)}</span>
      ${adminBtn}
    </div>
    <div class="event-list">${items}</div>`;
}

/* ─── Admin ────────────────────────────────────────────────── */

function toggleAdmin() {
  if (isAdmin) {
    isAdmin = false;
    document.getElementById('admin-btn').textContent = 'Admin';
    document.getElementById('admin-btn').classList.remove('active');
    document.getElementById('admin-status').textContent = '';
    document.getElementById('events').classList.remove('admin-mode');
    renderEventPanel();
  } else {
    showAdminModal();
  }
}

function showAdminModal() {
  document.getElementById('admin-pw').value = '';
  document.getElementById('admin-pw-error').classList.add('hidden');
  document.getElementById('admin-modal').classList.remove('hidden');
  setTimeout(() => document.getElementById('admin-pw').focus(), 50);
}

function submitAdminLogin() {
  const pw = document.getElementById('admin-pw').value;
  if (pw === ADMIN_PASSWORD) {
    isAdmin = true;
    document.getElementById('admin-modal').classList.add('hidden');
    document.getElementById('admin-btn').textContent = 'Admin ✓';
    document.getElementById('admin-btn').classList.add('active');
    document.getElementById('admin-status').textContent = 'Admin Mode';
    document.getElementById('events').classList.add('admin-mode');
    renderEventPanel();
  } else {
    document.getElementById('admin-pw-error').classList.remove('hidden');
    document.getElementById('admin-pw').value = '';
    document.getElementById('admin-pw').focus();
  }
}

/* ─── Event modal ──────────────────────────────────────────── */

function openEventModal(ds, id) {
  editingEvent = id !== null ? events.find(e => e.id === id) || null : null;

  document.getElementById('event-modal-title').textContent = editingEvent ? 'Edit Event' : 'Add Event';
  document.getElementById('ev-title').value = editingEvent?.title       || '';
  document.getElementById('ev-date').value  = editingEvent?.date        || ds;
  document.getElementById('ev-time').value  = editingEvent?.time        || '10:00';
  document.getElementById('ev-desc').value  = editingEvent?.description || '';
  document.getElementById('event-modal').classList.remove('hidden');
  setTimeout(() => document.getElementById('ev-title').focus(), 50);
}

function submitEventForm() {
  const title = document.getElementById('ev-title').value.trim();
  const date  = document.getElementById('ev-date').value;
  const time  = document.getElementById('ev-time').value;
  const desc  = document.getElementById('ev-desc').value.trim();

  if (!title || !date || !time) { alert('Please fill in title, date, and time.'); return; }

  if (editingEvent) {
    const idx = events.findIndex(e => e.id === editingEvent.id);
    if (idx !== -1) events[idx] = { ...editingEvent, title, date, time, description: desc };
  } else {
    events.push({ id: nextId(), title, date, time, description: desc });
  }

  save();
  closeEventModal();

  // Navigate calendar to the saved date
  const [y, m] = date.split('-').map(Number);
  calYear  = y;
  calMonth = m - 1;
  selectedDate = date;
  renderCalendar();
  renderEventPanel();
}

function closeEventModal() {
  document.getElementById('event-modal').classList.add('hidden');
  editingEvent = null;
}

function deleteEvent(id) {
  if (!confirm('Delete this event?')) return;
  events = events.filter(e => e.id !== id);
  save();
  renderCalendar();
  renderEventPanel();
}

/* ─── Contact form ─────────────────────────────────────────── */

function handleContactSubmit(e) {
  e.preventDefault();
  document.getElementById('form-success').classList.remove('hidden');
  e.target.reset();
  setTimeout(() => document.getElementById('form-success').classList.add('hidden'), 5000);
}

/* ─── Scroll ───────────────────────────────────────────────── */

function scrollTo(id) {
  const el        = document.getElementById(id);
  const container = document.querySelector('.scroll-container');
  if (el && container) container.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
}

/* ─── Boot ─────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  // Load events
  const stored = localStorage.getItem(STORAGE_KEY);
  events = stored ? JSON.parse(stored) : [...DEFAULT_EVENTS];

  // Calendar navigation
  document.getElementById('prev-month').addEventListener('click', () => {
    if (--calMonth < 0) { calMonth = 11; calYear--; }
    renderCalendar();
  });
  document.getElementById('next-month').addEventListener('click', () => {
    if (++calMonth > 11) { calMonth = 0; calYear++; }
    renderCalendar();
  });

  // Admin modal keyboard
  document.getElementById('admin-pw').addEventListener('keydown', e => {
    if (e.key === 'Enter')  submitAdminLogin();
    if (e.key === 'Escape') document.getElementById('admin-modal').classList.add('hidden');
  });

  // Event modal keyboard
  document.getElementById('ev-title').addEventListener('keydown', e => {
    if (e.key === 'Escape') closeEventModal();
  });

  // Overlay click-to-close
  document.getElementById('admin-modal').addEventListener('click', e => {
    if (e.target === e.currentTarget) e.currentTarget.classList.add('hidden');
  });
  document.getElementById('event-modal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeEventModal();
  });

  renderCalendar();
  renderEventPanel();
});
