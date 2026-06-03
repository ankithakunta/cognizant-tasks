// ============================================================
// ui.js — DOM Manipulation & Rendering
// Exercises: 6, 7, 8, 10, 14 (jQuery)
// ============================================================

"use strict";

// ---- Toast Notification ----
function showToast(message, type = "success", duration = 3500) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast ${type}`;
  setTimeout(() => toast.classList.add("hidden"), duration);
}

// ---- Exercise 7: Build Event Card using createElement ----

/**
 * Create a DOM event card element
 * @param {CommunityEvent} event
 * @returns {HTMLElement}
 */
function createEventCard(event) {
  const avail = event.checkAvailability();
  const pct   = seatPercentage(event);
  const isPast = !isUpcoming(event.date);
  const isRegistered = registeredEventIds.has(event.id);
  const isLow = event.seats <= 10 && event.seats > 0;

  // Card container
  const card = document.createElement("div");
  card.className = "event-card" + (isPast ? " past" : "");
  card.dataset.eventId = event.id;

  // Coloured top banner
  const banner = document.createElement("div");
  banner.className = "card-banner";
  card.appendChild(banner);

  // Card body
  const body = document.createElement("div");
  body.className = "card-body";

  // Meta row: category + date
  const meta = document.createElement("div");
  meta.className = "card-meta";

  const catTag = document.createElement("span");
  catTag.className = "card-category";
  catTag.textContent = `${categoryIcon(event.category)} ${event.category}`;
  meta.appendChild(catTag);

  const dateEl = document.createElement("span");
  dateEl.className = "card-date";
  dateEl.textContent = formatDate(event.date);
  meta.appendChild(dateEl);

  body.appendChild(meta);

  // Exercise 6: .map() to format display card title
  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = event.toDisplayCard();
  body.appendChild(title);

  // Location
  const loc = document.createElement("p");
  loc.className = "card-location";
  loc.textContent = event.locationDisplay;
  body.appendChild(loc);

  // Price
  const price = document.createElement("p");
  price.style.cssText = "font-size:0.85rem; font-weight:600; color: var(--accent)";
  price.textContent = formatPrice(event.price);
  body.appendChild(price);

  card.appendChild(body);

  // Card footer: seat bar + register button
  const footer = document.createElement("div");
  footer.className = "card-footer";

  // Seat indicator
  const seatWrap = document.createElement("div");
  seatWrap.className = "seat-indicator";

  const bar = document.createElement("div");
  bar.className = "seat-bar";
  const fill = document.createElement("div");
  fill.className = "seat-fill" + (isLow ? " low" : "");
  fill.style.width = pct + "%";
  bar.appendChild(fill);
  seatWrap.appendChild(bar);

  const seatTxt = document.createElement("span");
  seatTxt.className = "seat-text";
  seatTxt.textContent = isPast ? "Event ended" : seatLabel(event);
  seatWrap.appendChild(seatTxt);
  footer.appendChild(seatWrap);

  // Register Button (Exercise 8: onclick)
  const btn = document.createElement("button");
  btn.className = "btn-register" + (isRegistered ? " registered" : "");
  btn.dataset.eventId = event.id;

  if (isPast)         { btn.textContent = "Past Event"; btn.disabled = true; }
  else if (!avail.available && avail.reason === "full") { btn.textContent = "Sold Out"; btn.disabled = true; }
  else if (isRegistered) { btn.textContent = "✓ Registered"; btn.disabled = true; }
  else                { btn.textContent = "Register →"; }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!isPast && avail.available && !isRegistered) {
      // Pre-fill the form and scroll to it
      document.getElementById("eventSelect").value = event.id;
      document.getElementById("register-section").scrollIntoView({ behavior: "smooth" });
    }
  });

  footer.appendChild(btn);
  card.appendChild(footer);

  // Click anywhere on card → open modal
  card.addEventListener("click", () => openEventModal(event));

  return card;
}

// ---- Exercise 7: Render all events to the grid ----

/**
 * Render a list of events to the DOM grid.
 * Applies if-else to hide past or full events based on filter.
 * @param {CommunityEvent[]} events
 * @param {boolean} showPast — include past events
 */
function renderEvents(events, showPast = true) {
  const grid     = document.getElementById("eventsGrid");
  const noResult = document.getElementById("noResults");
  const countLbl = document.getElementById("eventCount");

  grid.innerHTML = "";

  // Exercise 3: Filter — only show valid events
  const filtered = events.filter(ev => {
    if (!showPast && !isUpcoming(ev.date)) return false; // hide past
    return true;
  });

  countLbl.textContent = `${filtered.length} event${filtered.length !== 1 ? "s" : ""} found`;

  if (filtered.length === 0) {
    noResult.classList.remove("hidden");
    return;
  }
  noResult.classList.add("hidden");

  // Exercise 3: forEach loop through event list
  filtered.forEach(event => {
    const card = createEventCard(event);
    grid.appendChild(card);
  });
}

// ---- Populate event select dropdown ----
function populateEventSelect() {
  const sel = document.getElementById("eventSelect");
  // Clear existing options except placeholder
  sel.innerHTML = '<option value="">-- Choose an event --</option>';

  // Exercise 6: filter() + forEach()
  allEvents
    .filter(ev => ev.checkAvailability().available)
    .forEach(ev => {
      const opt = document.createElement("option");
      opt.value = ev.id;
      opt.textContent = `${categoryIcon(ev.category)} ${ev.name} · ${formatDate(ev.date)}`;
      sel.appendChild(opt);
    });
}

// ---- Modal ----
function openEventModal(event) {
  const modal   = document.getElementById("eventModal");
  const content = document.getElementById("modalContent");
  const avail   = event.checkAvailability();

  content.innerHTML = `
    <div class="modal-event-title">${event.toDisplayCard()}</div>
    <div class="modal-detail"><strong>📅 Date:</strong> ${formatDate(event.date)}</div>
    <div class="modal-detail"><strong>⌖ Location:</strong> ${event.locationDisplay}</div>
    <div class="modal-detail"><strong>🏷 Category:</strong> ${event.category}</div>
    <div class="modal-detail"><strong>💰 Price:</strong> ${formatPrice(event.price)}</div>
    <div class="modal-detail"><strong>👤 Organizer:</strong> ${event.organizer}</div>
    <div class="modal-detail"><strong>🪑 Seats:</strong> ${avail.available ? seatLabel(event) : "Sold Out"}</div>
    <p class="modal-desc">${event.description}</p>
    <div class="modal-actions">
      ${avail.available && !registeredEventIds.has(event.id)
        ? `<button class="btn-primary" id="modalRegisterBtn" data-event-id="${event.id}">Reserve Seat</button>`
        : registeredEventIds.has(event.id)
          ? `<button class="btn-primary" disabled>✓ Already Registered</button>`
          : `<button class="btn-primary" disabled>Not Available</button>`
      }
      <button class="btn-outline" id="modalCloseBtn">Close</button>
    </div>
  `;

  modal.classList.remove("hidden");

  const regBtn = document.getElementById("modalRegisterBtn");
  if (regBtn) {
    regBtn.addEventListener("click", () => {
      document.getElementById("eventSelect").value = event.id;
      closeModal();
      document.getElementById("register-section").scrollIntoView({ behavior: "smooth" });
    });
  }
  document.getElementById("modalCloseBtn")?.addEventListener("click", closeModal);
}

function closeModal() {
  document.getElementById("eventModal").classList.add("hidden");
}

// ---- Registrations Table ----
function renderRegistrationsTable() {
  const container = document.getElementById("registrationsContainer");
  const badge     = document.getElementById("regCount");

  badge.textContent = `${registrations.length} Registered`;

  if (registrations.length === 0) {
    container.innerHTML = '<p class="empty-state">No registrations yet. Register for an event above!</p>';
    return;
  }

  // jQuery fadeIn (Exercise 14)
  const table = document.createElement("table");
  table.className = "registrations-table";
  table.innerHTML = `
    <thead>
      <tr>
        <th>#</th><th>Name</th><th>Email</th><th>Event</th>
        <th>Date</th><th>Confirmation</th><th>Action</th>
      </tr>
    </thead>
    <tbody id="regTableBody"></tbody>
  `;

  const tbody = table.querySelector("#regTableBody");

  registrations.forEach((reg, idx) => {
    const tr = document.createElement("tr");
    tr.dataset.regId = reg.id;
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${reg.name}</td>
      <td>${reg.email}</td>
      <td>${categoryIcon(reg.category)} ${reg.eventName}</td>
      <td>${formatDate(reg.date)}</td>
      <td><code>${reg.confirmationId}</code></td>
      <td><button class="btn-cancel" data-reg-id="${reg.id}">Cancel</button></td>
    `;
    tbody.appendChild(tr);
  });

  container.innerHTML = "";
  container.appendChild(table);

  // Attach cancel handlers
  tbody.querySelectorAll(".btn-cancel").forEach(btn => {
    btn.addEventListener("click", () => {
      const regId = Number(btn.dataset.regId);
      handleCancelRegistration(regId);
    });
  });

  // Exercise 14: jQuery fadeIn
  if (typeof $ !== "undefined") {
    $(container).hide().fadeIn(400);
  }
}

