# DESIGN.md
## The Quiet Instrument
### Visual Design Direction for a Muslim Prayer Times App

> Design the app as a beautifully crafted personal instrument for observing the rhythm of the prayer day. It should feel tactile, calm, precise, and quietly spiritual — not like a conventional religious utility app.

This document defines the visual and interaction language for the application. Treat it as the source of truth when designing new screens, redesigning existing screens, or implementing UI components.

---

## 1. Design Intent

Create a distinctive interface that combines:

- The material sensitivity and industrial-design craftsmanship of early-2000s Apple products.
- The warmth and quiet imperfection of natural materials.
- The precision of an astronomical or horological instrument.
- Restrained, physically believable dimensionality.
- The atmosphere of natural light moving through a day.
- The clarity, accessibility, and responsiveness expected from a modern mobile app.

The result should feel like a **modern digital object with a physical soul**.

It must not feel like a retro interface, a vintage clock app, a generic Islamic app, or a skeuomorphic theme applied indiscriminately.

### Desired emotional qualities

- Quiet, not empty
- Warm, not sentimental
- Refined, not luxurious in an ostentatious way
- Tactile, not toy-like
- Spiritual, not ornamental
- Precise, not clinical
- Contemporary, not trendy
- Personal, not social-feed driven

### Design principle

**Material in appearance. Digital in behavior. Quiet in personality.**

---

## 2. Creative References and How to Interpret Them

Use references as principles, not as assets to copy.

### Early-2000s Apple industrial design

Borrow:
- Carefully considered physical controls
- Softly rounded geometry
- Brushed, satin, or polished material accents
- Subtle edge highlights
- Clear hierarchy and generous spacing
- Delightful, direct interactions
- A sense that every detail was intentionally designed

Do not copy:
- Mac OS Aqua UI
- Glossy blue buttons
- Old desktop window chrome
- Excessive reflections
- Literal iPod or iMac components

### Astronomical and horological instruments

Borrow:
- Fine engraved markings
- Circular scales and calibrated indicators
- Precise alignment
- Restrained metallic details
- A sense of time as something observed, not merely displayed

Do not make the interface difficult to read or require users to decode decorative instruments.

### Natural architecture and materials

Borrow:
- Limestone, plaster, paper, wood, aged metal, and smoked glass
- Soft directional light
- Natural tonal variation
- Quiet architectural forms
- Shadows that reveal depth

Do not use large texture overlays that reduce legibility or make the app resemble a photograph of a physical object.

### Neumorphism

Use it as a **small supporting technique**, not the primary visual system.

Borrow:
- Recessed controls
- Gently raised surfaces
- Soft contact shadows
- Subtle highlights along edges

Do not:
- Apply dual shadows to every component
- Use low-contrast text
- Make every surface appear inflated
- Sacrifice accessibility for visual effect

---

## 3. Core Visual Language

The interface should be built from four visual layers.

### Layer A — Architectural foundation

The main canvas is a calm, matte surface inspired by limestone, warm plaster, or natural paper.

Characteristics:
- Mostly flat
- Warm neutral tone
- Very subtle tonal variation, if any
- No obvious repeating texture
- High enough contrast for functional content

### Layer B — Instrument surfaces

Selected components may feel like precision objects set into the canvas.

Examples:
- Prayer-time dial
- Qibla compass
- Timer controls
- Active prayer indicator
- Small toggles and tactile controls

Characteristics:
- Satin metal or ceramic-like finish
- Restrained edge highlights
- Fine markings
- Controlled shadows
- Clear interaction states

### Layer C — Atmospheric environment

A limited photographic or rendered environment introduces the natural world.

Examples:
- Dawn horizon
- Soft sunlight on a wall
- A quiet architectural arch
- Muted sunset
- Deep evening sky

Characteristics:
- Editorial and atmospheric
- Used selectively
- Never competes with prayer times
- No generic stock-photo feeling
- Avoid busy imagery behind important text

### Layer D — Functional digital information

