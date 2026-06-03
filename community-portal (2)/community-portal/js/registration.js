// ============================================================
// registration.js — Registration Logic
// Exercises: 3, 4, 11, 12
// ============================================================

"use strict";

// ---- Registration Store ----
// Each registration: { id, name, email, eventId, eventName, timestamp, confirmationId }
let registrations = [];

// ---- Exercise 4: registerUser function ----

/**
 * Register a user for an event.
 * Uses try-catch for error handling (Exercise 3).
 * @param {string} name
 * @param {string} email
 * @param {number} eventId
 */
async function registerUser(name, email, eventId) {
  // Exercise 11: Validate inputs inline
  const errors = {};
  if (!isValidName(name))  errors.name  = "Please enter your full name (min 2 characters).";
  if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";
  if (!eventId)             errors.event = "Please select an event.";

  if (Object.keys(errors).length > 0) throw { type: "validation", errors };

  const event = allEvents.find(ev => ev.id === Number(eventId));
  if (!event) throw { type: "not_found", message: "Event not found." };

  const avail = event.checkAvailability();
  if (!avail.available) {
    const msg = avail.reason === "past"
      ? "This event has already passed."
      : "Sorry, this event is fully booked.";
    throw { type: "unavailable", message: msg };
  }

  if (registeredEventIds.has(event.id)) {
    throw { type: "duplicate", message: `You are already registered for "${event.name}".` };
  }

  // Exercise 12: POST to mock API
  const payload = { name: name.trim(), email: email.trim(), eventId: event.id };
  const result = await mockPostRegistration(payload);

  // On success, update local state
  event.seats--; // Exercise 2: decrement with --
  registeredEventIds.add(event.id);
  categoryCounter.increment(event.category); // Exercise 4: closure counter

  const registration = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim(),
    eventId: event.id,
    eventName: event.name,
    category: event.category,
    date: event.date,
    location: event.locationDisplay,
    confirmationId: result.confirmationId,
    timestamp: new Date().toLocaleString("en-IN")
  };

  registrations.push(registration);

  console.log(`✅ Registration successful: ${registration.confirmationId}`);
  return registration;
}

/**
 * Cancel a registration by ID
 */
function cancelRegistration(regId) {
  // Exercise 3: try-catch
  try {
    const idx = registrations.findIndex(r => r.id === regId);
    if (idx === -1) throw new Error("Registration not found.");

    const reg = registrations[idx];
    const event = allEvents.find(ev => ev.id === reg.eventId);

    if (event) {
      event.seats++;
      registeredEventIds.delete(event.id);
      categoryCounter.decrement(event.category);
    }

    registrations.splice(idx, 1);
    console.log(`❌ Cancelled registration ${regId}`);
    return reg;
  } catch (err) {
    console.error("Cancel error:", err.message);
    throw err;
  }
}

/**
 * Get total registrations (uses closure counter)
 */
function getTotalRegistrations() {
  return categoryCounter.total();
}
