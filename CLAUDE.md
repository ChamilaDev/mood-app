# Tide: project rules for Claude Code

Tide is a **habit + mood journal**, built as a **mobile web app** for a portfolio (not published to the App Store or Play Store). People check in on their mood in about ten seconds (a slider with a face that reacts and a screen that changes colour), tick off daily habits, write short journal notes, and see which habits actually lift their mood. It runs full screen in the phone's browser, can be installed as a PWA, and is hosted on **Netlify**.

The demo user is **Sanduni**. "Today" in the demo is **Thursday 17 December 2026**: hard-code it in demo.ts, never use the real date. All demo numbers are consistent across screens (see the header comment in demo.ts).

It is **front-end only** and **private by design**: everything is stored on the device. Data lives in zustand stores persisted to **localStorage** (it's a journal, so it should survive a reload), seeded from `src/data/demo.ts` on first open. **Settings → Reset demo** clears it and re-seeds. Reminders are shown in the UI but don't send real notifications (optional Prompt 12 adds them).

## How visitors see it
| Visitor | URL | What they get |
|---|---|---|
| Phone (any browser) | `/` | Redirects to `/app`: the app full screen, like a native app |
| Desktop / laptop | `/` | **Showcase page**: the app running live inside a phone frame, a QR code to open it on their phone, a short write-up and an "Add to Home Screen" tip |
| Anyone | `/app/...` | The app. On a wide screen without `?embed=1` it is centred in a 430px column |
| Showcase iframe | `/app?embed=1` | The app with no outer chrome, filling the phone frame |

Detect phones by capability, not user agent: `matchMedia('(max-width: 600px) and (pointer: coarse)')` in `src/lib/device.ts` (`isPhone()`, `useIsPhone()`, `isEmbed()`, `forceDesktop()` for `?desktop=1`).

## Read these first
- `DESIGN.md`: colours, mood scale, type, components, **motion** (this project is all about animation) and the app-feel checklist. Follow it exactly.
- `PAGES.md`: every route, its regions and behaviour.
- `design-system/globals.css` → `src/index.css`; `design-system/motion.ts` → `src/lib/motion.ts`.
- `data/demo.ts` → `src/data/demo.ts`. **If a number or line in a reference file differs from demo.ts, demo.ts wins.**
- `reference/*.dc.html`: the approved screens (390×844). Open the matching file in a browser before building a screen and match its layout, spacing, copy and animations. Rebuild in React + Tailwind; never paste the HTML.

## Stack
- **React 19 + Vite + TypeScript (strict)**
- **Tailwind CSS v4** (`@tailwindcss/vite`) with Tide's own small component set
- **React Router v7**, **zustand** + `persist` (localStorage), **motion** (`motion/react`) for springs, layout animations, drag and gestures, **lucide-react** (stroke 2)
- **vite-plugin-pwa**, **qrcode.react**
- No chart library: the mood line, bars, rings and grids are SVG/divs as in the design.

## Folder structure
```
public/            favicon.svg, pwa-192.png, pwa-512.png, maskable-512.png, apple-touch-icon.png
netlify.toml
src/
  main.tsx, App.tsx, routes.tsx, index.css
  data/demo.ts
  lib/motion.ts, lib/utils.ts (cn), lib/device.ts, lib/haptics.ts (tap(), success()), lib/mood.ts (moodColor(t, kind), mouthPath(t), browPaths(t), labelFor(t)), lib/dates.ts (TODAY helpers, Mon-first grids)
  store/checkins.ts   mood entries (value 0–100, feelings, activities, note, time)
  store/habits.ts     habits, completions per date, water count, reminders
  store/app.ts        name, onboarding seen, settings, reset()
  components/ui/      Button, IconButton, Chip, Segmented (sliding pill), Switch (spring knob), Card, Sheet (drag to close), Toast, Ring, ProgressBar, Avatar
  components/mood/    MoodFace (the reusable animated face: value → colour, mouth, brows, blush, blink), MoodSlider, MoodDot, MoodRibbon
  components/habits/  HabitRow (check with burst), WaterTracker (drop slots), HabitCalendar, SinceStartedGrid, HabitPreview
  components/insights/ MoodLine (SVG curve that draws in, tappable points, tooltip), LiftBars (diverging), TimeOfDay
  components/fx/      Burst (radial dots), Ripple, Waves (looping SVG waves), CountUp, TickNumber
  components/app/     AppFrame, TabBar (Today, Journal, centre + check-in, Insights, Habits), ScreenHeader
  components/showcase/ PhoneFrame, QrPanel, InstallTip
  pages/              Showcase, Welcome, Today, CheckIn, Journal, Insights, HabitDetail, NewHabit, NotFound
```

## Rules
- **No black anywhere.** Text is navy `#263445`, the page is white, the main colour is teal `#13857f`. Each mood has its own colour (DESIGN.md); never use mood colours for anything but moods, except habit colours, which pick from the same friendly set.
- **MoodFace is the heart of the app.** One component, driven by a single number (0–100), used everywhere a mood appears (big on Check-in, medium on cards, tiny in dots). Same eyes, mouth curve and colour maths as the reference (`mouth()` and `moodAt()` in the reference scripts).
- White text only on teal or on a habit's dark "ink" shade, never on yellow/green/peach fills.
- No sparkle icons, no emoji, no gradients except the mood scale on the slider track.
- **It must feel like an app**: follow the "App feel" checklist in DESIGN.md on every screen.
- Every animation has a reduced-motion version: `<MotionConfig reducedMotion="user">` plus the CSS rule in globals.css; bursts, ripples, waves, blinks and count-ups are skipped and things simply appear in their final state.
- Accessibility: real buttons and links, labelled icon buttons, habit checks are `role="checkbox"`, switches `role="switch"`, the mood slider is a real `<input type="range">` with an `aria-valuetext` of the mood name, `aria-live` for the mood label, habit count and toasts, visible focus, 44px touch targets, colour never the only signal (every mood shows its word too).
- `npm run build` and `npm run lint` pass with zero errors after every prompt.
