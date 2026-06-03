// ============================================================
// main.js — Application Entry Point
// Exercises: 1, 8, 9, 13, 14
// ============================================================

"use strict";

// Exercise 1: Log welcome message
console.log("Welcome to the Community Portal");

// ---- Current filter state ----
let currentFilters = {
  category: "all",
  location: "all",
  query: ""
};

// ---- Exercise 9: Async/Await — Load events from mock API ----
async function loadEvents() {
  const spinner = document.getElementById("loadingSpinner");
  const grid    = document.getElementById("eventsGrid");
  spinner.classList.remove("hidden");
  grid.innerHTML = "";

  try {
    // Exercise 9: async/await with loading spinner
    const rawEvents = await mockFetchEvents();

    // Exercise 6: .map() to construct CommunityEvent objects from raw data
    allEvents = rawEvents.map(data => new CommunityEvent(data));

    // Exercise 5: inspect first event's keys/values
    if (allEvents.length > 0) inspectEvent(allEvents[0]);

    spinner.classList.add("hidden");
    renderEvents(allEvents);
    populateEventSelect();
    updateHeroStats();

  } catch (err) {
    // Exercise 3 & 9: catch error and handle gracefully
    spinner.classList.add("hidden");
    console.error("Failed to load events:", err);
    document.getElementById("eventsGrid").innerHTML =
      `<p style="color:var(--danger); padding:2rem;">⚠ Failed to load events. Please refresh.</p>`;
  }
}

// ---- Apply current filters and re-render ----
function applyFilters() {
  const filtered = getFilteredEvents(currentFilters);
  renderEvents(filtered);
}

// ---- Handle Registration Form Submit ----
async function handleRegisterSubmit() {
  clearFormErrors();
  hideFormMessage();

  const name    = document.getElementById("userName").value;
  const email   = document.getElementById("userEmail").value;
  const eventId = document.getElementById("eventSelect").value;

  // Show spinner on button (Exercise 9)
  const btn      = document.getElementById("registerBtn");
  const label    = btn.querySelector(".btn-label");
  const spinner  = btn.querySelector(".btn-spinner");
  btn.disabled   = true;
  label.textContent = "Processing...";
  spinner.classList.remove("hidden");

  try {
    // Exercise 11: preventDefault happens on the click, not real form submit
    // Exercise 12: POST via mock API (inside registerUser)
    const reg = await registerUser(name, email, eventId);

    // On success
    showFormMessage(`✅ Registration confirmed! ID: ${reg.confirmationId}`, "success");
    showToast(`🎉 You're registered for "${reg.eventName}"!`, "success");

    // Clear form
    document.getElementById("userName").value  = "";
    document.getElementById("userEmail").value = "";
    document.getElementById("eventSelect").value = "";

    // Update UI
    applyFilters();
    populateEventSelect();
    renderRegistrationsTable();
    updateHeroStats();

  } catch (err) {
    // Exercise 3: catch and display errors
    if (err.type === "validation") {
      showFormErrors(err.errors);
    } else {
      const msg = err.message || "Registration failed. Please try again.";
      showFormMessage(`❌ ${msg}`, "error");
      showToast(msg, "error");
      console.error("Registration error:", err);
    }
  } finally {
    // Always re-enable button
    btn.disabled  = false;
    label.textContent = "Reserve My Seat";
    spinner.classList.add("hidden");
  }
}

// ---- Cancel Registration Handler ----
function handleCancelRegistration(regId) {
  // Exercise 3: try-catch
  try {
    const reg = cancelRegistration(regId);
    showToast(`Cancelled registration for "${reg.eventName}".`, "error");
    applyFilters();
    populateEventSelect();
    renderRegistrationsTable();
    updateHeroStats();
  } catch (err) {
    showToast("Could not cancel registration. " + err.message, "error");
  }
}

// ============================================================
// Exercise 8: EVENT LISTENERS — Responding to User Actions
// ============================================================

// Exercise 8: keydown — quick search by name
document.getElementById("searchInput").addEventListener("keydown", debounce(function () {
  currentFilters.query = this.value;
  applyFilters();
}, 300));

// Exercise 8: onchange — filter by category
document.getElementById("categoryFilter").addEventListener("change", function () {
  currentFilters.category = this.value;
  applyFilters();
});

// Exercise 8: onchange — filter by location
document.getElementById("locationFilter").addEventListener("change", function () {
  currentFilters.location = this.value;
  applyFilters();
});

// Clear filters
document.getElementById("clearFilters").addEventListener("click", () => {
  currentFilters = { category: "all", location: "all", query: "" };
  document.getElementById("categoryFilter").value = "all";
  document.getElementById("locationFilter").value = "all";
  document.getElementById("searchInput").value    = "";
  applyFilters();
});

// Exercise 11: Prevent default submit behavior + validate
document.getElementById("registerBtn").addEventListener("click", (e) => {
  e.preventDefault(); // Exercise 11: prevent default
  handleRegisterSubmit();
});

// Modal close
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("eventModal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("eventModal")) closeModal();
});

// Clear all registrations
document.getElementById("clearRegistrations").addEventListener("click", () => {
  if (!registrations.length) return;
  if (!confirm("Clear all registrations? This cannot be undone.")) return;

  // Clone and clear
  [...registrations].forEach(reg => {
    try { cancelRegistration(reg.id); } catch {}
  });
  applyFilters();
  populateEventSelect();
  renderRegistrationsTable();
  updateHeroStats();
  showToast("All registrations cleared.", "error");
});

// Theme toggle (Exercise 10: const/let, DOM)
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  document.getElementById("themeToggle").textContent = isLight ? "☀" : "☾";
});

// Exercise 14: jQuery — Register button click (alternative handler via jQuery)
$(document).ready(function () {
  // jQuery fadeIn/fadeOut on event cards (Exercise 14)
  $(document).on("mouseenter", ".event-card", function () {
    $(this).find(".btn-register").stop(true).fadeIn(150);
  });

  // Exercise 14: $('#registerBtn').click(...) — additional jQuery listener
  $("#registerBtn").on("click", function () {
    console.log("📋 Form submission initiated via jQuery listener.");
  });

  console.log("✅ jQuery initialized for DOM interactions.");
});

// ============================================================
// Exercise 1: Alert on page load + init
// ============================================================
window.addEventListener("load", () => {
  // Exercise 1: alert on page load
  console.log("🚀 Page fully loaded — initializing Community Portal");

  // Small delay before alert so page renders first
  setTimeout(() => {
    // Use a non-blocking toast instead of blocking alert() for better UX
    showToast("👋 Welcome to the Community Portal!", "success", 4000);
  }, 1400);

  // Exercise 9: load events using async/await
  loadEvents();
});
