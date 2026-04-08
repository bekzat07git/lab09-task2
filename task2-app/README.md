# Lab 9.2 — Virtualization for Large Lists (React)

**Student Name:** ____________________  
**Student ID:** ______________________  
**Date:** 03.04.2026  

## Start
```bash
cd "Lab_09/task2/task2-app"
npm install
npm run dev
```

## What was implemented
- `src/utils/generateItems.ts`
  - Generates `10,000+` mock items with `title`, `description`, `category`, and `timestamp`.
- `src/components/RegularList.tsx`
  - Renders all (filtered) items normally.
- `src/components/VirtualList.tsx`
  - Uses `react-window` (List) to render only visible rows.
  - Filtering is applied via memoized `filteredItems`.
- `src/App.tsx`
  - Shows current filter.
  - Measures how many `.list-item` DOM nodes are rendered for each list (Regular vs Virtual) and displays counts in the UI.

## How to verify (quick)
1. Open the app.
2. Try different filter strings.
3. Compare DOM node counts:
   - `RegularList` should render many more `.list-item` elements.
   - `VirtualList` should render far fewer elements (only what fits in the viewport + overscan).

## How to measure in Chrome DevTools
1. Open DevTools (F12) → **Performance** tab.
2. Click **Record**.
3. Scroll the virtual list and observe:
   - Frames/FPS stability
   - Long JS tasks
4. Stop recording and compare with RegularList behavior.

## Notes
This lab is implemented to demonstrate the “virtualization benefit” from Chapter 10 (p. 172): reducing DOM nodes improves initial render and scrolling performance.