All information remains unmistakably digital and easy to scan.

Characteristics:
- Crisp typography
- Clear alignment
- Tabular numerals for time
- Predictable layouts
- Accessible controls
- Minimal decoration around essential information

The contrast between tactile surfaces and precise digital information is intentional.

---

## 4. Colour Direction

Use a restrained material palette. Avoid the conventional bright-green-and-gold religious-app palette.

### Foundation palette

| Token | Suggested value | Purpose |
|---|---|---|
| `limestone` | `#E9E0D2` | Primary light canvas |
| `warm-paper` | `#F4EFE6` | Elevated light surfaces |
| `sandstone` | `#C9BBA8` | Borders, dividers, secondary details |
| `charcoal-olive` | `#252923` | Primary dark text and dark surfaces |
| `weathered-sage` | `#A5A58B` | Secondary accent |
| `aged-brass` | `#C68B55` | Active state and restrained highlights |
| `twilight-slate` | `#454C60` | Evening and night atmosphere |
| `soft-ink` | `#574E44` | Secondary text on light surfaces |

These values are starting points, not rigid requirements. Preserve the overall material character when adapting them to the existing brand or platform.

### Colour rules

- Use neutral colours for most of the interface.
- Reserve aged brass for meaningful emphasis, not decoration.
- Use sage as a supporting colour, not a dominant green theme.
- Avoid bright gold, neon green, saturated purple, and excessive gradients.
- Avoid assigning a different arbitrary colour to every prayer.
- Use colour, shape, text, and position together to communicate state.
- Verify contrast in both light and dark environments.

### Dark mode

Dark mode should feel like a different material environment, not a simple inversion.

Use:
- Charcoal, deep olive, slate, and muted midnight tones
- Softly differentiated surfaces
- Warm highlights
- Controlled ambient light

Avoid:
- Pure black as the default background
- Neon accents
- Glowing prayer times
- Excessive blur or glass effects

---

## 5. Light and Time as a Design System

The application is intrinsically connected to the changing light of the day.

Treat the prayer day as a subtle environmental progression.

| Period | Atmosphere | Visual character |
|---|---|---|
| Fajr | First light | Deep slate, muted blue, faint warm horizon |
| Sunrise | Emerging warmth | Pale amber, soft ivory |
| Dhuhr | Clear daylight | Limestone, neutral warmth, crisp shadows |
| Asr | Late afternoon | Weathered sage, long shadows |
| Maghrib | Sunset | Aged brass, muted amber, dusky slate |
| Isha | Quiet night | Charcoal, midnight slate, restrained warmth |

This progression may influence:
- The atmospheric image or illustration
- Background tone
- Accent temperature
- Ambient shadow character
- Small transitions between states

It must **never compromise readability, contrast, or predictability**.

Do not create dramatic animated skies, constant colour cycling, or distracting full-screen transitions. Changes should be subtle and gradual.

---

## 6. Signature Component: The Prayer-Time Instrument

The prayer-time experience should have a distinctive visual anchor.

Consider a circular instrument inspired by an astronomical dial or precision clock.

It may include:
- Fine calibrated marks
- A clear current-time indicator
- Prayer-time positions
- A restrained central display
- A small active-prayer accent
- Sunrise and sunset markers where useful

The instrument is a visual enhancement, not a replacement for conventional information.

### Requirements

- The next prayer must be immediately obvious.
- The prayer name and exact time must remain readable.
- Users must not need to understand a dial to find the schedule.
- Decorative markings must not resemble misleading data.
- The instrument must adapt to small screens.
- Animation must be subtle, efficient, and respectful of reduced-motion settings.

If the circular instrument does not improve a particular screen, do not force it into that screen.

---

## 7. Typography

Typography should balance editorial warmth with functional precision.

### Functional typography

Use a clean, highly readable sans-serif for:
- Navigation
- Labels
- Settings
- Dates
- Prayer schedules
- Buttons
- Notifications
- Supporting information

