# Tide: prompts for Claude Code

## Before you start
1. Unzip this pack into `E:\work\PORTFOLIO-PROJECTS\`. You get a folder called `tide`.
2. Check that `CLAUDE.md` sits directly inside that folder, not one level deeper.
3. Open a terminal there and run `claude`. It reads `CLAUDE.md` automatically.
4. Paste the prompts **one at a time**, in order, checking each in the browser (`npm run dev`) in Chrome DevTools device mode (iPhone 14 / Pixel 7).
5. Don't rename `design-system`, `data` or `reference`.

This project has **no photos**: the faces, waves and icons are all drawn in code, so there's nothing to download. Everything is stored on the device (localStorage), so there's no backend.

Tip: plan mode (Shift+Tab twice) for prompt 1; `/clear` between prompts if the session gets long. Animations are the point of this project, so check each screen with motion on, then once with "reduce motion" turned on (DevTools → Rendering → Emulate prefers-reduced-motion).

**How it reaches visitors:** phones open the app full screen in the browser (no install) and can "Add to Home Screen". Desktop visitors see a Showcase page with the app in a phone frame and a QR code. See the table in CLAUDE.md.

---

## Prompt 1: Project setup, PWA and Netlify
```
Read CLAUDE.md, DESIGN.md and PAGES.md first.

