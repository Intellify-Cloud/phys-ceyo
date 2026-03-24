# Design System Strategy: Clinical Sanctuary

## 1. Overview & Creative North Star

### Creative North Star: "The Restorative Flow"
This design system moves away from the sterile, rigid grids often found in healthcare. Instead, it embraces a "Clinical Sanctuary" aesthetic—where medical precision meets the calming organic movement of a botanical garden. The system is built on **intentional asymmetry** and **tonal depth**, using delicate floral line art to guide the user's eye across a tranquil, blue-washed digital landscape.

By prioritizing high-contrast editorial typography and overlapping surfaces, we break the "template" feel. The UI should feel like an open, airy clinic with soft light coming through frosted windows—professional, reliable, yet deeply human and restorative.

---

## 2. Colors

The palette is a sophisticated range of architectural whites and aquatic blues, designed to lower the user's heart rate while maintaining a high level of clinical professionalism.

### Surface Hierarchy & Nesting
We reject the flat, "card-on-gray" look. Instead, utilize the `surface-container` tiers to create a "physical" stack of elements:
* **Base:** Start with `surface` (`#f7f9fb`) for the majority of the page.
* **Sectioning:** Use `surface-container-low` (`#f2f4f6`) for secondary content areas.
* **Interactive Layers:** Use `surface-container-lowest` (`#ffffff`) for primary cards to make them "pop" through natural brightness rather than drop shadows.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to separate sections or elements. Boundary definition must be achieved through:
1. **Background Shifts:** Transitioning from `surface` to `surface-container`.
2. **Negative Space:** Using the **Spacing Scale** (specifically `12` or `16`) to create distinct zones of information.

### Signature Textures & Glassmorphism
To add "soul," incorporate subtle gradients and glass effects:
* **The Glass Rule:** For floating navigation or modal headers, use a semi-transparent `surface` color with a `backdrop-blur(12px)`. This allows the floral line-art elements to peek through, creating a sense of layered depth.
* **Signature Gradient:** For Hero backgrounds or primary CTAs, use a soft linear gradient from `primary` (`#006194`) to `primary-container` (`#007bb9`) to mimic the natural color shifts found in the inspiration image's petals.

---

## 3. Typography

The typography strategy pairs the authoritative weight of a serif with the modern clarity of a sans-serif, creating a "Scientific Editorial" look.

* **Display & Headlines (Noto Serif):** Used for large-scale emotional messaging. The serif's elegant curves mirror the floral swirls of the brand's visual language.
* *Usage:* `display-lg` for Hero statements; `headline-md` for section introductions.
* **Title & Body (Manrope):** A clean, high-legibility sans-serif used for instructional and clinical data.
* *Usage:* `title-md` for card headings; `body-lg` for patient instructions.
* **Labels (Manrope):** Small-scale metadata that maintains a professional, organized clinical feel.

---

## 4. Elevation & Depth

Hierarchy is achieved through **Tonal Layering** rather than traditional shadows.

* **The Layering Principle:** Depth is "lifted" by brightness. A `surface-container-lowest` (#ffffff) card sitting on a `surface-container-low` (#f2f4f6) background creates a soft, natural lift that feels like fine paper.
* **Ambient Shadows:** If a shadow is required (e.g., for a floating "Book Appointment" button), it must be an "Ambient Shadow": Blur: `32px`, Opacity: `6%`, using a tint of `on-surface` (`#191c1e`). Never use pure black shadows.
* **The "Ghost Border" Fallback:** If accessibility requires a container boundary, use the `outline-variant` (`#c1c6d7`) at **15% opacity**. High-contrast borders are forbidden.

---

## 5. Components

### Buttons
* **Primary:** Solid `primary` (`#006194`) background with `on-primary` text. Use `roundedness-full` (9999px) for a soft, pill-shaped aesthetic that feels inviting.
* **Secondary:** `surface-container-lowest` background with a "Ghost Border."
* **Tertiary:** Text-only in `primary`, using `title-sm` typography for a sophisticated link style.

### Input Fields
* **Container:** Use `surface-container-highest` (`#e0e3e5`) for the input well.
* **Focus State:** Shift the background to `surface-container-lowest` and apply a subtle `primary` glow (using a 2px outer glow at 20% opacity).
* **Error State:** Use `error` (`#ba1a1a`) for text labels and helper icons, but maintain the container's soft edges.

### Cards & Lists
* **Strict Rule:** No divider lines between list items. Use `spacing-4` (1.4rem) of vertical white space to separate entries.
* **Visual Interest:** Intersperse list items with delicate line-art florals (the "Floral Elegance") at 10% opacity behind the text to maintain the "Sanctuary" vibe.

### Signature Component: The "Path Progress"
A custom progress tracker for physiotherapy milestones. It uses an asymmetrical, organic "S-curve" path (matching the swirls in the inspiration image) instead of a straight linear bar, representing the patient's "Serene Path" to recovery.

---

## 6. Do's and Don'ts

### Do
* **Do** embrace white space. If a layout feels "busy," increase the spacing token by two levels.
* **Do** use the floral line-art as a functional element—let a floral swirl "point" toward a CTA or important piece of data.
* **Do** use asymmetrical layouts. Place a heading on the left and a supportive image/floral element slightly offset on the right.

### Don't
* **Don't** use 1px solid black or dark blue borders. This breaks the "Sanctuary" feel and makes the UI look like a legacy medical database.
* **Don't** use aggressive, sharp corners. Always use at least `roundedness-md` (0.75rem).
* **Don't** use stock photos of clinical settings that are too "yellow" or warm. Stick to high-key, blue-tinted, or bright-white imagery to match the palette.