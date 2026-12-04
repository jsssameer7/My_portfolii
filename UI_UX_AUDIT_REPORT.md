# UI/UX, Responsive, Accessibility & Code Quality Audit Report

**Project:** Shaik Sameer Developer Portfolio (`@jsssameer7`)  
**Scope:** Complete codebase inspection (`index.html`, `package.json`, `vite.config.ts`, `src/App.tsx`, `src/index.css`, `src/data/portfolio.ts`, and all 13 components under `src/components/`).  
**Status:** Read-only audit complete. No source code files were modified.

---

## Priority Summary

| Severity | Count | Key Focus Areas |
| :--- | :---: | :--- |
| **Critical** | 1 | Mobile modal height clipping & overflowing 3-column interactive sandboxes |
| **High** | 5 | Fake contact form submission UX, floating Mute button overlapping footer, desktop/tablet `900px–1023px` Hero focal mismatch, modal accessibility (focus trap & scroll lock), low text contrast over bright video frames |
| **Medium** | 6 | Active navbar state initialized to `'about'`, duplicate CTA URL in Contact, Lenis vs. native `#hash` scroll conflict, missing Skip-to-Content link, `<div role="button">` clickable card semantics, reduced-motion handling on video & filter grid transitions |
| **Low** | 4 | Unused `@keyframes border-spin` CSS, preloader scroll lock & button contrast, solid `#050505` focus ring offset on transparent UI, overlapping canvas/video GPU overhead |

---

## Detailed Findings (Ranked by Priority)

### AUD-01 · Critical — Modal Height Clipping & Interactive Sandbox Overflow on Mobile
- **File & Location:** `src/components/Projects.tsx` (lines `100`, `154`, `167`, `199`, `225`, `257`, `665`)
- **Description:**
  1. The project detail modal container (`max-w-2xl` at line `665`) has `overflow-hidden` and no `max-h-[90vh] overflow-y-auto`. On mobile devices or shorter viewports (`< 720px` height), the modal exceeds the viewport height and clips the header close button or bottom CTA links without allowing vertical scrolling.
  2. Inside `InteractiveDemoSandbox`, all four demo panes enforce a rigid `h-64` (`256px`) height, and the E-Commerce (`grid-cols-3`, line `167`) and Agriculture (`grid-cols-3`, line `225`) sandboxes force 3 columns side-by-side on all screen sizes, causing text wrapping, crushed buttons, and vertical overflow on `320px–420px` mobile viewports.
- **Severity:** Critical
- **Recommended Solution:**
  - Add `max-h-[90vh] overflow-y-auto` to the modal dialog container (`line 665`).
  - Replace rigid `h-64` with `min-h-64` across all four sandbox containers and change `grid-cols-3` to `grid-cols-1 sm:grid-cols-3` (and `grid-cols-2` in AMS/Comparison to `grid-cols-1 sm:grid-cols-2`).
- **Suggested Design Improvement:** Keep the modal header sticky (`sticky top-0`) when scrolling inside mobile modals so the close button (`X`) is always immediately reachable.

---

### AUD-02 · High — Contact Form Simulates Delivery Without Sending Data or Validation Feedback
- **File & Location:** `src/components/Contact.tsx` (lines `15–19`, `122–159`, `161–263`)
- **Description:** Submitting the contact form executes `setSubmitted(true)` locally without sending an email, calling an API, or opening a `mailto:` draft. The confirmation copy (`"Thanks for reaching out... Your note is ready."`) misleads users into thinking their message was delivered. Additionally, validation relies solely on browser HTML5 `required` tooltips with no inline field error messages, no loading/sending feedback, and no fallback action.
- **Severity:** High
- **Recommended Solution:**
  - Add explicit client-side validation (name length, email regex, minimum message length) with accessible inline error messages (`aria-invalid`, `aria-describedby`).
  - Wire submission to either a real backend/email service or a transparent two-step workflow (e.g., copying the formatted message to clipboard and launching a pre-filled `mailto:` / GitHub Discussion link, clearly labeled as such).
- **Suggested Design Improvement:** Include a brief `"Opening email client / Copied note"` state with a `"Copy Message Text"` utility button inside the confirmation card so visitors never lose what they typed.

---

### AUD-03 · High — Fixed Mute/Unmute Button Overlaps Footer Links
- **File & Location:** `src/components/BackgroundVideo.tsx` (lines `43–63`) and `src/components/Contact.tsx` (lines `270–291`)
- **Description:** The floating `Unmute / Mute` control is fixed at `right-5 bottom-5 z-40` (`sm:right-8 sm:bottom-8`). When the user scrolls to the bottom of the page, this button sits directly over the footer navigation links (`Projects`, `Back to Top`) on desktop and mobile, obstructing clicks and creating visual collision.
- **Severity:** High
- **Recommended Solution:**
  - Add extra bottom padding to the `<footer>` (`pb-20 sm:pb-24`) or dock the audio toggle safely (e.g., `bottom-4 left-4` or inside the top/bottom safe area away from right-aligned footer links, or auto-offset above the footer).