Set up the project in this folder (keep the existing docs and folders):
- React + Vite + TypeScript (react-ts template, in the current folder), Tailwind CSS v4 with @tailwindcss/vite, and the "@/" alias to src.
- Install react-router-dom, zustand, motion, lucide-react, clsx, tailwind-merge, qrcode.react, and dev dependencies vite-plugin-pwa, @vite-pwa/assets-generator and vitest.
- Replace src/index.css with design-system/globals.css. Copy data/demo.ts to src/data/demo.ts and design-system/motion.ts to src/lib/motion.ts.
- index.html: DESIGN.md "App feel checklist" items 1–2, theme-color #ffffff, title "Tide", a meta description and Open Graph tags.
- Icons: public/favicon.svg from the Tide logo in reference/Main.dc.html (teal circle, white wave, yellow sun dot), then generate pwa-192.png, pwa-512.png, maskable-512.png and apple-touch-icon.png with @vite-pwa/assets-generator (white background).
- vite-plugin-pwa (registerType "autoUpdate"), manifest: name "Tide: habit and mood journal", short_name "Tide", start_url "/app", scope "/", display "standalone", orientation "portrait", background_color and theme_color "#ffffff", the icons (one maskable). Runtime-cache Google Fonts.
- netlify.toml: build "npm run build", publish "dist", SPA redirect "/*" → "/index.html" 200, no-cache for /sw.js and /index.html, long cache for /assets/*.
- src/lib/utils.ts (cn), src/lib/device.ts (isPhone, useIsPhone, isEmbed, forceDesktop), src/lib/haptics.ts (tap(): vibrate 8 ms, success(): vibrate [12, 40, 18]; safe no-ops), src/lib/dates.ts (TODAY helpers, Monday-first month grid).
- App.tsx with <MotionConfig reducedMotion="user"> and routes.tsx: "/" (Showcase, or redirect to /app on phones), "/app" Welcome, "/app/today", "/app/check-in", "/app/journal", "/app/insights", "/app/habits", "/app/habits/new", "/app/habits/:id", 404. Placeholder pages for now.
Run npm run build and npm run lint, fix every error, and show me the folder tree.
```

## Prompt 2: Mood maths and the MoodFace
```
Open reference/CheckIn.dc.html and reference/Main.dc.html and read the script at the bottom of each (mouth(), moodAt(), the brow maths).
1. src/lib/mood.ts with unit tests (Vitest):
   - moodIndex(value 0–100) → 0–4 (nearest named mood; 72 → Good, 12 → Rough, 13 → Low)
   - moodColor(value, 'fill' | 'soft' | 'ink') → blended rgb() between neighbouring stops of MOODS
   - mouthPath(value), browPaths(value) (sad: middles lifted; happy: soft arches; never angled down), eyeRy(value), blushOpacity(value)
2. components/mood/MoodFace: props value, size, detailed (brows + blush), blink, className. SVG exactly as DESIGN.md "The face". Colour changes transition over MOOD_COLOR_MS; when moodIndex changes, play faceBoing (motion). Blink runs every ~4 s with a little random jitter, off under reduced motion.
3. components/mood/MoodDot (small face in a circle for strips and lists) and MoodSlider (real input type="range", class mood-range, aria-valuetext = mood name, plus the 5 tappable mood names under it).
4. A temporary /app/dev page showing MoodFace at 232px with a slider, and a row of 5 small faces, so I can check it.
Build, lint and test.
```

## Prompt 3: App frame, UI kit and tab bar
```
Open reference/Today.dc.html (chips, cards, switch, the tab bar with the + button, the toast) and reference/Habit.dc.html (the switch).
1. components/app/AppFrame (100dvh, safe areas; wide screens without ?embed=1 centre a 430px column with a hairline border on a #f4f7f8 page; ?embed=1 fills the iframe).
2. components/ui: Button (teal primary, outline; 54px pills, sm 42; press scale), IconButton (44px, aria-label required), Chip (selected = teal-soft with a 2px teal ring), Segmented (sliding white pill with motion layoutId), Switch (role="switch", knob springs), Card, Ring (SVG, animates to new values with springSoft), ProgressBar, Toast (teal, springs in, aria-live), Sheet (drag down to close, Escape, focus trap), Avatar.
3. components/fx: Burst (n dots at angles with the burst keyframe, colours alternating), Ripple, Waves (three looping SVG layers from the Welcome reference), CountUp, TickNumber (old number slides up and out, new one in).
4. TabBar exactly as the reference (Today, Journal, the raised teal + button → /app/check-in that rotates on hover, Insights, Habits; active tab teal). Layouts: TabLayout for today/journal/insights/habits; FlowLayout (no tab bar, flowScreen) for check-in and new habit; PushLayout for habit detail. AnimatePresence route transitions.
5. Stores (persist to localStorage, seeded from demo.ts on first run): store/checkins.ts, store/habits.ts, store/app.ts with reset() that clears and re-seeds everything.
Build and lint.
```

## Prompt 4: Welcome and Today
```
Open reference/Main.dc.html and reference/Today.dc.html and build /app and /app/today per PAGES.md.
- Welcome: the teal-soft hero with rounded bottom, logo + Log in, glowing floating sun, the big blinking MoodFace (pops in, then floats), Waves, the five small faces that pop in one by one (tap = big face changes mood with a boing), the headline, sub line and button. Skip to /app/today if a check-in already exists from this device.
- Today: header with the time-of-day greeting and avatar (opens the Settings sheet, built in prompt 9), the latest check-in card (tinted, bobbing face → /app/check-in), the week strip of MoodDots (pop in, today outlined), the habits header with the Ring and "x of 6 done", the WaterTracker (+ Glass and 8 tappable slots, the newest drop bounces in), HabitRows (role="checkbox" check: fills with the habit colour, check pops, Burst flies out, tap(); row text → /app/habits/:id), and the perfect-day banner + success() when everything is done.
Build and lint.
```

## Prompt 5: The mood check-in
```
Open reference/CheckIn.dc.html and build /app/check-in per PAGES.md. This is the most important screen; match its feel closely.
- The whole screen background uses moodColor(value, 'soft') and transitions over SCREEN_TINT_MS; update <meta name="theme-color"> live to the same colour and restore it when leaving.
- Step 1: big detailed MoodFace, the mood word (aria-live) and its line in the mood ink, MoodSlider, Next. Steps animate with the step variants and the 3 progress dots stretch for the current step.
- Step 2: small face + title with the mood word, Feelings chips from FEELINGS[moodIndex] (selected = filled with the mood ink, springs), activity tiles (lift + coloured ring when selected), Back / Next.
- Step 3: prompt chips that append to the note, the big textarea, the summary pills, Back / Save check-in (tap()).
- Saved: jump + two Ripples, "Logged. Nice one.", the streak TickNumber 23 → 24 with the flickering flame, the insight line, Back to today / See my journal; success(). Save the entry in store/checkins.ts (Today, Journal and Insights pick it up).
Check that dragging the slider is smooth (no lag) on a mid-range phone profile in DevTools (CPU 4x slowdown). Build and lint.
```

## Prompt 6: Journal
```
Open reference/Journal.dc.html and build /app/journal per PAGES.md: search (expands into an input), the December MoodRibbon (bars grow up one after another; tap to focus a day, tap again to clear), mood filter chips with colour dots, entries grouped by day (card with a mood-coloured top edge, MoodDot, word, time, activity tags, note clamped to 2 lines that expands smoothly on tap, feeling tags in the mood's soft/ink), the empty state, and the "One month ago today" card. New check-ins appear at the top. Build and lint.
```

## Prompt 7: Insights
```
Open reference/Insights.dc.html and build /app/insights per PAGES.md.
- Segmented Week / Month; the Average mood card (word in its ink colour, trend pill, face) with MoodLine: the smooth cubic path from the reference maths, area fill, 3 grid lines, the line drawing in over LINE_DRAW_MS, points popping in with POINT_STAGGER_*, tap a point to grow it and show a tooltip (kept inside the card), and a redraw when switching range. Compute the data from store/checkins.ts (daily average mood), falling back to DAILY_MOOD.
- LiftBars: diverging bars from the centre line (grow left or right with a spring), value in the habit ink, and the walk tip card.
- Through the day: three tinted tiles with bobbing faces and the tip.
Build and lint.
```

## Prompt 8: Habits, habit detail and new habit
```
Open reference/Habit.dc.html and reference/NewHabit.dc.html and build /app/habits, /app/habits/:id and /app/habits/new per PAGES.md.
- /app/habits: list of habits (icon tile, name, streak with flame, this month's %) → detail; + button → new.
- Detail: the hero with the bobbing icon and flickering streak pill, three stats, the December HabitCalendar (done / missed / today / future styles; tapping a past day toggles it with a pop and every stat, streak and Today's row update from the store), the SinceStartedGrid (pops in square by square), the reminder Switch and time chips (toast), and the mood note. Edit → the new-habit form prefilled.
- New habit: the live HabitPreview (icon pops when it changes, border glows in the colour), name input, idea chips that fill every field, icon grid, colour swatches, goal stepper with units, day buttons (selected = the colour's ink with white text) and the summary wording rules, reminder chips, Add habit → the success view with jump, CELEBRATE_BURST and ripple, See it on today / Add another. Save to store/habits.ts.
Build and lint.
```

## Prompt 9: Settings and the desktop Showcase
```
1. Settings Sheet from the avatar on Today: name, daily check-in reminder time, week starts on Mon/Sun, Export my data (download a JSON file of all entries and habits), Reset demo (confirm step, then reset() and go to /app).
2. "/" Showcase per PAGES.md: the Waves along the bottom of the page, left column (logo, h1, line, 5 features, QR panel with QRCodeSVG of `${window.location.origin}/app` on a teal-soft card, "Scan to open it on your phone. No install needed.", Copy link, install tip, "Built with React, Vite and Tailwind", back link from VITE_PORTFOLIO_URL, hidden when empty; add it to .env.example), right column PhoneFrame (light device body, iframe of /app?embed=1 at 390×844 scaled to fit, title "Tide app preview", screen chips under it). Phones (and not ?desktop=1) redirect to /app. Under 900px wide, stack the columns.
Build and lint.
```

## Prompt 10: Polish and phone testing
```
Go through every screen against DESIGN.md "App feel checklist" and the Motion section:
- Every animation listed in DESIGN.md is present, smooth (transform/opacity only, no layout thrashing) and has a reduced-motion version.
- Safe areas, 100dvh, only .app-scroll scrolls, no zoom on input focus, no tap flash, 44px targets, :active styles.
- No black anywhere (#000 or near-black); the darkest colour is navy #263445. White text only on teal or ink shades.
- Lighthouse (mobile): 90+ on Performance, Accessibility and Best Practices; PWA installable. Lazy-load each page.
- Run `npm run build && npx vite preview --host` and tell me the network URL to test on my phone over Wi-Fi. List anything you could not check.
Build and lint.
```

## Prompt 11: Deploy to Netlify
```
Prepare for Netlify: confirm netlify.toml, write README.md (what Tide is, live link placeholder, phone vs desktop, how to install it as an app, privacy: data stays on the device, tech stack, run locally), initialise git if needed, commit, and tell me the exact steps to connect the repo in Netlify (or deploy with `npx netlify deploy --prod`).
```

---

## Optional Prompt 12: Real reminders
```
Add optional real reminders without a backend:
- In Settings, a "Turn on reminders" button that asks for notification permission (only after that tap, never on load).
- When the installed PWA is open or in the background, use the service worker to show a notification at each habit's reminder time and the daily check-in time (schedule with setTimeout on app open for today's remaining reminders; explain clearly in the UI that reminders only work while the app has been opened today, because there's no push server).
- Tapping a notification opens /app/check-in or the habit's detail.
- Feature-detect everything (iOS needs the app installed to the home screen) and fall back to a friendly note.
Build and lint.
```

## After it's live
- **Portfolio card:** link to the Netlify URL. Desktop visitors get the Showcase; phones go straight into the app.
- **Screen recording (recommended):** 30–60 seconds on your phone: Welcome waves → check-in (drag the slider slowly from Rough to Great so the face and colours change, then save) → tick a habit (burst) → add water → Journal → Insights line drawing → New habit celebration.
- **Case study angle:** the single-number mood model (one value drives face, colour and word), the colour blending, and the privacy-first, no-backend approach.
