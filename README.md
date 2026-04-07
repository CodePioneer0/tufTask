# Interactive Wall Calendar

Recruiter task submission: a responsive calendar component built with React + Vite and custom CSS, focused on clean component architecture, strong UX details, and polished visual implementation.

## What is implemented

1. Physical wall-calendar inspired UI with hanger, spiral binding, depth, and paper/card styling.
2. Monthly date grid with Monday-first layout and fixed 6-row (42-cell) structure.
3. Date-range selection with start/end highlighting and hover preview.
4. Month navigation (`Previous`, `Next`) with smooth side-flip transition.
5. `Today` quick action to jump back to the current month.
6. Notes panel with monthly persistence using `localStorage` (`notes-<year>-<month>` keying).
7. Theme toggle (light/dark) with persisted preference.
8. Holiday dots for predefined dates.
9. Responsive behavior for desktop and mobile layouts.

## UX and UI refinements

1. Compact single-screen-friendly layout sizing.
2. Improved keyboard focus states and semantic button usage.
3. Better date-cell labels (`aria-label`) and current-day semantics (`aria-current="date"`).
4. Cleaner notes experience with no pre-filled helper text in the textarea.
5. White page background in light mode for a clean presentation.

## Tech stack

1. React 19
2. Vite 8
3. Vanilla CSS (no UI framework)
4. ESLint

## Project structure

```text
src/
  components/
    WallCalendar.jsx
    CalendarHeader.jsx
    CalendarBody.jsx
    GridPanel.jsx
    NotesPanel.jsx
  hooks/
    useCalendar.js
  constants/
    calendar.js
  App.jsx
  index.css
```

## Run locally

1. Open terminal in project root:
   ```bash
   cd calendar-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start dev server:
   ```bash
   npm run dev
   ```
4. Build production bundle:
   ```bash
   npm run build
   ```
5. Run lint:
   ```bash
   npm run lint
   ```

## Notes on state management

1. `useCalendar` is the central state and logic hook.
2. It handles month computation, range selection, flip state, theme state, and notes persistence.
3. Presentation components remain mostly stateless and receive focused props.
