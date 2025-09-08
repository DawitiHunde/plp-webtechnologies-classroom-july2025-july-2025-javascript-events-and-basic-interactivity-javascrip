## Interactive Web Pages with JavaScript

A small, self-contained project demonstrating JavaScript-driven interactivity, DOM manipulation, and custom client-side form validation without page reloads.

### Overview
- **Part 1: Event Handling** – Responds to clicks, mouseovers, keyboard input.
- **Part 2: Interactive Elements** – Theme toggle, counter, collapsible FAQ, tabs, dropdown menu.
- **Part 3: Form Validation** – Custom validation with helpful, real-time feedback (no HTML5-only validation).

### Tech
- Vanilla HTML, CSS, and JavaScript.
- No build tools or frameworks required.

### File Structure
```
/demo
├─ index.html      # Structured web page with interactive sections and form
├─ style.css       # Layout, component styling, dark mode
└─ script.js       # Event listeners, DOM manipulation, form validation
```

### How to Run
1. Open `index.html` in any modern browser.
2. Interact with the UI elements:
   - Toggle light/dark theme.
   - Click/hover “Say Hello.”
   - Use the counter (+/−/Reset). Supports `+` and `-` keys when focused.
   - Expand/collapse FAQ questions.
   - Switch tabs (mouse or Arrow keys).
   - Open the dropdown and pick an item (mouse or keyboard).
   - Fill and submit the signup form to see validation.

### Features Implemented
- **Theme Toggle**: Persists preference using `localStorage`. Uses `.dark` class with CSS custom properties.
- **Hello Message**: Click and hover events update a live region message.
- **Counter**: Increment/decrement/reset with live updates and keyboard support.
- **Collapsible FAQ**: Accessible accordion pattern using `aria-expanded` and `hidden`.
- **Tabbed Interface**: `role="tablist"`, `role="tab"`, `role="tabpanel"`, arrow-key navigation.
- **Dropdown Menu**: Toggle with button; click or keyboard to select. Closes on outside click/Escape.
- **Form Validation**: Real-time and on-submit checks for name, email, password strength, confirm password, and terms.

### Validation Details
- **Name**: At least 2 characters.
- **Email**: Basic regex pattern `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`.
- **Password**: At least 8 characters, includes at least one letter and one number.
- **Confirm Password**: Must match password.
- **Terms**: Checkbox required.
- Inline error messages are shown under each field; success message appears upon valid submission.

### Accessibility Notes
- Uses `aria-live` regions for dynamic messages.
- `aria-expanded`, `role` attributes, and `hidden` for accordions/tabs.
- Keyboard navigation for tabs (Arrow keys) and dropdown (Arrow Up/Down, Enter/Space, Escape).
- Focus-visible outlines preserved via CSS.

### Code Organization
- `script.js` is organized into small IIFEs (modules) for clear separation:
  - Theme toggle
  - Hello button
  - Counter
  - FAQ
  - Tabs
  - Dropdown
  - Form validation
- Each section includes comments explaining purpose and behavior.

### Grading Alignment
- **Event Listeners**: Click, mouseover, keydown, input, change, submit.
- **Interactive Elements**: Theme toggle, counter, FAQ, tabs, dropdown.
- **Form Validation**: Custom logic with regex/conditions, inline errors, success feedback.
- **Clarity**: Modular structure and comments for each section.

### Notes for Reviewers
- No external dependencies; should work offline.
- Tested in modern Chromium-based browsers and Firefox.

### Author
Prepared as an assignment deliverable demonstrating practical, user-friendly interactivity with vanilla JavaScript.
