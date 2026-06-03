# SQL Exercise Lab – ANSI SQL Using MySQL
## Module 2 · 25 Interactive Exercises

A fully UI-based, browser-runnable SQL exercise app. No server or installation required.

---

## How to Open

1. Unzip the folder.
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
3. Start exploring!

---

## Features

- **Dashboard** – Stats overview and quick-access exercise grid
- **Schema Page** – Full database schema with all 6 tables and relationships
- **Exercises Page** – All 25 exercises with:
  - Search by keyword
  - Filter by category (User, Event, Session, Feedback, Resource)
  - Click any exercise to open a detailed modal
  - View the full SQL solution with syntax highlighting
  - One-click **Copy** SQL to clipboard
  - **Mark Complete** to track your progress
  - Keyboard navigation (← → arrow keys, Esc to close)
- **Progress tracking** – Persists across sessions via localStorage

---

## Tables Covered

| Table | Description |
|-------|-------------|
| Users | User accounts |
| Events | Events and their status |
| Sessions | Sessions within events |
| Registrations | User–Event registrations |
| Feedback | Ratings and comments |
| Resources | PDFs, images, links per event |

---

## Exercise Categories

| Category | Exercises |
|----------|-----------|
| User | 1, 3, 5, 11, 16, 20 |
| Event | 9, 14, 19, 22, 23, 25 |
| Session | 4, 8, 12, 15, 17, 24 |
| Feedback | 2, 7, 10, 13, 21 |
| Resource | 6, 18 |

---

## Tech Stack

- HTML5 + CSS3 (no framework)
- Vanilla JavaScript (no dependencies)
- Google Fonts: Syne + JetBrains Mono
- localStorage for progress persistence
