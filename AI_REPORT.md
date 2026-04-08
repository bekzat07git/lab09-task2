# AI_REPORT (Lab 9.2)

## Tool used
- Cursor coding agent.

## What I changed
- Prepared React + TypeScript Vite project for Lab 9.2.
- Implemented:
  - `src/utils/generateItems.ts` for 10k mock items
  - `src/components/RegularList.tsx` (renders all items)
  - `src/components/VirtualList.tsx` (virtualized rendering with `react-window`)
- Added DOM node count in the UI to compare Regular vs Virtual.

## Verification
- `npm run build` succeeded in `task2-app`.
- Virtualization works with filtering.