- **Suggested Design Improvement:** Pair the mute toggle with a subtle compact audio indicator and ensure at least `64px` clearance above footer interactive links across all breakpoints.

---

### AUD-04 · High — Hero Layout vs. Drone Show Focal Breakpoint Mismatch (`900px–1023px`)
- **File & Location:** `src/components/Hero.tsx` (lines `105–120`) and `src/components/DronePortrait.tsx` (lines `744–746`)
- **Description:** `Hero.tsx` switches from the stacked mobile layout (canvas above text) to the full-bleed split desktop layout at Tailwind's `lg:` breakpoint (`1024px`). However, `DronePortrait.tsx` checks `const isDesktop = width >= 900;` to shift the portrait focal center to `focalXDesktop = 0.73` (`73%` from the left). On tablet viewports between `900px` and `1023px`, the text is still stacked below the canvas, yet Shaik Sameer's drone portrait is pushed far to the right, leaving an awkward empty void on the left half of the top canvas.
- **Severity:** High
- **Recommended Solution:**
  - Align `DronePortrait.tsx`'s desktop threshold to `width >= 1024` (matching Tailwind's `lg:` breakpoint in `Hero.tsx`), or pass `isSplitLayout` explicitly via `ResizeObserver` / media query `(min-width: 1024px)`.
- **Suggested Design Improvement:** Center `focalX` at `0.5` whenever the hero text sits below the canvas, and smoothly transition to `0.73` only when the hero typography overlays the left side (`>= 1024px`).

---

### AUD-05 · High — Modal Lacks Keyboard Focus Trap, Focus Restoration, and Background Scroll Lock
- **File & Location:** `src/components/Projects.tsx` (lines `494–501`, `645–776`)
- **Description:** While `Escape` closes the project modal, keyboard users pressing `Tab` move focus behind the backdrop into underlying page sections. Opening the modal does not focus the dialog or close button, closing it does not restore focus to the invoking project card/button, and background Lenis/window scrolling remains active beneath the backdrop.
- **Severity:** High
- **Recommended Solution:**
  - Capture `document.activeElement` before opening, move focus to the modal's close button or dialog container on mount, trap `Tab` / `Shift+Tab` within modal focusable elements, pause Lenis/body scroll while open, and restore focus to the trigger element on close.
- **Suggested Design Improvement:** Add a subtle keyboard hint (`Esc to close`) near the modal close control for power users.

---

### AUD-06 · High — Contrast Drops Below WCAG AA Over Bright Video Frames
- **File & Location:** `src/components/Navbar.tsx` (line `94`, `201`), `src/components/Preloader.tsx` (line `71`), `src/components/Projects.tsx` (lines `103`, `290`, `377–409`), `src/components/BackgroundVideo.tsx` (lines `37–39`)
- **Description:**
  1. `BackgroundVideo` plays fast-cutting action footage with bright white/red/yellow flashes (`0:12`) behind fully transparent (`bg-transparent`) cards and `text-zinc-300`/`text-zinc-400` labels. Without a translucent surface fill on cards or stronger backdrop dimming, contrast periodically drops below WCAG AA `4.5:1`.
  2. `Preloader.tsx` line `71` uses `text-zinc-500` on `#050505` (~4.1:1), and `Navbar.tsx` line `94` uses `text-zinc-400` over an un-scrimmed transparent top bar before scrolling.
- **Severity:** High
- **Recommended Solution:**
  - Upgrade `text-zinc-400` / `text-zinc-500` small text to `text-zinc-200` (`Preloader` skip button to `text-zinc-300`, `Navbar` inactive links to `text-zinc-200`).
  - Give transparent cards a very light translucent dark glaze (`bg-black/25` or `bg-black/30` with `backdrop-blur-md`) so text contrast stays ≥ `4.5:1` even during bright video flashes while preserving full background visibility.
- **Suggested Design Improvement:** Add a subtle top header gradient (`from-black/50 to-transparent`) on the unscrolled Navbar so links never clash with bright video highlights.

---

### AUD-07 · Medium — Initial `activeSection` State Highlights `"About"` While Viewing `"Hero"`
- **File & Location:** `src/App.tsx` (line `23`, lines `54–80`)
- **Description:** `useState('about')` initializes the active navbar indicator to `'about'` on first paint, even though the user starts at the top of `#hero`. If the viewport doesn't trigger `hero` intersection immediately due to `rootMargin: '-35% 0px -50% 0px'`, the `"About"` link displays the gold active underline prematurely.
- **Severity:** Medium
- **Recommended Solution:** Initialize `useState('hero')` in `src/App.tsx` line `23`, and ensure `IntersectionObserver` cleanly clears/sets `hero` when near `scrollY < 160`.
- **Suggested Design Improvement:** Keep the navbar underline hidden while in `#hero` so the first section indicator lights up intentionally as the user scrolls into `01. About Me`.

