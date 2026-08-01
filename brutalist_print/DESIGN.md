---
name: Brutalist Print
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#4c4546'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#af2800'
  on-secondary: '#ffffff'
  secondary-container: '#db3400'
  on-secondary-container: '#fffbff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1c1c'
  on-tertiary-container: '#838484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#ffdad2'
  secondary-fixed-dim: '#ffb4a2'
  on-secondary-fixed: '#3c0700'
  on-secondary-fixed-variant: '#891d00'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 80px
    fontWeight: '900'
    lineHeight: 72px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '800'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: '0'
  mono-label:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-data:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: '0'
spacing:
  unit: 4px
  gutter: 24px
  margin-page: 48px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-gap: 80px
---

## Brand & Style

This design system is an exercise in restraint and impact, drawing inspiration from high-end editorial design and the "brutalist-chic" aesthetic. The brand personality is authoritative, raw, and uncompromisingly modern. It rejects the softness of contemporary consumer tech in favor of structural integrity and clarity.

The interface prioritizes information density and typographic hierarchy, treating the screen as a physical canvas. By utilizing heavy strokes, stark contrasts, and absolute sharp edges, the UI evokes an emotional response of professional precision and creative edge, making it ideal for portfolio showcases, high-end agency tools, or technical dashboards that demand focus.

## Colors

The palette is anchored by a high-contrast triad. **Deep Black** (#000000) serves as the primary structural force, used for borders, heavy headings, and primary backgrounds in dark mode. **Stark White** (#FFFFFF) provides the negative space essential for legibility and the "print" feel. 

The signature accent is **Punchy Red** (#FF3E00), a high-vibrancy hue used sparingly to denote action, urgency, or current state. In this design system, color is never used for decoration; it is a functional tool to guide the eye amidst a monochrome environment. Grays are avoided to prevent visual muddiness, opting instead for pure black or pure white.

## Typography

Typography is the primary design element. **Inter** is utilized for its architectural stability; headlines must be set in Bold or Black weights with tight tracking to mimic heavy ink on paper. 

To provide a "technical/raw" counterpoint, **Space Grotesk** is used for all metadata, labels, and data visualizations. This juxtaposition between the massive, authoritative headlines and the precision of the monospaced glyphs reinforces the agency's "technical-chic" identity. All text should adhere to a strict baseline grid to maintain the editorial integrity of the layout.

## Layout & Spacing

This design system employs a **Fixed Grid** philosophy reminiscent of a broadsheet newspaper. A 12-column grid is the standard, with heavy 2px or 3px vertical "rules" (borders) used to separate columns in dense information environments.

Spacing is aggressive. Large "purposeful" white space (Section Gaps) separates major content blocks, while internal element spacing (Stacks) remains tight and disciplined. Margin and padding should always be multiples of the 4px base unit, ensuring that elements snap to the grid with mathematical precision. Layouts should feel "locked-in" and immovable.

## Elevation & Depth

Depth is conveyed through **Bold Borders** and layering rather than shadows. This system avoids ambient shadows entirely to maintain its flat, printed aesthetic.

- **Level 0 (Base):** The primary canvas (White or Black).
- **Level 1 (Surface):** Elements defined by a 2px solid border. 
- **Level 2 (Active/Hover):** Instead of rising with a shadow, elements shift position (e.g., 2px down and 2px right) or invert their color palette (Black becomes Red, White becomes Black).

Hierarchy is established through stroke weight and scale. A thicker border (e.g., 4px) denotes a more significant container than a standard 1px or 2px divider.

## Shapes

The geometry of this design system is strictly orthogonal. A **0px radius** is applied to every UI element, including buttons, input fields, cards, and tooltips. 

There are no exceptions for "pill" shapes or soft corners. This "Sharp" approach reinforces the brutalist aesthetic and ensures that every element feels like a structural component of the grid. Icons should follow this logic, utilizing sharp terminals and consistent stroke weights that match the system's typography.

## Components

### Buttons
Buttons are rectangular blocks with 2px solid borders. The **Primary Button** is solid Black with White text; on hover, it fills with the Accent Red. The **Secondary Button** is transparent with a Black border and text.

### Inputs
Input fields are defined by a bottom border only (2px weight) to maintain an airy, editorial feel. Labels use the `mono-label` style and sit directly above the input, left-aligned.

### Cards & Containers
Cards do not use shadows. They are defined by a 1px or 2px solid border. To distinguish "featured" content, use a solid Black header bar with White `mono-label` text inside the card.

### Lists & Data
Data tables and lists use 1px horizontal rules between items. Use `mono-data` for all numeric values. High-contrast "Status Chips" should be rectangular, using the Accent Red for active states and solid Black for neutral states.

### Navigation
The navigation should feel like a table of contents. Use heavy vertical borders to separate menu items and large, bold typography for the primary links. No icons should be used in primary navigation unless strictly necessary for utility.