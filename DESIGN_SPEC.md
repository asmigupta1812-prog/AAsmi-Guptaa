# Design Specification: Igloo Inc. Reference Blueprint -> Pioneer Education

## 1. Layout & Spatial Architecture
- **Full-Viewport Spatial Canvas**: Fixed `100vw × 100vh` Three.js WebGL background stage (`div#webgl`) layered beneath a semantic, scroll-driven DOM interface.
- **Section Sequence (4-Act Storytelling Flow)**:
  1. **Preloader (`#loader`)**: Centered `#A0A5B1` full-bleed backdrop displaying an animated ASCII character progress bar (`---===+++=`) that fades out (`opacity` 400ms cubic) once the WebGL scene is ready.
  2. **Act 1 — Glacial Citadel & Manifesto (Hero)**: Sweeping low-poly glacial mountain ridges, crystalline geodesic igloo/citadel dome, snow terrain, and atmospheric particle drift. Left-aligned editorial intro block paired with a top-bar navigation chrome and bottom scroll cue.
  3. **Act 2 — Interactive Crystalline Showcase (`Programs`)**: Transitions into a deeper slate cavern (`#222B42` -> `#09121F`) containing interactive faceted ice cubes with glowing internal 3D geometric artifacts. Selecting any cube triggers a chromatic-lens detail chamber displaying full curriculum details, subjects, and enrollment actions.
  4. **Act 3 — Interactive Particle Portal (`Learning Ecosystem`)**: Luminous 3D particle constellation above a polar grid floor that morphs between distinct geometric forms via Prev/Next arrows and keyboard `← / →` navigation.
  5. **Act 4 — Chandigarh Centres & Counselling (`Centres & Contact`)**: Structured 2-branch architectural grid (Sector 40-D & Sector 20-D) paired with direct phone/WhatsApp/Instagram actions and a validated counselling inquiry form, anchored by a quiet footer.
- **Container & Spacing Scale**:
  - Max content width: `1200px` (`max-w-[1200px]`), horizontal outer margins matching Igloo's responsive `topMargin`: `90px` (`>=1600px`), `45px` (`desktop`), `25px` (`mobile <640px`).
  - Header/Nav behavior: Fixed single-row 3-zone top bar (`[Brand Wordmark] — [4 Nav Links] — [1 Primary CTA]`), transitioning seamlessly from transparent over the bright glacial sky to crisp frosted slate (`rgba(15, 23, 42, 0.88)`) on scroll.
  - Footer structure: Quiet 3-column architectural footer with Pioneer Education summary (Est. 1998, led by L.K. Gupta), Chandigarh branch addresses, direct numbers, Instagram link, and copyright notice.

## 2. Typography
- **Font Families (Closest Free Google Fonts Match)**:
  - **Primary Technical / Display & HUD Face**: `IBM Plex Mono` (weights `400` Regular, `500` Medium, `600` SemiBold) — exact match to Igloo's `IBMPlexMono-Regular` and `IBMPlexMono-Medium`.
  - **Secondary Editorial Body Face**: `Plus Jakarta Sans` (weights `400` Regular, `500` Medium, `600` SemiBold) for crisp readability in long-form curriculum summaries and form controls.
- **Hierarchy & Scale**:
  - Hero Headline: `clamp(2.25rem, 4.2vw, 3.85rem)`, weight `500`–`600`, `letter-spacing: -0.03em`, `line-height: 1.06`, `text-wrap: balance`.
  - Section Headings: `clamp(1.75rem, 2.8vw, 2.5rem)`, weight `500`, `letter-spacing: -0.02em`, `line-height: 1.15`.
  - Card / Cube Titles: `1.125rem`–`1.375rem` (`IBM Plex Mono` / `Plus Jakarta Sans`), weight `500`.
  - Body Prose: `0.95rem`–`1rem` (`15px–16px`), `line-height: 1.65`, measure `60ch–72ch`.
  - HUD Labels & Metadata: `0.75rem`–`0.8125rem` (`12px–13px`), `IBM Plex Mono`, `tabular-nums`, `letter-spacing: 0.04em`.

## 3. Color Palette (Red & White Theme Adapted from Igloo Spatial Architecture)
- **Daylight Alabaster & Pure White Canvas (Act 1 & Cards)**:
  - Sky & Ground Canvas: `#F5F5F7`, `#F6F6F8`, `#FFFFFF`
  - Architectural Mountain & Card Borders: `#E4E4E7`, `#D9D6DB`, `#FECACA`
  - Primary Ink on White: `#18181B`, `#3F3F46`, `#52525B`
- **Crimson & Deep Oxblood Surfaces (Preloader, Acts 2–4, & Accents)**:
  - Primary Crimson Accent & CTAs: `#B91C1C` (hover `#991B1B`), `#DC2626`, `#EF4444`
  - Deep Crimson Cavern & Footer: `#7F1D1D`, `#5C0D14`, `#23070C`, `#1A060A`
  - Soft Rose / Light Crimson Highlights: `#FEF2F2`, `#FEE2E2`, `#FCA5A5`, `#F5E8EA`

## 4. Imagery & 3D Visual Style
- **Procedural Real-Time 3D Assets (Zero Broken External Textures)**:
  - Faceted low-poly glacial mountains with vertex-lit snow caps and subtle mist planes.
  - Geodesic crystalline dome ("Pioneer Citadel") with structural wireframe cage and warm interior beacon.
  - Transmissive-look faceted crystal cubes with suspended glowing 3D artifacts (Orbital Atom, Precision Truss, Compass Star).
  - Soft radial contact shadows and exponential atmospheric fog (`THREE.FogExp2`) blending geometry cleanly into the sky/cavern horizon.
  - Measured contrast scrims (`rgba(9, 18, 31, 0.72)` / subtle light frost panels without `backdrop-filter` over WebGL) ensuring `>= 4.5:1` WCAG AA text contrast.

## 5. Animations & Interactions
- **Preloader Sequence**: 5s stepped ASCII glyph loop (`---===+++=`), fading out smoothly (`400ms`, `cubic-bezier(0.16, 1, 0.3, 1)`).
- **3D Motion & Damping**: Frame-rate-independent exponential damping (`THREE.MathUtils.damp`) on camera parallax, scroll progress interpolation, cube hover tilt, and particle constellation morphs (`1.2s`–`1.6s` smooth easing).
- **UI Micro-Interactions**: Hover/focus state transitions settle in `160ms`–`200ms` using `cubic-bezier(0.16, 1, 0.3, 1)` on compositor properties (`transform`, `opacity`).
- **Procedural Spatial Audio (Optional, Muted by Default)**: Web Audio API soft glacial wind pad and crystalline chime feedback on cube/pillar transitions, toggled via bottom HUD control.
- **Reduced Motion**: Respects `prefers-reduced-motion: reduce` by disabling auto-scroll parallax shifts and instantaneous state swaps.

## 6. Responsive Behavior
- **Breakpoints**:
  - Wide Desktop (`>= 1600px`): `90px` outer margin, generous asymmetric 2-column splits.
  - Standard Desktop (`1024px–1599px`): `45px`–`64px` margins, full 3-column cube showcase & 2-column detail chamber.
  - Tablet (`640px–1023px`): `32px` margins, 2-column cube grid, stacked detail chamber.
  - Mobile (`< 640px`): `20px–25px` margins, single-column stacked cards, collapsible mobile nav drawer, sticky header height strictly `< 10%` of viewport height (`~56px`), minimum `44px` touch targets.