Suitable directions include humanist or contemporary sans-serif families.

### Editorial typography

A restrained serif may be used for:
- Prayer names
- Important moments
- Reflections
- Selected headings
- Editorial content

Do not use serif typography everywhere.

### Arabic typography

Arabic must be treated as a first-class part of the design.

- Use a legible Arabic typeface with appropriate shaping and diacritics.
- Pair Arabic and Latin typography intentionally.
- Check mixed-script alignment and baseline behavior.
- Avoid decorative calligraphy for functional labels.
- Ensure prayer names remain clear at small sizes.

### Numerals

Prayer times are primary information.

- Use tabular numerals where available.
- Keep time formatting consistent.
- Give the next prayer time a strong, calm hierarchy.
- Avoid oversized numerals that push essential content below the fold.

---

## 8. Iconography

Create or select a coherent icon family inspired by engraved, etched, or precision-drawn symbols.

Characteristics:
- Consistent stroke weight
- Carefully balanced negative space
- Slightly softened geometry
- Simple silhouettes
- Fine detail only where it survives small sizes

Potential motifs:
- Compass needle for Qibla
- Calibrated dial for time
- Architectural arch for mosque-related content
- Book form for Quran
- Fine bead motif for tasbih
- Paper-like grid for calendar

Avoid:
- Emoji as interface icons
- Unrelated icon styles mixed together
- Generic icon packs without visual adjustment
- Overly ornate Islamic patterns used as decoration

Islamic geometry and architectural references may appear as subtle structural motifs, but should not become wallpaper.

---

## 9. Surfaces, Depth, and Shadows

Depth should be believable and restrained.

### Surface hierarchy

1. **Canvas:** matte, flat, quiet
2. **Inset surface:** recessed control or instrument
3. **Raised surface:** selected interactive object
4. **Floating surface:** temporary overlay or popover
5. **Atmospheric layer:** image or light field behind content

### Shadow rules

- Use shadows to communicate elevation and contact.
- Prefer soft, short shadows over large floating shadows.
- Use edge highlights sparingly.
- Keep shadow direction consistent within a screen.
- Do not create a shadow around every container.
- Do not rely on shadows alone to communicate state.

### Texture rules

- Texture is optional and extremely subtle.
- Avoid noisy grain over text areas.
- Avoid fake leather, plastic, or heavy wood textures.
- Prefer material colour and lighting over bitmap texture.
- Maintain crisp rendering and performance.

---

## 10. Interaction and Motion

Interactions should feel like operating a well-made object.

### Interaction principles

- Direct and responsive
- Small, purposeful feedback
- No unnecessary flourish
- Clear pressed, selected, disabled, and loading states
- Comfortable touch targets
- Haptics only when meaningful and supported

### Motion language

Use:
- Short, smooth transitions
- Gentle movement of the dial indicator
- Subtle surface response on press
- Calm crossfades between atmospheric states
- Natural easing rather than spring-heavy motion

Avoid:
- Bouncy animations
- Excessive parallax
- Constantly moving backgrounds
- Decorative animations that delay access to information

Respect system reduced-motion preferences.

---

## 11. Layout and Composition

The interface should feel composed, not assembled from generic cards.

### Layout principles

- Use a clear visual focal point.
- Allow generous but purposeful negative space.
- Align content to a consistent grid.
- Keep prayer times easy to scan vertically.
- Avoid nesting cards inside cards.
- Avoid excessive borders and dividers.
- Use grouping, spacing, typography, and surface changes before adding containers.

### Home screen priority

The home screen should answer, in order:

1. What is the next prayer?
2. When is it?
3. How much time remains?
4. What are today's other prayer times?
5. Where am I, and what date is it?

Additional features should not compete with these answers.

---

## 12. Accessibility and Practicality

This is a prayer utility, not merely a visual experiment.

