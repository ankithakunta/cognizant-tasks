// ============================================================
// events.js — Event Model, Prototype, Arrays, Filtering
// Exercises: 3, 4, 5, 6
// ============================================================

"use strict";

// ---- Exercise 5: Object Constructor & Prototype ----

/**
 * Event constructor function.
 * Models a real-world entity using an object.
 */
function CommunityEvent(data) {
  this.id          = data.id;
  this.name        = data.name;
  this.category    = data.category;
  this.date        = data.date;
  this.location    = data.location.toLowerCase();
  this.locationDisplay = data.location;
  this.seats       = data.seats;
  this.totalSeats  = data.totalSeats;
  this.price       = data.price;
  this.description = data.description;
  this.organizer   = data.organizer;
}

// Add method to prototype (Exercise 5)
CommunityEvent.prototype.checkAvailability = function () {
  if (!isUpcoming(this.date)) return { available: false, reason: "past" };
  if (this.seats <= 0)        return { available: false, reason: "full" };
  return { available: true, reason: "open" };
};

CommunityEvent.prototype.getSummary = function () {
  // Exercise 2: Template literals
  return `${this.name} · ${formatDate(this.date)} · ${this.locationDisplay} · ${formatPrice(this.price)}`;
};

CommunityEvent.prototype.toDisplayCard = function () {
  // Exercise 6: Use .map() pattern — format display card label
  return `${categoryIcon(this.category)} ${this.name}`;
};

// ---- Module State ----

/** @type {CommunityEvent[]} */
let allEvents = [];
let registeredEventIds = new Set();

// ---- Exercise 4: addEvent function ----

/**
 * Add a new event to the portal array
 * @param {Object} data
 */
function addEvent(data) {
  const event = new CommunityEvent(data);
  allEvents.push(event); // Exercise 6: .push()
  return event;
}

// ---- Exercise 4: filterEventsByCategory (Higher-Order Function) ----

/**
 * Filter events using a callback predicate (Higher-Order Function)
 * @param {Function} predicate
 * @returns {CommunityEvent[]}
 */
function filterEvents(predicate) {
  return allEvents.filter(predicate); // Exercise 6: .filter()
}

/**
 * Filter by category string
 */
function filterEventsByCategory(category) {
  if (category === "all") return allEvents;
  return filterEvents(ev => ev.category === category);
}

/**
 * Filter by location
 */
function filterEventsByLocation(location) {
  if (location === "all") return allEvents;
  return filterEvents(ev => ev.location === location.toLowerCase());
}

/**
 * Search events by name (case-insensitive)
 */
function searchEventsByName(query) {
  const q = query.toLowerCase().trim();
  if (!q) return allEvents;
  return filterEvents(ev => ev.name.toLowerCase().includes(q));
}

/**
 * Combined filter: category + location + search query
 */
function getFilteredEvents({ category = "all", location = "all", query = "" } = {}) {
  // Exercise 10: Spread operator — clone before filtering
  let results = [...allEvents];

  // Exercise 3: if-else conditions to hide past or full events is handled in render,
  // but here we apply category/location/search
  if (category !== "all") results = results.filter(ev => ev.category === category);
  if (location !== "all") results = results.filter(ev => ev.location === location.toLowerCase());
  if (query.trim())       results = results.filter(ev => ev.name.toLowerCase().includes(query.trim().toLowerCase()));

  return results;
}

// ---- Exercise 5: Object.entries() usage ----

/**
 * List all keys and values of an event (debugging utility)
 */
function inspectEvent(event) {
  console.group(`📋 Event: ${event.name}`);
  Object.entries(event).forEach(([key, value]) => {
    console.log(`  ${key}: ${value}`);
  });
  console.groupEnd();
}

// ---- Get stats across all events ----
function getPortalStats() {
  const upcomingEvents = allEvents.filter(ev => isUpcoming(ev.date));
  const totalSeatsLeft = upcomingEvents.reduce((sum, ev) => sum + ev.seats, 0);
  const uniqueCategories = new Set(upcomingEvents.map(ev => ev.category)).size;
  return {
    eventCount: upcomingEvents.length,
    seatsLeft: totalSeatsLeft,
    categoryCount: uniqueCategories
  };
}
