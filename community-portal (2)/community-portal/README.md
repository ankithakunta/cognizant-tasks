# 🏙️ Community Event Portal
### Local Community Event Portal — JavaScript Exercises Project

A fully interactive, UI-based web application built with vanilla JavaScript, jQuery, and modern CSS. This project covers all 14 JavaScript exercises from the module.

---

## 📁 Project Structure

```
community-portal/
├── index.html          ← Main HTML file (Exercise 1)
├── css/
│   └── style.css       ← All styles, CSS variables, animations
└── js/
    ├── data.js         ← Mock API data & fetch simulation (Ex. 2, 9, 12)
    ├── utils.js        ← Utility functions, closures, debounce (Ex. 4)
    ├── events.js       ← Event constructor, prototype, array methods (Ex. 5, 6)
    ├── registration.js ← Registration logic, validation (Ex. 3, 11, 12)
    ├── ui.js           ← DOM manipulation, rendering, jQuery (Ex. 7, 14)
    └── main.js         ← Entry point, event listeners (Ex. 1, 8, 9, 13)
```

---

## 🚀 How to Run

1. **Open `index.html`** directly in a browser — no build step required.
2. Or use a local server:
   ```bash
   # Python
   python -m http.server 3000

   # Node.js
   npx serve .
   ```
3. Navigate to `http://localhost:3000`

---

## 📚 Exercise Coverage

| # | Topic | Where |
|---|-------|--------|
| 1 | Basics & Setup | `main.js` — console.log, alert (toast), script tag |
| 2 | Data Types & Operators | `data.js` — const/let, template literals, ++/-- |
| 3 | Conditionals, Loops, Error Handling | `events.js`, `registration.js` — if-else, forEach, try-catch |
| 4 | Functions, Closures, HOFs | `utils.js` — makeCategoryCounter() closure, filterEvents(predicate) |
| 5 | Objects & Prototypes | `events.js` — CommunityEvent constructor, prototype methods |
| 6 | Arrays & Methods | `events.js` — .push(), .filter(), .map() |
| 7 | DOM Manipulation | `ui.js` — querySelector, createElement, appendChild |
| 8 | Event Handling | `main.js` — onclick, onchange, keydown |
| 9 | Async JS | `main.js` + `data.js` — fetch, .then/.catch, async/await, spinner |
| 10 | Modern JS Features | Throughout — let/const, destructuring, spread, default params |
| 11 | Forms | `ui.js`, `registration.js` — form.elements, preventDefault, inline errors |
| 12 | AJAX & Fetch | `data.js`, `registration.js` — mockPostRegistration, setTimeout |
| 13 | Debugging | Console logs, error boundaries, inspectEvent() utility |
| 14 | jQuery | `ui.js`, `main.js` — .click(), .fadeIn(), .fadeOut() |

---

## ✨ Features

- 🔍 **Live search** by event name (debounced keydown)
- 🏷️ **Filter** by category and location
- 📋 **Event cards** dynamically created with DOM API
- 🪑 **Seat availability** bar with live updates
- 📝 **Registration form** with inline validation
- 🌐 **Mock API** simulation with loading spinner
- 📊 **Registrations table** with cancel functionality
- 🌙 **Dark/Light theme** toggle
- 📦 **Modal** for detailed event view
- 🔔 **Toast notifications** for all actions

---

## 🛠️ Technologies

- **Vanilla JavaScript (ES6+)** — core language
- **jQuery 3.7** — DOM helpers, fadeIn/fadeOut
- **CSS Custom Properties** — theming
- **Google Fonts** — Bebas Neue, DM Sans, Playfair Display
- **No build tools needed** — runs directly in browser
