# Reference designs

The approved Tide screens (390×844 phone boards), exported from the design canvas. Open any `.dc.html` file in a browser; each loads `tide.css` from this folder. Use device mode or a narrow window to see them at phone size. Most of the animations play when you open them, and the interactive parts (slider, ticks, calendar, chips) work.

| File | Route |
|---|---|
| Main.dc.html | /app (Welcome) |
| Today.dc.html | /app/today |
| CheckIn.dc.html | /app/check-in (all 4 steps in one file) |
| Journal.dc.html | /app/journal |
| Insights.dc.html | /app/insights |
| Habit.dc.html | /app/habits/walk |
| NewHabit.dc.html | /app/habits/new |

There is no reference for the desktop Showcase page (`/`) or the Settings sheet; build them from PAGES.md in the same style.

They are a visual and copy reference only. `{{…}}`, `<sc-for>` and `<sc-if>` are the canvas's template syntax, so some text shows as placeholders when opened directly; the data, state and maths for each screen (like `mouth()`, `moodAt()` and the mood line path) are in the script at the bottom of each file (class `Component`, method `renderVals`). Rebuild with React + Tailwind using `src/data/demo.ts`. If anything here differs from `demo.ts`, `demo.ts` wins.
