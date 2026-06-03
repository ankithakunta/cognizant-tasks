# Core Java Exercise Lab 🚀☕

An interactive, browser-based UI for all 41 Core Java exercises from Module 3.

## How to Use

1. **Open `index.html`** directly in any modern browser (Chrome, Firefox, Edge, Safari).
   - No server, no build step, no installation required.

2. **Browse exercises** in the sidebar — categorized into:
   - `Basics` — Hello World, Calculator, Loops, Arrays, Strings...
   - `OOP` — Classes, Inheritance, Interfaces, Exceptions...
   - `Collections` — ArrayList, HashMap...
   - `Advanced` — Threads, Streams, JDBC, Lambdas, Records, HTTP, Reflection...

3. **Search** by name using the search box.

4. **Filter by category** using the buttons below the search box.

5. **Read the Java source code** for each exercise (with syntax highlighting).

6. **Try it live** — each exercise has an interactive simulator you can run in the browser.

7. **Mark exercises as done** once you've understood/completed them. Progress saves locally.

## File Structure

```
CoreJavaUI/
├── index.html          ← Entry point (open this)
├── css/
│   └── style.css       ← Styling (dark theme)
├── js/
│   ├── exercises.js    ← All 41 exercises (code + interactive widget)
│   └── app.js          ← App logic (routing, search, progress)
└── README.md           ← This file
```

## Exercises Covered

| # | Title | Category |
|---|-------|----------|
| 1 | Hello World Program | Basics |
| 2 | Simple Calculator | Basics |
| 3 | Even or Odd Checker | Basics |
| 4 | Leap Year Checker | Basics |
| 5 | Multiplication Table | Basics |
| 6 | Data Type Demonstration | Basics |
| 7 | Type Casting Example | Basics |
| 8 | Operator Precedence | Basics |
| 9 | Grade Calculator | Basics |
| 10 | Number Guessing Game | Basics |
| 11 | Factorial Calculator | Basics |
| 12 | Method Overloading | Basics |
| 13 | Recursive Fibonacci | Basics |
| 14 | Array Sum and Average | Basics |
| 15 | String Reversal | Basics |
| 16 | Palindrome Checker | Basics |
| 17 | Class and Object Creation | OOP |
| 18 | Inheritance Example | OOP |
| 19 | Interface Implementation | OOP |
| 20 | Try-Catch Example | Basics |
| 21 | Custom Exception | OOP |
| 22 | File Writing | Advanced |
| 23 | File Reading | Advanced |
| 24 | ArrayList Example | Collections |
| 25 | HashMap Example | Collections |
| 26 | Thread Creation | Advanced |
| 27 | Lambda Expressions | Advanced |
| 28 | Stream API | Advanced |
| 29 | Records (Java 16+) | Advanced |
| 30 | Pattern Matching switch (Java 21) | Advanced |
| 31 | Basic JDBC Connection | Advanced |
| 32 | Insert and Update JDBC | Advanced |
| 33 | Transaction Handling JDBC | Advanced |
| 34 | Java Modules | Advanced |
| 35 | TCP Client-Server Chat | Advanced |
| 36 | HTTP Client API (Java 11+) | Advanced |
| 37 | Inspect Bytecode with javap | Advanced |
| 38 | Decompile a Class File | Advanced |
| 39 | Reflection in Java | Advanced |
| 40 | Virtual Threads (Java 21) | Advanced |
| 41 | ExecutorService and Callable | Advanced |

## Notes

- Progress is saved in your browser's localStorage.
- The interactive simulators replicate Java behavior in the browser — results match what the actual Java code would produce.
- Exercise 22 (File Writing) and Exercise 23 (File Reading) are linked — write first, then read.
- The Number Guessing Game (Exercise 10) is fully playable!