- Maintain accessible text contrast.
- Support dynamic text sizing where the platform allows.
- Use semantic labels for controls.
- Do not communicate prayer state by colour alone.
- Keep essential prayer times visible without requiring animation.
- Make the interface usable in bright outdoor conditions.
- Support screen readers and logical focus order.
- Respect platform conventions where they improve usability.
- Avoid low-contrast neumorphic controls.
- Keep important actions easy to reach.

The visual style must never make prayer information harder to access.

---

## 13. What to Avoid

Do not produce any of the following unless explicitly requested:

- A generic green-and-gold Islamic app
- A conventional dashboard made of many rounded cards
- A generic Material Design or default shadcn interface
- Full-screen gradients as the main identity
- Glassmorphism as the dominant treatment
- Excessive neumorphism
- Glowing crescents, stars, or prayer times
- Decorative Arabic calligraphy used as filler
- Repeating Islamic geometric patterns across every surface
- Fake 3D objects with exaggerated reflections
- Heavy textures behind text
- Large stock mosque photographs on every screen
- Overly ornamental clocks that obscure real information
- Unnecessary borders around every component
- A retro UI that looks like an old desktop operating system

The goal is not to make the app look old. It is to bring the **craft and material confidence** of early Apple design into a contemporary interface.

---

## 14. Implementation Guidance for AI Design and Coding Agents

When redesigning an existing application:

1. Inspect the current application structure, screens, routes, components, and design tokens before changing anything.
2. Identify the existing functionality and preserve it.
3. Apply this visual language consistently across the app.
4. Create reusable tokens and components for surfaces, typography, spacing, colour, elevation, and interaction states.
5. Prefer adapting existing components over creating duplicate implementations.
6. Keep business logic, data flow, API contracts, navigation, and state management unchanged unless explicitly instructed.
7. Do not remove features or simplify workflows to make the design easier.
8. Do not invent data or functionality.
9. Make responsive layouts appropriate to the existing platform.
10. Verify accessibility, contrast, loading states, empty states, error states, and long-content behavior.
11. Use real application content rather than placeholder marketing copy.
12. If a visual treatment conflicts with clarity or accessibility, clarity and accessibility win.

### Before implementing a screen

Briefly establish:
- The screen's primary user task
- Its information hierarchy
- The appropriate material and atmospheric treatment
- Which elements genuinely need depth
- Which elements should remain flat and functional

### Definition of done

A redesigned screen is successful when:
- It clearly belongs to The Quiet Instrument design language.
- It is visually distinctive without being ornamental.
- The primary task is immediately understandable.
- The interface feels tactile but remains clearly digital.
- Prayer information is readable at a glance.
- Existing functionality is preserved.
- It works in both light and dark environments.
- It feels crafted rather than generated from a template.

---

## 15. Short Prompt for AI Tools

Use this prompt alongside the full document when asking an AI agent to redesign or implement UI:

> Redesign this application using the visual design language defined in `DESIGN.md`, **The Quiet Instrument**.
>
> Create a calm, tactile, contemporary prayer-time experience inspired by early-2000s Apple industrial design, precision astronomical instruments, natural architectural materials, and the changing light of the prayer day.
>
> Use warm limestone and paper surfaces, charcoal and weathered-sage tones, restrained aged-brass accents, believable soft lighting, subtle recessed or raised controls, precise typography, and carefully calibrated details. Use atmospheric imagery sparingly and let the interface remain crisp, functional, and accessible.
>
> Do not create a generic Islamic app, a standard card dashboard, a retro desktop interface, or a screen full of neumorphism. Do not overuse gradients, glass effects, shadows, patterns, or decorative imagery.
>
> Treat prayer times and the next prayer as the primary information. The visual instrument must support the information, never obscure it.
>
> Study the existing code and preserve all current functionality, routes, data, state, and business logic. Make the redesign cohesive across the application, using reusable design tokens and components. Do not remove features or invent new behavior.
>
> The result should feel like a beautifully crafted physical instrument reimagined as a modern mobile app: warm, precise, quietly spiritual, and unmistakably intentional.
