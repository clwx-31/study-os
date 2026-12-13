# StudyOS — AP Calculus AB & IB Physics SL

A unified, local-first academic workspace combining **AP Calculus AB** and **IB Physics SL** under an Apple × Sentient OS inspired interface.

## Structure

- **Home (`#/`)**: Landing page with live on-device progress telemetry, dual-mode workspace switcher (`School` & `Final`), direct-launch index, and `⌘K` Spotlight quick jump.
- **School (`#/school`)**:
  - **AP Calculus AB (`#/school/apcalc`)**: Modular workspace scaffolded for ongoing class units, homework sets, assessments, and references.
  - **IB Physics SL (`#/school/physics`)**: Modular workspace scaffolded for ongoing IB topics, interactive labs/IA, worksheets, and data booklet references.
- **Final (`#/final`)**:
  - **AP Calculus AB (`#/final/apcalc`)**: Full Semester 1 Final Study Suite (6 curriculum modules, 8 interactive 60fps SVG diagrams, 936-problem high-repetition practice bank, timed 15–20 min per-unit practice tests, 30–45 min cumulative semester exams, 29-problem Review Packet companion + PDF, Computer-Only Mode + built-in calculator & scratchpad, Unit 5 Test Prep, Formula Sheet).
  - **IB Physics SL (`#/final/physics`)**: Full First-Principles Calculus Mechanics Lab (all 10 final worksheets, 10 interactive 60fps physics simulations, step diagrams, progressive walkthroughs, original worksheet image viewer, quizzes, flashcards, Formula Drawer).

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## GitHub Pages Deployment

Configured with `base: '/study-os/'` and `.github/workflows/deploy.yml` for automatic deployment to `https://clwx-31.github.io/study-os/` on push to `main`.