---

### AUD-08 · Medium — Duplicate CTA URL in Contact Section & Generic Repo Links
- **File & Location:** `src/components/Contact.tsx` (lines `63–82`) and `src/data/portfolio.ts` (lines `172`, `195`, `218`, `241`)
- **Description:** In `Contact.tsx`, `"GitHub @jsssameer7"` and `"Explore Projects"` both point to the exact same URL (`https://github.com/jsssameer7`). Visitors clicking `"Explore Projects"` expect either to jump to `#projects` or view repositories (`?tab=repositories`), rather than hitting an identical button destination.
- **Severity:** Medium
- **Recommended Solution:** Point `"Explore Projects"` to `#projects` (using smooth scroll `onNavigate` or `?tab=repositories` if external) or replace the duplicate button with a clear secondary action like `"Copy GitHub URL"` / `"View Repositories"`.
- **Suggested Design Improvement:** Update `repoUrl` per project if individual GitHub repository URLs exist, or label card secondary buttons `"GitHub Profile"` so visitors aren't surprised when it opens the profile page.

---

### AUD-09 · Medium — Footer Anchor Links Bypass Lenis and Conflict with `scroll-smooth`
- **File & Location:** `index.html` (line `2`) and `src/components/Contact.tsx` (lines `283–288`)
- **Description:** `index.html` enables native CSS `scroll-smooth` while `src/App.tsx` runs `Lenis` smooth scrolling (`duration: 1.05`). In `Contact.tsx` lines `283–288`, the footer `"Projects"` (`href="#projects"`) and `"Back to Top"` (`href="#hero"`) links use raw anchor hashes instead of `lenis.scrollTo` (`onNavigate`), causing native `scroll-smooth` to fight Lenis's RAF scroll loop.
- **Severity:** Medium
- **Recommended Solution:** Remove `scroll-smooth` from `<html>` in `index.html` when Lenis is active, and pass `onNavigate` to `Contact` (or intercept `#projects`/`#hero` clicks) so all in-page navigation uses one unified smooth scroll engine.
- **Suggested Design Improvement:** Keep `scroll-smooth` only as a conditional fallback when `prefers-reduced-motion: no-preference` and Lenis is inactive.

---

### AUD-10 · Medium — Missing "Skip to Main Content" Keyboard Landmark
- **File & Location:** `src/App.tsx` (lines `95–114`)
- **Description:** Keyboard users must tab through the Navbar wordmark, 5 nav links, and GitHub CTA before reaching the Hero CTA or main content. There is no skip link targeting `#main-content`.
- **Severity:** Medium
- **Recommended Solution:** Add `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to main content</a>` as the first focusable element inside `App.tsx`, with `id="main-content"` on `<main>`.
- **Suggested Design Improvement:** Style the focused skip link with the portfolio's `#F2B705` high-contrast badge treatment in the top-left corner.

---

### AUD-11 · Medium — Clickable Project Card Uses `<div role="button">` Wrapping Block Headings
- **File & Location:** `src/components/Projects.tsx` (lines `362–394`)
- **Description:** `TiltProjectCard` turns the top card region (containing an image, metadata, `<h3>`, and `<p>`) into a `<div role="button" tabIndex={0}>`. Interactive `div` wrappers around heading elements create verbose screen-reader announcements and lack an explicit `"View project details"` accessible label.
- **Severity:** Medium
- **Recommended Solution:** Replace the `<div role="button">` wrapper with a dedicated `<button type="button" aria-label={`Open details for ${project.title}`}>` around only the thumbnail image or title link, keeping the card's description text cleanly selectable.
- **Suggested Design Improvement:** Make the thumbnail image and project title clean interactive triggers while leaving body text copy-selectable.

---

### AUD-12 · Medium — Reduced Motion Not Respected by Background Video & Filter Animations
- **File & Location:** `src/components/BackgroundVideo.tsx` (lines `26–35`), `src/components/Skills.tsx` (lines `78–92`), `src/components/Projects.tsx` (lines `560–568`)
- **Description:**
  1. `BackgroundVideo` continuously auto-plays rapid-cut action footage even when the user's OS sets `prefers-reduced-motion: reduce`.
  2. `Skills.tsx` and `Projects.tsx` filter grids animate cards with `whileInView` + `layout` without `AnimatePresence`; switching tabs rapidly can leave newly filtered cards temporarily invisible until scrolled or cause layout snapping, and neither section handles an empty filter result state gracefully.
