# Design System Strategy: The Dynamic Gradient

## 1. Overview & Creative North Star

This design system is anchored by the **"The Transformational Axis"**—a creative North Star that views enterprise software not as a static tool, but as a living catalyst for change. Inspired by the Metamorphosis brand, the system prioritizes movement, energy, and professional momentum.

To move beyond the "template" look, this system rejects rigid, boxed-in grids in favor of **Organic Layering**. We utilize high-contrast typography and intentional asymmetry—such as overlapping cards and content bleeding off the edge of containers—to mimic the fluid, overlapping shapes found in the brand’s logo. The goal is a premium, editorial feel where the UI breathes and evolves as the user interacts.



---



## 2. Colors

Our palette is a sophisticated interplay between high-energy warmth and stabilizing charcoals.



* **Primary High-Energy (#a14100 / #f1732d):** Used for critical conversion points and transformational signals.

* **Secondary Ochre (#845323 / #fdbc83):** Provides a professional, sunset-toned anchor to the vibrant primaries.

* **Slate Neutrals (#111d23 / #506169):** Deep, authoritative grays that ground the experience and provide a premium "business" canvas.



### The "No-Line" Rule

**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. Traditional lines create visual noise and feel "out-of-the-box." Boundaries must be defined solely through:

1. **Background Shifts:** e.g., A `surface-container-low` component sitting on a `surface` background.

2. **Tonal Transitions:** Using the hierarchy of neutral tokens to suggest edges.



### Surface Hierarchy & Nesting

Treat the UI as a physical stack of premium materials. Use `surface-container` tiers (Lowest to Highest) to create depth. An inner container should always sit one tier "higher" or "lower" than its parent to define its importance, effectively creating "invisible" boundaries.



### The "Glass & Gradient" Rule

To capture the "metamorphosis" effect, use **Glassmorphism** for floating overlays (modals, tooltips, and navigation). Apply semi-transparent surface colors with a `20px` to `40px` backdrop blur.

* **Signature Textures:** Main CTAs should utilize a subtle linear gradient from `primary` to `primary_container` (135° angle) to add soul and dimension.



---



## 3. Typography

We use **Manrope** as our typographic backbone—a font that balances geometric precision with humanistic warmth.



* **Display Scale:** Large, bold, and authoritative. Use `display-lg` (3.5rem) with tighter letter spacing (-0.02em) for hero headlines to convey power.

* **Headline & Title:** These levels act as the "navigational beacons." Use `headline-lg` (2rem) for section headers to establish a clear hierarchy.

* **Body & Labels:** `body-lg` (1rem) is the workhorse. We prioritize legibility with generous line-heights (1.6) to ensure the enterprise data doesn't feel cramped.



The contrast between massive `display` sizes and refined `label-sm` metadata creates an editorial "magazine" aesthetic that feels high-end and bespoke.



---



## 4. Elevation & Depth

Depth in this system is achieved through **Tonal Layering** rather than structural shadows.



* **The Layering Principle:** Stacking surfaces is the primary method of elevation. Place a `surface-container-lowest` card on a `surface-container-low` section to create a soft, natural lift.

* **Ambient Shadows:** If a floating effect is required (e.g., a primary action button), use an extra-diffused shadow: `box-shadow: 0 10px 30px rgba(17, 29, 35, 0.06)`. The shadow must be a tinted version of `on-surface` to mimic natural light.

* **The Ghost Border:** If a boundary is strictly required for accessibility, use the `outline-variant` token at **15% opacity**. Never use 100% opaque, high-contrast borders.



---



## 5. Components



### Buttons

* **Primary:** Gradient fill (`primary` to `primary_container`), `xl` (1.5rem) roundedness, bold `label-md` text.

* **Secondary:** `surface-container-highest` background with `on-surface` text. No border.

* **Tertiary:** Ghost style with `primary` text. Interaction is signaled via a subtle background tint on hover.



### Input Fields

* **Style:** `surface-container-low` backgrounds. No bottom border.

* **States:** On focus, the background shifts to `surface-container-highest` with a 2px `primary` "glow" (ambient shadow), not a solid border.



### Cards & Lists

* **Forbid Dividers:** Do not use line-rules between list items. Use vertical white space (Spacing `6` or `8`) or alternating background tints.

* **Asymmetric Cards:** For premium content, use the `xl` roundedness scale on only three corners, leaving one corner square to mimic the "dynamic" nature of the brand logo.



### Glass Modals

* **Execution:** Background: `surface` at 80% opacity; Backdrop-filter: `blur(12px)`. This keeps the user tethered to the underlying "transformation" of the data.



---



## 6. Do's and Don'ts



### Do

* **Do** use the Spacing Scale (especially `16` and `20`) to create aggressive white space that feels expensive.

* **Do** overlap elements (e.g., an image popping out of a container) to suggest the "Metamorphosis" theme.

* **Do** use `primary_fixed_dim` for subtle accent backgrounds in data-heavy dashboards.



### Don't

* **Don't** use 1px solid borders to separate content.

* **Don't** use pure black (#000000) for shadows; always use a tinted charcoal.

* **Don't** use standard "system" roundedness. Stick strictly to the defined scale, prioritizing `lg` and `xl` for a friendlier, modern enterprise feel.

* **Don't** cram content. If a section feels full, increase the spacing token by two steps.