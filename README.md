# Lab 9.2 — Virtualization for Large Lists (React)

**Student Name:** ____________________  
**Student ID:** ______________________  
**Date:** 03.04.2026  

## Folders
- `task2-app/` — React + TypeScript app with virtualization demos (`react-window`)

## Run
```bash
cd task2-app
npm install
npm run dev
```

## Verification (UI)
- Use the filter input to filter items by title/category.
- Compare the amount of rendered DOM nodes:
  - RegularList should render many `.list-item` elements
  - VirtualList should render far fewer (only visible rows)

