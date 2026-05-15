---
name: Luxury Beauty & Spa
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1b1b1b'
  on-surface-variant: '#434843'
  inverse-surface: '#303030'
  inverse-on-surface: '#f1f1f1'
  outline: '#737973'
  outline-variant: '#c3c8c1'
  surface-tint: '#4d6453'
  primary: '#061b0e'
  on-primary: '#ffffff'
  primary-container: '#1b3022'
  on-primary-container: '#819986'
  inverse-primary: '#b4cdb8'
  secondary: '#605e56'
  on-secondary: '#ffffff'
  secondary-container: '#e3dfd5'
  on-secondary-container: '#64635a'
  tertiary: '#735c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cba72f'
  on-tertiary-container: '#4e3d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d0e9d4'
  primary-fixed-dim: '#b4cdb8'
  on-primary-fixed: '#0b2013'
  on-primary-fixed-variant: '#364c3c'
  secondary-fixed: '#e6e2d8'
  secondary-fixed-dim: '#cac6bc'
  on-secondary-fixed: '#1c1c15'
  on-secondary-fixed-variant: '#48473f'
  tertiary-fixed: '#ffe088'
  tertiary-fixed-dim: '#e9c349'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#574500'
  background: '#f9f9f9'
  on-background: '#1b1b1b'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '400'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '300'
    lineHeight: 28px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style

This design system is built on the pillars of "Quiet Luxury" and "Restorative Elegance." It avoids the cluttered, neon-lit tropes of standard salons in favor of a high-fashion, editorial aesthetic. The visual language is centered on spaciousness, allowing the product and service imagery to breathe.

The target audience is the discerning, high-net-worth individual who seeks an exclusive sanctuary. The design style is a blend of **Minimalism** and **Editorial High-Fashion**, utilizing expansive whitespace, thin-stroke iconography, and a sophisticated color relationship between deep organic tones and metallic accents. Every interaction should feel intentional, calm, and frictionless.

## Colors

The palette is anchored by a **Deep Forest Green** (#1B3022), which provides a sense of grounding and botanical luxury. This is contrasted by **Soft Champagne** (#F7F3E8), used for large surface areas to create a warm, inviting atmosphere that feels more premium than sterile white.

**Muted Gold** (#D4AF37) is reserved for subtle accents, interactive states, and refined borders, acting as a signature of exclusivity. **Pure Black** (#000000) is used sparingly for high-contrast typography to ensure legibility and a modern edge. The overall color ratio should favor the Champagne and White to maintain an airy, spacious feel.

## Typography

The typography strategy employs a "High-Low" contrast model. **Playfair Display** provides a graceful, high-contrast serif presence for headlines, evoking the sophistication of luxury skincare packaging. It is set with slightly tighter letter-spacing in display sizes to maintain a curated, editorial look.

**Manrope** serves as the functional counterpart. Its clean, geometric, yet airy structure ensures that body text feels modern and readable. For labels and navigation, Manrope is used in uppercase with generous letter-spacing to reinforce the feeling of an exclusive boutique. Line heights are intentionally tall to prevent the UI from feeling cramped.

## Layout & Spacing

This design system utilizes a **Fixed Grid** approach for desktop environments to maintain a controlled, gallery-like presentation. A 12-column grid is used with wide 64px outer margins to create a "contained" luxury feel.

Spacing is aggressive; "section-gap" tokens are used to force distance between different service offerings, ensuring the user never feels overwhelmed. Elements are often center-aligned or use asymmetrical offsets to mimic high-end fashion magazine layouts. On mobile, the grid collapses to 4 columns, but maintains a minimum of 20px margin to preserve the airy aesthetic.

## Elevation & Depth

Depth is communicated through **Low-Contrast Outlines** and **Ambient Shadows** rather than heavy skeuomorphism. 

1.  **Tonal Layering:** The primary method of separation is placing Deep Forest Green or Champagne surfaces on top of White backgrounds.
2.  **Soft Shadows:** When elevation is required (e.g., for booking modals or floating navigation), use a highly diffused shadow with a hint of the Forest Green hue in the umbra (e.g., `rgba(27, 48, 34, 0.05)`).
3.  **Borders:** Use 1px "Ghost Borders" in Muted Gold or very light gray to define sections without breaking the visual flow. These borders should feel like fine jewelry—delicate and precise.

## Shapes

The shape language is **Soft (0.25rem)**. While sharp corners can feel too aggressive and high-radius "pill" shapes can feel too casual or tech-focused, the 4px (Soft) radius provides a subtle hint of approachability and organic softness.

Interactive elements like "Book Now" buttons may occasionally use a **Pill-shape** to stand out as a primary call-to-action, but standard cards, input fields, and image containers must adhere to the soft 4px corner radius to maintain the architectural integrity of the design.

## Components

### Buttons
*   **Primary:** Deep Forest Green background with White text. No border, soft radius. 
*   **Secondary:** Ghost style with a 1px Muted Gold border and Gold text.
*   **Text Link:** All-caps Manrope with a 1px underline that animates from the center.

### Input Fields
*   Minimalist design: Only a bottom border in Muted Gold when focused.
*   Placeholder text is set in Manrope 300 (light weight) to feel delicate.

### Cards
*   Cards for services should have no visible background or border by default. Instead, use high-quality photography as the primary driver, with text centered underneath in Playfair Display.
*   Hover states should introduce a very subtle Champagne-tinted background fill.

### Navigation
*   A "Sticky" header with a frosted glass effect (backdrop-blur) using the White background at 90% opacity. 
*   Navigation links should be spaced widely, using the `label-md` typographic style.

### Date Pickers & Modals
*   Booking components should use the Champagne color (#F7F3E8) for the container to distinguish the "transactional" area from the "inspirational" content of the main site.