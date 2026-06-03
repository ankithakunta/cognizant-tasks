// ============================================================
// utils.js — Shared utility functions
// Exercise: Functions, Scope, Closures, Higher-Order Functions
// ============================================================

"use strict";

// ---- Date Helpers ----

/**
 * Check if an event date is in the future (upcoming)
 * @param {string} dateStr — ISO date string
 * @returns {boolean}
 */
function isUpcoming(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(dateStr) >= today;
}

/**
 * Format a date string into a human-readable format
 * @param {string} dateStr
 * @returns {string} e.g. "Sat, 15 Jun 2026"
 */
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

// ---- Seat Helpers ----

/**
 * Get percentage of seats remaining
 */
function seatPercentage(event) {
  if (event.totalSeats === 0) return 0;
  return Math.round((event.seats / event.totalSeats) * 100);
}

/**
 * Get a seat status label
 */
function seatLabel(event) {
  if (event.seats === 0) return "Sold Out";
  if (event.seats <= 10) return `Only ${event.seats} left!`;
  return `${event.seats} seats available`;
}

// ---- Validation ----

/**
 * Validate email address format
 */
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email.trim());
}

/**
 * Validate full name (at least 2 chars, letters & spaces only)
 */
function isValidName(name) {
  return name.trim().length >= 2;
}

// ---- Price Formatter ----
function formatPrice(price) {
  if (price === 0) return "FREE";
  return `₹${price.toLocaleString("en-IN")}`;
}

// ---- Category Emoji Map ----
const CATEGORY_ICONS = {
  music:    "🎵",
  workshop: "🔧",
  food:     "🍽",
  sports:   "🏃",
  tech:     "💻",
  art:      "🎨"
};

function categoryIcon(cat) {
  return CATEGORY_ICONS[cat] || "📅";
}

// ---- Closure: Category Registration Counter (Exercise 4) ----
/**
 * Returns a counter tied to a specific category.
 * Demonstrates closure: inner function retains access to outer scope.
 */
function makeCategoryCounter() {
  const counts = {}; // private to this closure

  return {
    increment(category) {
      counts[category] = (counts[category] || 0) + 1;
    },
    decrement(category) {
      if (counts[category] > 0) counts[category]--;
    },
    get(category) {
      return counts[category] || 0;
    },
    getAll() {
      return { ...counts };
    },
    total() {
      return Object.values(counts).reduce((a, b) => a + b, 0);
    }
  };
}

// Global shared counter instance
const categoryCounter = makeCategoryCounter();

// ---- DOM Helpers ----
function $(selector) {
  return document.querySelector(selector);
}
function $$(selector) {
  return document.querySelectorAll(selector);
}
function el(tag, attrs = {}, ...children) {
  const elem = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === "className") elem.className = v;
    else if (k === "dataset") Object.entries(v).forEach(([dk, dv]) => elem.dataset[dk] = dv);
    else if (k.startsWith("on")) elem.addEventListener(k.slice(2).toLowerCase(), v);
    else elem.setAttribute(k, v);
  });
  children.forEach(child => {
    if (typeof child === "string") elem.appendChild(document.createTextNode(child));
    else if (child) elem.appendChild(child);
  });
  return elem;
}

// ---- Debounce (for search) ----
function debounce(fn, delay = 250) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ---- Animated Counter ----
function animateCounter(elem, target, duration = 1200) {
  let start = 0;
  const step = target / (duration / 16);
  function tick() {
    start = Math.min(start + step, target);
    elem.textContent = Math.floor(start);
    if (start < target) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
