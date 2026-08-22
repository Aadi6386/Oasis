# § Ledger Calculator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)
![Responsive Design](https://img.shields.io/badge/Responsive-Design-success?style=for-the-badge)
![Accessibility](https://img.shields.io/badge/WCAG-Friendly-blue?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-black?style=for-the-badge&logo=github)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

[![Live Demo](https://img.shields.io/badge/Live-Demo-success?style=for-the-badge&logo=googlechrome)](https://aadi6386.github.io/smart-calculator-js/)

---

# 🌟 About The Project

**Ledger Calculator** is a modern, responsive, and accessible calculator application built using **HTML, CSS, and Vanilla JavaScript (ES Modules)**.

Originally created as a simple calculator project, it was first redesigned into a professional glassmorphism interface in v2.0.0, and has now been rebuilt from the ground up in v3.0.0 around a real expression engine — type `12*(3+4)-5` and it evaluates the whole thing, respecting brackets and precedence, the way a scientific calculator should.

The latest version focuses on:

- A Real Expression Engine (tokenizer → parser → evaluator)
- A Distinct Visual Identity (ink & brass, not glassmorphism)
- Unit Conversion
- Modern UI/UX
- Responsive Design
- Accessibility
- Local Storage Persistence
- Keyboard Support
- Clean, Testable Architecture
- Offline Installability (PWA)
- Performance
- SEO Optimization

---

# 🌐 Live Demo

🚀 Website

https://aadi6386.github.io/smart-calculator-js/

---

# ✨ Version 3.0 Features

## ∑ A Real Expression Engine

✔ Full infix expressions with brackets: `2 * (3 + 4) - 5 / 5`

✔ Correct operator precedence and right-associative powers: `2^3^2 = 512`

✔ Implicit multiplication: `2(3+4)`, `3pi`

✔ Functions: `sin cos tan asin acos atan sqrt cbrt ln log abs`

✔ Constants: `pi`, `e`

✔ Degrees / radians toggle

✔ Live preview of the result as you type

---

## ⇄ Unit Converter

✔ Length, weight, temperature, data storage, time

✔ Swap-units button

✔ Persisted category between visits

---

## ✎ The Tape (History)

✔ Paper-tape styled history with timestamps

✔ Tap any entry to reuse its result

✔ Undo (`Ctrl+Z`) for the last few edits

✔ Export the tape as a `.txt` file

✔ Local Storage persistence

---

## 💾 Memory Functions

✔ Memory Clear (MC) · Recall (MR) · Add (M+) · Subtract (M−)

✔ Persistent memory using Local Storage

---

## 🎨 Design

✔ Distinct ink/brass dark theme and warm-paper light theme (no glassmorphism, no purple gradients)

✔ Fraunces (display) + IBM Plex Sans/Mono (body & data) type system

✔ Perforated, torn-edge paper-tape history panel as the signature visual element

✔ Full keyboard support with an on-screen shortcut sheet (press `?`)

✔ Installable as an offline-capable PWA

✔ Screen reader support, visible focus states, `prefers-reduced-motion` respected

---

# 🛠 Tech Stack

## Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## Platform

![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)

Web App Manifest + Service Worker for offline, installable use.

---

## Tools

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)

---

## Deployment

![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-black?style=for-the-badge&logo=github)

---

# 📂 Project Structure

```text
smart-calculator-js/

│
├── assets/
│
│   ├── css/
│   │     └── style.css
│   │
│   ├── js/
│   │     ├── engine.js       (pure tokenizer → parser → evaluator)
│   │     ├── converter.js    (pure unit-conversion tables and math)
│   │     └── app.js          (DOM wiring, state, persistence, keyboard)
│   │
│   └── images/
│         ├── favicon.ico
│         ├── icon-192.png
│         └── icon-512.png
│
├── index.html
├── manifest.json
├── service-worker.js
├── README.md
├── CHANGELOG.md
├── LICENSE
└── .gitignore
```

`engine.js` and `converter.js` contain no DOM access — they're plain ES module functions with no side effects, so they can be tested independently of the UI. `app.js` is the only file that touches `document`, `window`, or `localStorage`.

---

# 🚀 Installation & Setup

Clone the repository

```bash
git clone https://github.com/Aadi6386/smart-calculator-js.git
```

Navigate into the project

```bash
cd smart-calculator-js
```

## ▶ Run Locally

Because Ledger Calculator uses browser ES modules, open it through a local server rather than double-clicking `index.html` in Chrome.

With Node.js installed, run this from the project folder:

```bash
node serve.js
```

Then visit `http://127.0.0.1:4173`. On macOS, you can instead double-click `start-ledger.command`; it starts the server and opens the calculator for you.

No build step. No frameworks. No npm install required.

---

# 📚 Learning Outcomes

During this project I improved my understanding of:

- Tokenizing and parsing (shunting-yard algorithm, RPN evaluation)
- Writing pure, side-effect-free JavaScript modules
- Semantic HTML5
- Advanced CSS & CSS Variables
- Distinctive visual design systems (typography pairing, custom theming)
- Responsive Web Design
- JavaScript ES6 Modules
- Event Delegation
- DOM Manipulation
- Local Storage
- Progressive Web Apps (manifest + service worker)
- Accessibility (ARIA)
- Keyboard Events
- SEO Optimization
- Performance Optimization
- Clean Code Architecture
- Git Workflow
- GitHub Pages Deployment

---

# 🔄 Project Evolution

## 🚀 Version 3.0.0 — The Ledger Edition (22 August 2026)

A ground-up rebuild: a real expression engine replaces the old two-operand chain, a distinct ink-and-brass visual identity replaces the borrowed glassmorphism look, and the project gains a unit converter and offline installability.

### Added

∑ Real Expression Engine (tokenizer, shunting-yard parser, RPN evaluator)

⇄ Unit Converter (length, weight, temperature, data, time)

✎ Redesigned Tape (paper-tape history with undo & export)

🎨 New Visual Identity (ink & brass / warm-paper themes, Fraunces + IBM Plex type)

⌘ Keyboard Shortcut Sheet

📱 Installable, Offline-Capable PWA

### Fixed

✔ Digit entry after `=` now correctly starts a new expression instead of appending to the previous result, while operators still chain from it

✔ Backspace immediately after `=` now clears the display instead of editing the result

✔ Unary minus in exponents, so expressions such as `2^-2` evaluate correctly

✔ Implicit multiplication when a value is followed by a number, including `pi2`, `(2)3`, and `50%2`

✔ Reuse of formatted history results containing thousands separators

✔ Memory add/subtract now retains the expression engine's full precision

---

## 🚀 Version 2.0.0 — Professional Calculator Redesign (6 August 2026)

A complete rewrite of the original calculator into a modern portfolio-ready application.

### Added

✨ Premium Glassmorphism UI

✨ Scientific Calculator

✨ Memory Functions

✨ Calculation History

✨ Keyboard Shortcuts

✨ Theme Switching

✨ Copy Result

✨ Accessibility Improvements

✨ Responsive Design

✨ Local Storage Persistence

✨ SEO Metadata

✨ Preview Image Support

### Improved

✔ Modern UI/UX

✔ Cleaner JavaScript Architecture

✔ Better Error Handling

✔ Responsive Layout

✔ Accessibility

✔ Better Performance

✔ Semantic HTML Structure

---

## 🎨 Version 1.0.0 — Initial Release (2025)

The original calculator developed as part of learning JavaScript fundamentals.

### Features

✔ Basic Arithmetic

✔ Four Operators

✔ Simple Responsive Layout

✔ Basic Calculator Interface

---

# 📅 Version History

| Version | Release | Description |
|---------|---------|-------------|
| 3.0.0 | 22 August 2026 | The Ledger Edition — real expression engine, unit converter, PWA |
| 2.0.0 | 6 August 2026 | Professional calculator redesign |
| 1.0.0 | 2025 | Initial calculator application |

---

# 🛣 Future Improvements

Planned enhancements

- 🧑‍💻 Programmer Mode (bin / oct / hex)
- 💱 Currency Converter
- 📈 Graph Plotter
- 📊 Statistics Functions
- 🧮 Equation Solver
- 📥 Import Settings
- 🌙 Additional Themes

---

# 📌 Project Status

🟢 **Completed** — v3.0.0, "The Ledger Edition"

The project will continue receiving improvements as part of my frontend development journey.

---

# 👨‍💻 Author

## Aaditya Singh

🎓 B.Tech CSE Student

💻 Interested in

- Web Development
- Java
- Data Structures & Algorithms
- Machine Learning

---

## 🌐 Connect With Me

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aaditya-singh-8349a6371/)

[![GitHub](https://img.shields.io/badge/GitHub-Aadi6386-181717?style=for-the-badge&logo=github)](https://github.com/Aadi6386)

[![Email](https://img.shields.io/badge/Email-aadi6386@yahoo.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:aadi6386@yahoo.com)

---

# ⭐ Support

If you like this project, consider giving this repository a ⭐.

It motivates me to continue learning, building, and improving open-source projects.

---

## 💰 You can help me by Donating

[![PayPal](https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/Aadi6386)

---

# 📜 License

This project is licensed under the **MIT License**.

See the `LICENSE` file for more information.

---

## ❤️ Thank you for visiting this repository!# § Ledger Calculator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)
![Responsive Design](https://img.shields.io/badge/Responsive-Design-success?style=for-the-badge)
![Accessibility](https://img.shields.io/badge/WCAG-Friendly-blue?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-black?style=for-the-badge&logo=github)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

[![Live Demo](https://img.shields.io/badge/Live-Demo-success?style=for-the-badge&logo=googlechrome)](https://aadi6386.github.io/smart-calculator-js/)

---

# 🌟 About The Project

**Ledger Calculator** is a modern, responsive, and accessible calculator application built using **HTML, CSS, and Vanilla JavaScript (ES Modules)**.

Originally created as a simple calculator project, it was first redesigned into a professional glassmorphism interface in v2.0.0, and has now been rebuilt from the ground up in v3.0.0 around a real expression engine — type `12*(3+4)-5` and it evaluates the whole thing, respecting brackets and precedence, the way a scientific calculator should.

The latest version focuses on:

- A Real Expression Engine (tokenizer → parser → evaluator)
- A Distinct Visual Identity (ink & brass, not glassmorphism)
- Unit Conversion
- Modern UI/UX
- Responsive Design
- Accessibility
- Local Storage Persistence
- Keyboard Support
- Clean, Testable Architecture
- Offline Installability (PWA)
- Performance
- SEO Optimization

---

# 🌐 Live Demo

🚀 Website

https://aadi6386.github.io/smart-calculator-js/

---

# ✨ Version 3.0 Features

## ∑ A Real Expression Engine

✔ Full infix expressions with brackets: `2 * (3 + 4) - 5 / 5`

✔ Correct operator precedence and right-associative powers: `2^3^2 = 512`

✔ Implicit multiplication: `2(3+4)`, `3pi`

✔ Functions: `sin cos tan asin acos atan sqrt cbrt ln log abs`

✔ Constants: `pi`, `e`

✔ Degrees / radians toggle

✔ Live preview of the result as you type

---

## ⇄ Unit Converter

✔ Length, weight, temperature, data storage, time

✔ Swap-units button

✔ Persisted category between visits

---

## ✎ The Tape (History)

✔ Paper-tape styled history with timestamps

✔ Tap any entry to reuse its result

✔ Undo (`Ctrl+Z`) for the last few edits

✔ Export the tape as a `.txt` file

✔ Local Storage persistence

---

## 💾 Memory Functions

✔ Memory Clear (MC) · Recall (MR) · Add (M+) · Subtract (M−)

✔ Persistent memory using Local Storage

---

## 🎨 Design

✔ Distinct ink/brass dark theme and warm-paper light theme (no glassmorphism, no purple gradients)

✔ Fraunces (display) + IBM Plex Sans/Mono (body & data) type system

✔ Perforated, torn-edge paper-tape history panel as the signature visual element

✔ Full keyboard support with an on-screen shortcut sheet (press `?`)

✔ Installable as an offline-capable PWA

✔ Screen reader support, visible focus states, `prefers-reduced-motion` respected

---

# 🛠 Tech Stack

## Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%20Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## Platform

![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)

Web App Manifest + Service Worker for offline, installable use.

---

## Tools

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)

![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)

---

## Deployment

![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-black?style=for-the-badge&logo=github)

---

# 📂 Project Structure

```text
smart-calculator-js/

│
├── assets/
│
│   ├── css/
│   │     └── style.css
│   │
│   ├── js/
│   │     ├── engine.js       (pure tokenizer → parser → evaluator)
│   │     ├── converter.js    (pure unit-conversion tables and math)
│   │     └── app.js          (DOM wiring, state, persistence, keyboard)
│   │
│   └── images/
│         ├── favicon.ico
│         ├── icon-192.png
│         └── icon-512.png
│
├── index.html
├── manifest.json
├── service-worker.js
├── README.md
├── CHANGELOG.md
├── LICENSE
└── .gitignore
```

`engine.js` and `converter.js` contain no DOM access — they're plain ES module functions with no side effects, so they can be tested independently of the UI. `app.js` is the only file that touches `document`, `window`, or `localStorage`.

---

# 🚀 Installation & Setup

Clone the repository

```bash
git clone https://github.com/Aadi6386/smart-calculator-js.git
```

Navigate into the project

```bash
cd smart-calculator-js
```

## ▶ Run Locally

Because Ledger Calculator uses browser ES modules, open it through a local server rather than double-clicking `index.html` in Chrome.

With Node.js installed, run this from the project folder:

```bash
node serve.js
```

Then visit `http://127.0.0.1:4173`. On macOS, you can instead double-click `start-ledger.command`; it starts the server and opens the calculator for you.

No build step. No frameworks. No npm install required.

---

# 📚 Learning Outcomes

During this project I improved my understanding of:

- Tokenizing and parsing (shunting-yard algorithm, RPN evaluation)
- Writing pure, side-effect-free JavaScript modules
- Semantic HTML5
- Advanced CSS & CSS Variables
- Distinctive visual design systems (typography pairing, custom theming)
- Responsive Web Design
- JavaScript ES6 Modules
- Event Delegation
- DOM Manipulation
- Local Storage
- Progressive Web Apps (manifest + service worker)
- Accessibility (ARIA)
- Keyboard Events
- SEO Optimization
- Performance Optimization
- Clean Code Architecture
- Git Workflow
- GitHub Pages Deployment

---

# 🔄 Project Evolution

## 🚀 Version 3.0.0 — The Ledger Edition (22 August 2026)

A ground-up rebuild: a real expression engine replaces the old two-operand chain, a distinct ink-and-brass visual identity replaces the borrowed glassmorphism look, and the project gains a unit converter and offline installability.

### Added

∑ Real Expression Engine (tokenizer, shunting-yard parser, RPN evaluator)

⇄ Unit Converter (length, weight, temperature, data, time)

✎ Redesigned Tape (paper-tape history with undo & export)

🎨 New Visual Identity (ink & brass / warm-paper themes, Fraunces + IBM Plex type)

⌘ Keyboard Shortcut Sheet

📱 Installable, Offline-Capable PWA

### Fixed

✔ Digit entry after `=` now correctly starts a new expression instead of appending to the previous result, while operators still chain from it

✔ Backspace immediately after `=` now clears the display instead of editing the result

✔ Unary minus in exponents, so expressions such as `2^-2` evaluate correctly

✔ Implicit multiplication when a value is followed by a number, including `pi2`, `(2)3`, and `50%2`

✔ Reuse of formatted history results containing thousands separators

✔ Memory add/subtract now retains the expression engine's full precision

---

## 🚀 Version 2.0.0 — Professional Calculator Redesign (6 August 2026)

A complete rewrite of the original calculator into a modern portfolio-ready application.

### Added

✨ Premium Glassmorphism UI

✨ Scientific Calculator

✨ Memory Functions

✨ Calculation History

✨ Keyboard Shortcuts

✨ Theme Switching

✨ Copy Result

✨ Accessibility Improvements

✨ Responsive Design

✨ Local Storage Persistence

✨ SEO Metadata

✨ Preview Image Support

### Improved

✔ Modern UI/UX

✔ Cleaner JavaScript Architecture

✔ Better Error Handling

✔ Responsive Layout

✔ Accessibility

✔ Better Performance

✔ Semantic HTML Structure

---

## 🎨 Version 1.0.0 — Initial Release (2025)

The original calculator developed as part of learning JavaScript fundamentals.

### Features

✔ Basic Arithmetic

✔ Four Operators

✔ Simple Responsive Layout

✔ Basic Calculator Interface

---

# 📅 Version History

| Version | Release | Description |
|---------|---------|-------------|
| 3.0.0 | 22 August 2026 | The Ledger Edition — real expression engine, unit converter, PWA |
| 2.0.0 | 6 August 2026 | Professional calculator redesign |
| 1.0.0 | 2025 | Initial calculator application |

---

# 🛣 Future Improvements

Planned enhancements

- 🧑‍💻 Programmer Mode (bin / oct / hex)
- 💱 Currency Converter
- 📈 Graph Plotter
- 📊 Statistics Functions
- 🧮 Equation Solver
- 📥 Import Settings
- 🌙 Additional Themes

---

# 📌 Project Status

🟢 **Completed** — v3.0.0, "The Ledger Edition"

The project will continue receiving improvements as part of my frontend development journey.

---

# 👨‍💻 Author

## Aaditya Singh

🎓 B.Tech CSE Student

💻 Interested in

- Web Development
- Java
- Data Structures & Algorithms
- Machine Learning

---

## 🌐 Connect With Me

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aaditya-singh-8349a6371/)

[![GitHub](https://img.shields.io/badge/GitHub-Aadi6386-181717?style=for-the-badge&logo=github)](https://github.com/Aadi6386)

[![Email](https://img.shields.io/badge/Email-aadi6386@yahoo.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:aadi6386@yahoo.com)

---

# ⭐ Support

If you like this project, consider giving this repository a ⭐.

It motivates me to continue learning, building, and improving open-source projects.

---

## 💰 You can help me by Donating

[![PayPal](https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/Aadi6386)

---

# 📜 License

This project is licensed under the **MIT License**.

See the `LICENSE` file for more information.

---

## ❤️ Thank you for visiting this repository!
