# Trace prompt: what moves the size grid?

Use this with an AI assistant that has the Chrome DevTools MCP connected.
Replace `PAGE_URL` with the live page, or with a local production build
(`npm run build`, then `npm run start`, at `http://localhost:3000`).

## Prompt

Use the Chrome DevTools MCP to open `PAGE_URL` and load it the way a slow phone
would. I want to see what moves while the page loads, and how the size grid
behaves.

**Set this up before loading the page**

- Screen: 375 x 812 CSS px, 3x pixel density, mobile and touch on
- Network: Slow 4G (150 ms round trip, 1638.4 Kbps)
- CPU: 4x slowdown
- Cache: off, so every load is a first visit

**Record**

1. Run a performance trace of a full page load and read its layout shift results.
2. Load the page three times and track the position and size of these elements
   from first paint until the page is fully loaded:
   - `[data-testid="main-photo"]`
   - `[data-testid="price"]`
   - `[data-testid="size-grid"]`
   - `[data-testid="size-button"]`
   - `[data-testid="size-button-sold-out"]`
3. Note when the page first appears, when the font loads, and when the
   JavaScript is ready.

**Tell me**

- Name each element that shifts the size grid. For each one, say how it shifts
  the grid (direction and distance in px), when (ms after the load starts) and
  why.
- List anything that moves without shifting the grid separately, such as text
  changing width when the font loads.
- If nothing shifts the grid, say so plainly. Do not invent a cause.
- Compare the results with `speed-budget.json`: the grid must move 0 px and
  every size button must be at least 44 x 44 px. The performance score needs a
  separate Lighthouse mobile run.

Do not judge the grid from a desktop or unthrottled load. Do not change any code
until I have seen the results.
