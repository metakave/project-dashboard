# Design System Specification: The Executive Architect

This design system is a high-end, editorial approach to enterprise resource management. Moving away from the rigid, "boxed-in" feel of traditional ERPs, this system employs **Tonal Layering** and **Intentional Asymmetry** to create a workspace that feels like a premium digital concierge rather than a database.

---

## 1. Creative North Star: "The Digital Curator"
The objective is to transform complex project data into a curated editorial experience. We achieve this by prioritizing "Breathing Room" over "Information Density." 
- **The Philosophy:** Data is the content; the interface is the frame. 
- **Visual Signature:** High-contrast typography scales (Manrope for headlines) paired with soft, rounded geometries and a complete absence of harsh containment lines.

---

## 2. Color Strategy & The "No-Line" Rule

The palette is anchored in the authoritative depth of **Primary Purple (#714B67)** and the functional clarity of **Secondary Blue (#115CB9)**. 

### The "No-Line" Rule
**Explicit Instruction:** Junior designers are prohibited from using 1px solid borders to define sections. 
*   **Boundaries** must be created through background shifts (e.g., a `surface-container-low` card sitting on a `surface` background).
*   **Nesting:** Use the `surface-container` hierarchy (Lowest to Highest) to create physical depth. An inner module should be `surface-container-lowest` (pure white) to "pop" against a `surface-container-low` parent.

### Glass & Gradient Accents
To avoid a flat "template" look:
*   **Global Navigation:** Use a backdrop-blur (12px) on a semi-transparent `surface` color to allow project colors to bleed through.
*   **Signature CTAs:** Apply a linear gradient from `primary` (#57344f) to `primary_container` (#714B67) at a 135° angle to give buttons a tactile, "jewel-like" quality.

---

## 3. Typography: Editorial Hierarchy

We utilize a dual-typeface system to balance character with readability.

| Role | Token | Font Family | Size | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | Manrope | 3.5rem | High-level project KPIs |
| **Headline** | `headline-md` | Manrope | 1.75rem | Section headers / Dashboard titles |
| **Title** | `title-md` | Inter | 1.125rem | Card titles and modal headers |
| **Body** | `body-md` | Inter | 0.875rem | Primary data and descriptions |
| **Label** | `label-sm` | Inter | 0.6875rem | Status badges and micro-copy |

*   **Design Note:** Always pair a `headline-lg` with generous `spacing-8` (2rem) of bottom margin to establish clear visual anchors.

---

## 4. Elevation & Depth: The Layering Principle

Forget traditional drop shadows. We define hierarchy through light and material density.

*   **Tonal Stacking:** Place `surface_container_lowest` (#ffffff) cards on top of a `surface_background` (#f8f9fa). This creates a natural "lift" without visual clutter.
*   **Ambient Shadows:** For floating elements (Modals, Dropdowns), use a wide-dispersion shadow: `0 12px 32px -4px rgba(25, 28, 29, 0.06)`. The tint is derived from the `on_surface` color, not pure black.
*   **The "Ghost Border" Fallback:** If a divider is essential for accessibility, use `outline_variant` at 15% opacity. Never use a 100% opaque stroke.

---

## 5. Components & Primitive Styles

### Cards & Layout Containers
*   **Corner Radius:** Use `lg` (1rem) for main dashboard cards and `md` (0.75rem) for inner nested elements.
*   **Spacing:** Content within cards must use a minimum of `spacing-6` (1.5rem) padding to maintain the "Editorial" feel.
*   **No Dividers:** Separate list items with `spacing-2` of vertical white space and a subtle hover state change to `surface_container_high`.

### Status Badges (The Semantic Layer)
Badges should be pill-shaped (`rounded-full`) with a low-opacity background and high-contrast text.
*   **Success:** Background: `tertiary_fixed` (#d5eab4) | Text: `on_tertiary_fixed` (#112000)
*   **Warning:** Background: `error_container` (Tinted orange) | Text: `on_error_container`
*   **Info:** Background: `secondary_fixed` (#d7e2ff) | Text: `on_secondary_fixed` (#001a40)

### Buttons
*   **Primary:** `primary` background with `on_primary` text. Use `rounded-md` (0.75rem).
*   **Secondary:** `secondary_container` background. Provides a "Blue" alternative for secondary actions without the weight of the purple.
*   **Glass Variant:** For "Cancel" or "Ghost" actions, use a transparent background with an `outline_variant` "Ghost Border" at 20% opacity.

### Progress Bars
*   **Track:** `surface_variant` (#e1e3e4).
*   **Indicator:** A gradient transition from `secondary` (#115cb9) to `secondary_container` (#659dfe) to indicate fluid movement.
*   **Height:** Keep slim (8px / `spacing-2`) for a sophisticated look.

---

## 6. Do's and Don'ts

### Do
*   **DO** use whitespace as a functional tool. If a dashboard feels crowded, increase the `spacing` scale rather than adding lines.
*   **DO** use `Manrope` for any numeric data over 24pt to leverage its modern, geometric tabular figures.
*   **DO** layer `surface-container-lowest` on top of `surface-container-low` to signify "active" or "focused" states.

### Don't
*   **DON'T** use pure black (#000000) for text. Use `on_surface` (#191c1d) to maintain the soft, premium aesthetic.
*   **DON'T** use "Standard Blue" for links. Use the `secondary` (#115cb9) token.
*   **DON'T** use sharp corners. Every interactive element must have at least a `sm` (0.25rem) radius to stay consistent with the "Soft Minimalism" theme.