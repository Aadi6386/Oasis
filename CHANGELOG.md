# 📌 Changelog

All notable changes and improvements made to this project will be documented in this file.

The format follows a simple version-based release history.

---
# 🚀 [3.0.0] - 22 August 2026

## The Ledger Edition

A ground-up rebuild: a real expression engine replaces the old two-operand chain, a distinct ink-and-brass visual identity replaces the borrowed glassmorphism look, and the project gains a unit converter and offline installability.

## ✨ Added

### 🧮 Expression Engine

- New `engine.js`: tokenizer, shunting-yard parser, RPN evaluator — pure functions, unit-tested in isolation
- Full infix expressions with brackets and correct operator precedence
- Right-associative exponent (`2^3^2 = 512`)
- Implicit multiplication (`2(3+4)`, `3pi`)
- Additional functions: `asin`, `acos`, `atan`, `cbrt`, `abs`
- Degrees / radians toggle
- Live preview of the result while typing

---

### ⇄ Unit Converter

- New `converter.js`: pure conversion tables and math
- Categories: length, weight, temperature, data storage, time
- Swap-units control
- Persisted category selection

---

### ✎ The Tape (History)

- Redesigned history panel styled as a paper tape with perforation and a torn edge
- Ink-stamp timestamp on every entry
- Undo (`Ctrl+Z` or the Undo button) across the last 20 edits
- Export history as a `.txt` file
- Reuse-on-click retained from v2.0.0

---

### 🎨 Visual Identity

- Replaced the dark-glass / blue-purple gradient look with a distinct ink & brass theme, and a warm-paper light theme
- New type system: Fraunces (display) + IBM Plex Sans (body) + IBM Plex Mono (data)
- Tabbed Calculator / Converter navigation
- Keyboard shortcut sheet, opened with `?`

---

### 📱 Offline & Installable

- Web app manifest and generated app icons
- Minimal service worker caching the app shell for offline use

---

## 🛠 Fixed

- Fixed digit entry after `=` correctly starting a new expression instead of appending to the previous result, while operators still chain from it (regression caught during pre-release testing)
- Fixed backspace immediately after `=` clearing the display instead of editing the result
- Fixed unary minus in exponents, so expressions such as `2^-2` evaluate correctly
- Fixed implicit multiplication when a value is followed by a number, including `pi2`, `(2)3`, and `50%2`
- Fixed reuse of formatted history results containing thousands separators
- Fixed memory add/subtract to retain the expression engine's full precision
- Added a dependency-free local server and macOS launcher so the ES-module app starts reliably outside hosted environments

---

## Professional Calculator Redesign

A complete transformation of the original calculator into a modern, responsive, and portfolio-level web application with scientific functions, persistent storage, accessibility improvements, and a premium user experience.

## ✨ Added

### 🎨 User Interface

- Modern glassmorphism design
- Animated gradient background
- Professional header and footer
- Responsive calculator layout
- Premium information cards
- Scientific tools panel
- Keyboard shortcuts section
- About project section
- Version information card
- Preview image support
- Favicon support

---

### 🧮 Calculator Features

- Basic arithmetic operations
- Percentage calculation
- Positive / Negative toggle
- Delete last digit
- Decimal validation
- Repeated equals functionality
- Floating-point precision handling
- Divide-by-zero protection
- Improved error handling

---

### 🔬 Scientific Calculator

- Square Root (√)
- Square (x²)
- Sine
- Cosine
- Tangent
- Base-10 Logarithm

---

### 💾 Memory Functions

- Memory Clear (MC)
- Memory Recall (MR)
- Memory Add (M+)
- Memory Subtract (M−)
- Persistent memory using Local Storage

---

### 📜 Calculation History

- Persistent calculation history
- Reuse previous calculations
- Clear history option
- Local Storage persistence
- Maximum history limit

---

### 🌙 Additional Features

- Dark & Light Theme
- Theme persistence
- Keyboard shortcuts
- Double-click to copy result
- Responsive layouts
- Screen reader support
- SEO optimized metadata

---

