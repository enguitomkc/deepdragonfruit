# Design System Specification: The Tactile Harvest

## 1. Overview & Creative North Star
**Creative North Star: The Digital Greenhouse**
This design system rejects the sterile, "dashboard-in-a-box" aesthetic common in AgTech. Instead, it embraces an editorial philosophy we call "Organic Modernism." The goal is to create a digital environment that feels as intentional and life-giving as a well-tended field. 

We break the rigid grid through **intentional asymmetry** and **overlapping layers**. Elements should feel like they are "growing" onto the screen rather than being locked into static boxes. By utilizing high-contrast typography scales and deep tonal depth, we provide an interface that is authoritative for AI-driven insights yet warm and accessible for daily field use.

---

## 2. Colors & Surface Philosophy
The palette is a sophisticated interplay between the vibrant vitality of the dragon fruit and the grounded stability of the earth.

### Core Palette
- **Primary (The Pulse):** `#7b003a` (Deep Dragon Fruit). Use this for high-intent actions and brand moments.
- **Secondary (The Growth):** `#3b6934` (Lush Leaf). Use this for positive status updates, growth metrics, and environmental data.
- **Neutral (The Canvas):** `#f9faf4` (Off-white). A warm, high-contrast base that reduces eye strain in outdoor lighting.

### The "No-Line" Rule
To maintain a premium, editorial feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined through background color shifts.
- To separate a header from a body, transition from `surface` to `surface_container_low`.
- To highlight a card, place a `surface_container_highest` element on a `surface` background.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers.
- **Base Layer:** `surface` (`#f9faf4`).
- **Mid-Ground:** `surface_container` or `surface_container_low`.
- **Focus Layer:** `surface_container_highest` or `surface_container_lowest` (for high-contrast cards).

### The Glass & Gradient Rule
For floating action buttons or high-level status overlays, utilize **Glassmorphism**. Use `surface_bright` at 80% opacity with a 16px backdrop blur. For primary CTAs, apply a subtle linear gradient from `primary` (`#7b003a`) to `primary_container` (`#9e1b51`) at a 135-degree angle to add "soul" and dimension.

---

## 3. Typography
The typography system uses a pairing of **Manrope** for authoritative headlines and **Lexend** for hyper-legible utility.

- **Display & Headlines (Manrope):** These are your "Editorial Voice." Use `display-lg` (3.5rem) for hero stats and `headline-md` (1.75rem) for section starts. The geometric nature of Manrope suggests AI precision.
- **Titles & Body (Lexend):** Lexend was specifically designed to reduce cognitive noise. Use `title-lg` (1.375rem) for card headers and `body-lg` (1rem) for all instructional text. 
- **The "High-Contrast" Mandate:** Never use a font size smaller than `body-sm` (0.75rem). For farmers in high-glare environments, prioritize `body-lg` for all critical data points.

---

## 4. Elevation & Depth
In this design system, depth is a product of light and layering, not artificial outlines.

- **The Layering Principle:** Achieve "lift" by stacking tiers. Place a `surface_container_lowest` card on a `surface_container_low` section to create a soft, natural separation.
- **Ambient Shadows:** When an element must float (e.g., a critical alert), use an extra-diffused shadow.
    - **Shadow Color:** `on_surface` at 6% opacity.
    - **Blur:** 24px - 40px.
    - **Spread:** -4px.
- **The "Ghost Border" Fallback:** If a layout requires a boundary for accessibility, use the "Ghost Border": `outline_variant` (`#debfc5`) at 20% opacity. This provides a hint of structure without breaking the organic flow.

---

## 5. Components

### Buttons (The Interaction Points)
- **Primary:** Gradient fill (`primary` to `primary_container`), `on_primary` text. Min height: 64px (Spacing 12+).
- **Secondary:** `secondary_container` fill with `on_secondary_container` text.
- **Shape:** Use `md` (0.75rem / 12px) rounded corners to balance professional and approachable.

### The "Data Leaf" (Custom Card)
Instead of standard cards, use "Data Leaves." These are containers using `surface_container_high` with a `lg` (1rem) corner radius. 
- **Rule:** Forbid the use of divider lines within cards. Use vertical white space (Spacing 4 or 6) to group information.

### Input Fields
- **Surface:** `surface_container_highest`.
- **Active State:** A 2px bottom-only stroke using `surface_tint`.
- **Touch Target:** Ensure the container is a minimum of 56px in height for ease of use with gloves or in-field conditions.

### Navigation (The Floating Bar)
The bottom navigation should not be pinned to the bottom of the screen. Instead, use a "Floating Dock" style:
- **Background:** `surface_container_lowest` at 90% opacity with backdrop blur.
- **Margin:** 1.4rem (Spacing 4) from the bottom and sides.
- **Corner Radius:** `full`.

---

## 6. Do's and Don'ts

### Do:
- **Use Intentional Asymmetry:** Align a headline to the left and a supporting stat to the right-center to create visual interest.
- **Prioritize Touch:** Every interactive element must respect a 48x48dp minimum area, though 64dp is preferred for this system.
- **Embrace White Space:** Use the Spacing Scale generously (e.g., Spacing 8 or 10 between major sections) to convey a sense of calm and clarity.

### Don't:
- **Don't use pure black:** Use `on_surface` (`#1a1c19`) for text to maintain a softer, more organic contrast.
- **Don't use sharp corners:** Avoid `none` or `sm` rounding. Everything in the greenhouse is organic; edges should be soft (`md` to `xl`).
- **Don't use standard dividers:** If you feel the need for a line, try using a 20px gap of `surface_dim` instead. Lines fragment the user's focus; tonal shifts guide it.