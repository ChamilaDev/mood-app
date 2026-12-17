# Tide: routes and behaviour

## `/` Showcase (desktop) or redirect (phone)
- Phone (and no `?desktop=1`): redirect to `/app`.
- Desktop: white page with the looping waves along the bottom, max-width 1200, two columns.
  - **Left:** Tide logo, h1 "Tide", one line ("A calm habit and mood journal: check in in ten seconds and see what actually lifts your mood."), 5 feature lines (10-second mood check-in, Habits with gentle streaks, A private journal, Insights that connect habits and mood, Stays on your phone), a QR panel (`QRCodeSVG` of `${origin}/app`, navy on a teal-soft card), "Scan to open it on your phone. No install needed.", Copy link, an install tip, "Built with React, Vite and Tailwind", and a back link to the portfolio (`VITE_PORTFOLIO_URL`).
  - **Right:** PhoneFrame: iframe of `/app?embed=1` at 390×844 in a light device body (radius 56, 12px #e4eaec bezel, soft shadow, no fake notch or status bar), scaled to fit. Chips under it jump to Welcome, Today, Check-in, Journal, Insights, Habit, New habit.

## `/app` Welcome (reference/Main.dc.html)
Teal-soft hero with rounded bottom corners: logo + "Log in" (→ /app/today), floating sun, the big blinking face, three looping wave layers, and five small mood faces (tap one to change the big face). Below: h1 "Small check-ins. / The big picture." (second line teal), the sub line, **How are you feeling?** (→ /app/check-in) and "Private by default. Your entries stay on your phone." If the user has already checked in once, open on /app/today instead.

## `/app/today` (reference/Today.dc.html)
- "Thursday, 17 December", "Good afternoon, Sanduni" (morning/afternoon/evening from the demo time 2:41 pm), avatar SD.
- **Latest check-in card** (tinted with that mood's soft colour): bobbing face, "This morning · 9:10 am", "You felt good", feelings + note snippet, a + button → /app/check-in. After a new check-in, it shows the newest one.
- **Week strip** Mon 14 – Sun 20: a small face for each day with a check-in (Mon Low, Tue Good, Wed Great, Thu Good), empty circles for future days, today outlined in teal.
- **Today's habits:** ring + "4 of 6 done · keep going" (water counts as one habit, done at 8 glasses), + → /app/habits/new.
  - **Water** card: "6 of 8 glasses", "+ Glass" button and 8 drop slots (tap a slot to set the count; the newest drop bounces in).
  - Habit rows: icon tile, name (struck through when done), flame + streak + detail, and a round check (`role="checkbox"`) with the pop + burst animation. Tapping the row text opens /app/habits/:id.
  - All done → yellow "perfect day" banner + `success()`.

## `/app/check-in` (reference/CheckIn.dc.html), full screen, no tab bar
The whole screen is tinted with the blended mood colour. Close (×), 3 progress dots, the time.
1. **How are you feeling right now?** Big MoodFace (232px) with brows and blush, the mood word (40px) and a line under it (Rough: "It's OK to have days like this", Low: "Thanks for being honest", Okay: "Steady is good", Good: "Nice, what helped?", Great: "Love that for you"), the rainbow slider (default 72 = Good), 5 tappable mood names under it, Next.
2. **What's behind feeling {mood}?** small face + title; **Feelings** chips (8, a different set per mood, multi-select; selected = filled with the mood ink); **What were you doing?** 4×2 grid of activity tiles (Work, Family, Partner, Exercise, Sleep, Food, Outdoors, Screens) that lift and get a coloured ring when selected; Back / Next.
3. **Anything on your mind?** prompt chips that append to the note (What made you smile?, One thing I'm grateful for, What drained me?), a big white textarea, a summary of mood + 2 feelings + 2 activities, Back / **Save check-in**.
4. **Saved:** jumping face with two ripples, "Logged. Nice one.", the streak pill ticking 23 → 24, an insight line (good moods: "You've felt good on 5 of the 6 days you walked this month."; lower moods: "Thanks for checking in. Hard days count too, and they help you spot patterns."), Back to today / See my journal. The entry is added to store/checkins.ts.

## `/app/journal` (reference/Journal.dc.html)
- "Journal" + search button (filters entries by text).
- **December so far:** "Mostly good · 11 of 17 days" and a ribbon of 17 bars (height and colour by that day's mood) plus faint stubs for the rest of the month. Tap a bar to show only that day (others dim; the label shows "14 December · Low · tap again to clear").
- Mood filter chips: All, Great, Good, Okay, Low, Rough (with colour dots); an empty state when nothing matches.
- Entries grouped by day: card with a mood-coloured top edge, face, mood word, time, activity tags, the note (2 lines, tap to expand) and feeling tags in the mood's soft/ink colours.
- "One month ago today" card at the end (yellow-soft).

## `/app/insights` (reference/Insights.dc.html)
- Week / Month segmented control.
- **Average mood** card: the average's word in its ink colour, a trend pill ("+0.4 vs last week" / "+0.3 vs November"), a face, and the **MoodLine**: smooth curve (cubic between points, y = 124 − mood × 27 in a 314×170 box), area fill, grid lines, points coloured by mood; tap a point for a tooltip ("Mon 14 · Low"). Week = Fri 11 to Thu 17; Month = 1–17 Dec.
- **What lifts your mood:** diverging bars from a centre line (Time with family +1.1, Reading before bed +0.8, Morning walk +0.7, Screens after 10 pm −0.9) and a teal tip: "Walk days lean happier. You felt good or great on 10 of the 15 days you walked."
- **Through the day:** Morning Good, Afternoon Okay, Evening Good, each with a bobbing face, plus a one-line tip.

## `/app/habits/:id` Habit detail (reference/Habit.dc.html) — demo opens Morning walk
Back, "Habit", edit (→ new-habit form prefilled). Green hero with a soft wave: bobbing icon tile, "Morning walk", "20 minutes · every day · before 9 am", flame streak pill. Stats: days this month (15/17), best streak (10), walks in total (27). **December calendar** (Mon-first, 1 Dec in column 2; done = green with dark green numbers, missed = outlined, today = teal ring, future = grey and disabled; tapping a past day toggles it and every stat recalculates). **Since you started** grid (16 Nov – 20 Dec, 7 columns; started 17 Nov; missed 19 Nov, 26 Nov, 3 Dec, 14 Dec), "27 of 31 days". Reminder switch + time chips (7:00, 7:30, 8:00, 8:30; toast on change). Mood note: "Mood averages 2.7 when you walk and 2.0 when you don't."
`/app/habits` (the Habits tab) lists all habits with their streaks and opens the detail.

## `/app/habits/new` New habit (reference/NewHabit.dc.html)
Live **preview card** at the top (icon tile, name, "10 min · weekdays · morning", glowing border in the chosen colour). Name input (32 chars), idea chips that fill everything (Stretch, Drink water, Call a friend, Journal, Lights out by 11), 8 icons, 6 colours, goal stepper (−/+ 5 for minutes, 1 otherwise) with min / times / pages, day buttons (summary says every day / weekdays / weekends / n days a week), reminder (Morning, Noon, Evening, Off), **Add habit** (in the colour's ink shade) → success view (jumping icon, burst, "'Stretch' is ready", note, See it on today / Add another). The habit is added to store/habits.ts and appears on Today.

## Settings (sheet from the avatar on Today)
Name, check-in reminder time, week starts on (Mon/Sun), export my data (downloads a JSON file), **Reset demo** (confirm, then clear and re-seed).
