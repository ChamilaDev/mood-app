# Tide: design system

Calm, friendly and encouraging: a white app with soft colours that respond to how you feel. Rounded everything, springy motion, small celebrations. **No black**: the darkest colour is navy text.

## Colour
| Token | Hex | Use |
|---|---|---|
| bg | #ffffff | page background, cards (1px `line` border + soft shadow) |
| soft | #f4f7f8 | inner panels, inputs, future days, unselected chips' fill |
| card-2 | #edf2f3 | tracks, empty slots, segmented background |
| line / line-2 | #e4eaec / #cdd7da | borders / unchecked circles, missed days |
| ink | #263445 | text (navy, never black) |
| tx-2 / tx-3 / tx-4 | #4c5b6b / #64748a / #9aa8b5 | secondary / captions / disabled |
| teal | #13857f (hover #0e6e69, soft #e1f4f2, wave #9edbd5 / #5cbdb4) | primary buttons, active tab, centre + button, selected chips, today outline, reminders |

### The mood scale (value 0–100 → 5 named moods)
| Mood | Range | Fill | Soft (screen tint) | Ink (text) |
|---|---|---|---|---|
| Rough | 0–12 | #8b7cf6 lilac | #f1eefe | #5b4bc4 |
| Low | 13–37 | #5aa9e6 sky | #e8f3fc | #2a6fa8 |
| Okay | 38–62 | #f6c445 sun | #fef6e0 | #8a6200 |
| Good | 63–87 | #5cc98a green | #e6f7ee | #1f7a4a |
| Great | 88–100 | #ff8f6b peach | #fff0ea | #b4441f |
Colours **blend smoothly** between stops as the slider moves (linear RGB mix between neighbouring stops), and the word snaps to the nearest named mood.
Habit colours use the same set plus teal, each with its soft and ink shade.

## The face (MoodFace)
SVG viewBox 100×100: circle r46 in the blended fill; eyes are navy ellipses at (37,45) and (63,45) that grow slightly taller with mood (ry 5 → 6.5) and blink every ~4 s; the mouth is `M34 63 Q50 (63 + k) 66 63` with k = −14 + 30·t (frown → smile); blush circles at (27,58)/(73,58) fade in with mood; eyebrows only on the big Check-in face: they tilt up in the middle when sad and lift into soft arches when happy (never angled down, which looks angry). Small faces (dots, cards) skip the brows and blush.

## Type
**Nunito** 400–900 everywhere. h1 30/900 (−0.025em), h2 20/800, body 15, sm 13.5, xs 12, labels 12/800 uppercase +0.05em. Big mood word 40/900. Numbers in stats 24–30/900.

## Shape
Pill buttons 54px (sm 42); icon buttons 44px circles; cards radius 26; hero cards 28–30; sheets 32 top; chips 40px pills; habit icon tiles 46px radius 16; tab bar 84px with a raised 58px teal rounded-square + button (radius 20, white ring) that rotates 90° on hover.

## Motion (the important part)
Two easings: smooth `cubic-bezier(.2,.8,.2,1)` for movement, spring `cubic-bezier(.34,1.56,.64,1)` (or motion springs) for anything that pops.
- **Screen enter:** children rise 16px and fade, staggered ~70ms.
- **Welcome:** three layers of SVG waves loop sideways at different speeds (9s, 6s reversed, 12s); the sun glows and floats; the big face pops in, floats and blinks; the five small faces pop in one by one; tapping one scales it up and recolours the big face.
- **Check-in:** as the slider moves the face, word, ink and whole-screen tint update live (colour transitions 300–600ms); when the mood word changes the face does a quick springy "boing"; progress dots stretch for the current step; steps slide in. Chips spring when selected. Saving: the face **jumps** (squash and stretch), two ripples expand from it, "Logged. Nice one." rises in, the streak number **ticks up** from 23 to 24 with a flickering flame.
- **Today:** week-strip faces pop in; ticking a habit fills the circle with its colour, the check **pops** (scale .4 → 1.18 → 1) and a **burst** of 8 dots flies out; the habits ring springs to the new value; water drops **drop in** with a bounce; finishing everything shows a "perfect day" banner that pops in.
- **Journal:** the December ribbon's bars grow up from the bottom one after another; tapping a bar dims the others and filters the list; entry cards expand smoothly.
- **Insights:** the mood line **draws itself** (stroke-dashoffset), the area fades in, then points pop in left to right; tapping a point grows it and shows a tooltip; Week/Month switches redraw it; lift bars grow from the centre line to the left or right; time-of-day faces bob gently.
- **Habit detail:** the icon bobs, the streak flame flickers, calendar days pop when toggled, the since-started grid pops in square by square, the reminder switch knob springs.
- **New habit:** the preview card updates live (icon pops on change, the border glows in the chosen colour), selected icon/colour/day buttons spring up; "Add habit" plays a jump + a 12-dot burst + ripple.
- **Toasts** spring up from the bottom and leave after 2s. Call `tap()` on ticks, chips and steps, `success()` (a slightly longer vibration) on saving a check-in and finishing all habits.

## App feel checklist (every screen)
1. Viewport `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover, interactive-widget=resizes-content`.
2. `theme-color` #ffffff, but on the Check-in screen update it live to the mood tint so the browser bar matches (restore on leave). `apple-mobile-web-app-capable=yes`, status bar `default`, title `Tide`, apple-touch-icon.
3. `html, body, #root { height: 100%; overflow: hidden; overscroll-behavior: none }`; app frame `100dvh`; only the content area scrolls.
4. Safe areas on header, tab bar and bottom buttons.
5. No tap flash, `touch-action: manipulation`, `user-select: none` on controls; inputs at 16px+.
6. Sheets close on backdrop tap, Escape and a downward drag over 80px.
7. Every hover style has an `:active` style; buttons scale down slightly when pressed.
