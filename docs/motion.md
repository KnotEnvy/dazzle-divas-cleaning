# Motion system

Two site versions share one codebase. `site.version.js` picks which one a build ships
(`golden` or `flight`), and `NEXT_PUBLIC_SITE_VERSION` overrides it for one build. `#version/*`
imports resolve to `app/versions/<active>/`, so the inactive version adds nothing to the bundle.
To retire a version, delete its folder and point `site.version.js` at the other one.

## The story

The home page is one turnover day, from an 11 AM checkout to a guest-ready home before a 4 PM
check-in. Scrolling moves the clock. The butterfly leads the visitor through it.

## Parts

| File | Job |
|---|---|
| `components/motion/engine.js` | One rAF loop for all scroll motion. Never intercepts scrolling. Sleeps when idle |
| `components/motion/Scene.js` | `Scene` (pinned or in flow) and `Piece` (keyframed element). `narrowKeys` apply below 768px unless the scene sets `narrowWhen` |
| `versions/flight/SheetFilm.js` | Scroll-scrubbed image sequence on layered canvases |
| `components/motion/LoopVideo.js` | Silent ambient film with a pause button, loaded near the viewport |
| `components/motion/MotionToggle.js` | Site-level "Turn motion off" switch, remembered per browser . Automated browsers (`navigator.webdriver`) get motion off too, so agents read every chapter at once; set `localStorage["dazzle-motion"]="on"` to test motion with Playwright |
| `components/butterfly/Butterfly.js` | The mascot, ported from the checklist app. Wings hinge in CSS 3D |
| `components/butterfly/ButterflyCompanion.js` | The one butterfly that follows the visitor |
| `components/butterfly/Perch.js` | A landing spot for it |

## Rules

1. **Lay out the finished composition in CSS.** Keyframes are offsets away from it. No JavaScript,
   reduced motion, and the motion switch all show that finished layout, unpinned.
2. **Text is always in the server HTML** and stays in the accessibility tree. Fade with opacity, never
   with `display`, `visibility`, or conditional rendering.
3. **Never intercept scrolling.** No wheel or touch handlers that move the page.
4. **Animate transform and opacity only.** No animated blur, filter, box-shadow, width, or top.
5. **No React state in the scroll loop.** Write through refs inside `onProgress`.
6. **The quote path stays calm.** Nothing pins, covers, or delays the form, the call link, or the
   mobile action bar. No pinned scene sits directly before the form without a visible way past it.
7. **Links and buttons are never inside a faded-out piece.** If one must animate, start it visible.
8. **Looping motion over five seconds needs a pause control** (WCAG 2.2.2).
9. **Generated pictures are scenery.** They are `alt=""` and never presented as a job. Photos called
   "real" are the company's own, unaltered.
10. The butterfly never lands on text, fields, or buttons.