- **Severity:** Medium
- **Recommended Solution:**
  - Respect `useReducedMotion()` in `BackgroundVideo.tsx` by pausing auto-playback (or displaying a static darkened frame with an optional `"Play Video"` toggle) when reduced motion is preferred.
  - Wrap filtered grids in `AnimatePresence mode="popLayout"` (or use `animate` instead of `whileInView` on dynamic filter items) and add a fallback empty state message (`"No items match this filter"` + `"Reset filter"` button).
- **Suggested Design Improvement:** Add a subtle Play/Pause control alongside the Mute/Unmute button so any user can pause the background video if desired.

---

### AUD-13 · Low — Scroll Not Locked During Preloader & Preloader Button Contrast
- **File & Location:** `src/components/Preloader.tsx` (lines `13–21`, `68–74`)
- **Description:** While the 1.15s preloader curtain covers the viewport, mouse-wheel and keyboard scrolling can move the underlying page before the user sees the hero. Also, the `"Enter Portfolio"` skip button uses `text-zinc-500` on `#050505` (borderline contrast).
- **Severity:** Low
- **Recommended Solution:** Prevent scroll while `preloaderVisible` is true (or pause Lenis until `onComplete`), and brighten `"Enter Portfolio"` to `text-zinc-300`.
- **Suggested Design Improvement:** Ensure `"Enter Portfolio"` appears immediately keyboard-focusable without competing visually with the monogram reveal.

---

### AUD-14 · Low — Unused CSS Keyframe & Hardcoded `#050505` Focus Ring Offsets
- **File & Location:** `src/index.css` (lines `31–38`, `98`), `src/components/Navbar.tsx` (line `122`), `src/components/MagneticButton.tsx` (line `49`)
- **Description:**
  1. `@keyframes border-spin` in `src/index.css` (lines `31–38`) is unused dead CSS.
  2. `MagneticButton` and `Navbar` CTA buttons apply `focus-visible:ring-offset-[#050505]`, which draws a solid `#050505` outline gap even when floating over transparent glass/video surfaces.
- **Severity:** Low
- **Recommended Solution:** Remove the unused `@keyframes border-spin` rule from `src/index.css` and replace `focus-visible:ring-offset-[#050505]` with `focus-visible:ring-offset-black/70` or remove the offset in favor of `ring-2 ring-[#F2B705]`.
- **Suggested Design Improvement:** Keep all focus indicators uniform across buttons, tabs, and links using a clean high-contrast 2px `#F2B705` ring.

---

### AUD-15 · Low — Simultaneous Background Canvas + HD Video + Drone Canvas GPU Load
- **File & Location:** `src/App.tsx` (lines `107–108`), `src/components/BackgroundCanvas.tsx` (lines `43–128`)
- **Description:** `BackgroundCanvas` runs a continuous `requestAnimationFrame` loop rendering 42–85 floating embers on top of a full-screen HD `<video>` and the Hero's `DronePortrait` 2D/ImageData canvas. Over the high-motion background video, the tiny `BackgroundCanvas` particles are barely visible while consuming an extra compositor layer and RAF loop.
- **Severity:** Low
- **Recommended Solution:** Either disable `BackgroundCanvas` when `BackgroundVideo` is active (or toggle it only when the video is paused/hidden) to reduce battery/GPU usage on mobile devices.
- **Suggested Design Improvement:** Reserve ambient ember particles for low-motion or static fallback modes so the background video and Hero drone show remain crisp and responsive.

---

### AUD-16 · Low — Direct Synchronous `setState` Pattern & Missing Image Loading Skeletons
- **File & Location:** `src/components/Hero.tsx` (lines `22–26`, `60–64`), `src/components/About.tsx` (lines `58–65`), `src/components/Projects.tsx` (lines `35–42`)
- **Description:**
  1. `Hero.tsx` resets `setDisplay(value)` and `setTypedText(...)` synchronously inside `useEffect` when `prefersReducedMotion` toggles, which can trigger an extra render cycle.
  2. `About.tsx` portrait and `Projects.tsx` demo thumbnails lack explicit `loading` / placeholder shimmer states while large images decode on slow connections (`decoding="async"`, `width`/`height` attributes).
- **Severity:** Low
- **Recommended Solution:** Derive reduced-motion display values directly during render instead of syncing via `useEffect`, and add subtle skeleton/fade-in transitions on `onLoad` for portfolio images.
- **Suggested Design Improvement:** Add `decoding="async"` and an `onLoad` opacity fade (`opacity-0 -> opacity-100`) on project demo cards so images never pop in abruptly.

---

## Next Steps
Please review the issues above and let me know which items (or **all** of them) you approve me to fix. I have left all source code untouched until you confirm.