// ---- Form Field Errors ----
function clearFormErrors() {
  ["nameError", "emailError", "eventError"].forEach(id => {
    document.getElementById(id).textContent = "";
  });
  ["userName", "userEmail", "eventSelect"].forEach(id => {
    document.getElementById(id).classList.remove("error");
  });
}

function showFormErrors(errors) {
  if (errors.name)  { document.getElementById("nameError").textContent  = errors.name;  document.getElementById("userName").classList.add("error"); }
  if (errors.email) { document.getElementById("emailError").textContent = errors.email; document.getElementById("userEmail").classList.add("error"); }
  if (errors.event) { document.getElementById("eventError").textContent = errors.event; document.getElementById("eventSelect").classList.add("error"); }
}

function showFormMessage(msg, type) {
  const el = document.getElementById("formMessage");
  el.textContent = msg;
  el.className = `form-message ${type}`;
}

function hideFormMessage() {
  document.getElementById("formMessage").className = "form-message hidden";
}

// ---- Update hero stats ----
function updateHeroStats() {
  const stats = getPortalStats();
  const sE = document.getElementById("statEvents");
  const sS = document.getElementById("statSeats");
  const sC = document.getElementById("statCats");
  animateCounter(sE, stats.eventCount);
  animateCounter(sS, stats.seatsLeft);
  animateCounter(sC, stats.categoryCount);
}