## 🎨 UI/UX Improvements

- Complete visual redesign
- Premium calculator interface
- Modern typography
- Better spacing system
- Improved color palette
- Enhanced hover animations
- Smooth interactions
- Better mobile experience
- Improved desktop layout

---

## ⚡ Technical Improvements

- Refactored JavaScript architecture
- Centralized DOM queries
- Event delegation implementation
- Improved Local Storage handling
- Better semantic HTML5 structure
- Improved CSS organization
- Accessibility enhancements
- Better performance optimization
- Cleaner codebase
- Improved project documentation

---

## 🛠 Fixed

- Fixed scientific operations preserving pending calculations
- Fixed operator chaining after unary functions
- Fixed canonical URL for production deployment
- Fixed Open Graph metadata
- Fixed favicon reference
- Improved screen reader announcements
- Improved history rendering
- Improved copy-to-clipboard behavior

---

# 🚀 [2.0.0] - 6 August 2026

## Professional Calculator Redesign

A complete transformation of the original calculator into a modern, responsive, and portfolio-level web application with scientific functions, persistent storage, accessibility improvements, and a premium user experience.

## ✨ Added

### 🎨 User Interface

- Modern glassmorphism design
- Animated gradient background
- Professional header and footer
- Responsive calculator layout
- Premium information cards
- Scientific tools panel
- Keyboard shortcuts section
- About project section
- Version information card
- Preview image support
- Favicon support

---

### 🧮 Calculator Features

- Basic arithmetic operations
- Percentage calculation
- Positive / Negative toggle
- Delete last digit
- Decimal validation
- Repeated equals functionality
- Floating-point precision handling
- Divide-by-zero protection
- Improved error handling

---

### 🔬 Scientific Calculator

- Square Root (√)
- Square (x²)
- Sine
- Cosine
- Tangent
- Base-10 Logarithm

---

### 💾 Memory Functions

- Memory Clear (MC)
- Memory Recall (MR)
- Memory Add (M+)
- Memory Subtract (M−)
- Persistent memory using Local Storage

---

### 📜 Calculation History

- Persistent calculation history
- Reuse previous calculations
- Clear history option
- Local Storage persistence
- Maximum history limit

---

### 🌙 Additional Features

- Dark & Light Theme
- Theme persistence
- Keyboard shortcuts
- Double-click to copy result
- Responsive layouts
- Screen reader support
- SEO optimized metadata

---

## 🎨 UI/UX Improvements

- Complete visual redesign
- Premium calculator interface
- Modern typography
- Better spacing system
- Improved color palette
- Enhanced hover animations
- Smooth interactions
- Better mobile experience
- Improved desktop layout

---

## ⚡ Technical Improvements

- Refactored JavaScript architecture
- Centralized DOM queries
- Event delegation implementation
- Improved Local Storage handling
- Better semantic HTML5 structure
- Improved CSS organization
- Accessibility enhancements
- Better performance optimization
- Cleaner codebase
- Improved project documentation

---

## 🛠 Fixed

- Fixed scientific operations preserving pending calculations
- Fixed operator chaining after unary functions
- Fixed canonical URL for production deployment
- Fixed Open Graph metadata
- Fixed favicon reference
- Improved screen reader announcements
- Improved history rendering
- Improved copy-to-clipboard behavior

---

# 🌱 [1.0.0] - Initial Release [2025]

## Original Calculator

Initial calculator application created while learning JavaScript fundamentals.

## ✨ Features

- Basic arithmetic operations
- Addition
- Subtraction
- Multiplication
- Division
- Responsive layout
- Simple calculator interface

---

# 📅 Version History

| Version | Release | Description |
|---------|---------|-------------|
| 3.0.0 | 22 August 2026 | Modern Calculator Redesign With Extra Features |
| 2.0.0 | 6 August 2026 | Professional calculator redesign |
| 1.0.0 | 2025 | Initial calculator application |

---

## 👨‍💻 Maintained By

**Aaditya Singh**

GitHub:  
https://github.com/Aadi6386

---

❤️ Thank you for checking the project history.

---
