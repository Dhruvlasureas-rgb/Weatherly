---
name: Atmospheric Clarity
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#464555'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#3130c0'
  on-tertiary: '#ffffff'
  tertiary-container: '#4b4dd8'
  on-tertiary-container: '#d9d8ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#07006c'
  on-tertiary-fixed-variant: '#2f2ebe'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-temp:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1440px
  gutter: 1.5rem
  margin-desktop: 2.5rem
  margin-mobile: 1rem
  stack-sm: 0.5rem
  stack-md: 1rem
  stack-lg: 2rem
---

## Brand & Style
The design system is centered on the concept of "Atmospheric Clarity." It targets professionals and enthusiasts who require precise meteorological data presented through a lens of calm, high-end utility. 

The aesthetic leverages **Modern Minimalism** with a **Tactile Airy** twist. It avoids the clutter typical of data-heavy dashboards by utilizing generous whitespace, soft indigo tones, and a "sky-like" layering system. The emotional response should be one of reliability and tranquility, ensuring that even severe weather data is processed through a clear, non-alarmist interface.

## Colors
The palette is derived from the transitions of the sky. The primary Indigo (`#4F46E5`) provides a professional "ink" for deep accents and primary actions, while the Secondary Blue (`#3B82F6`) represents the clarity of a clear day, used for interactive elements and data visualizations.

- **Surface Levels:** Use `#FFFFFF` for primary cards and `#F8FAFC` for the global background to create subtle contrast.
- **Data Visualization:** Use a range of blue tints for safe conditions, transitioning to warmer ambers or reds only for critical alerts.
- **Text:** Primary text should use a deep Slate (`#1E293B`) to maintain high legibility without the harshness of pure black.

## Typography
The design system utilizes **Inter** exclusively to lean into its systematic, utilitarian nature. 

- **Hierarchy:** Use the `display-temp` style for primary temperature readings.
- **Labels:** Use `label-caps` for secondary metadata like "WIND SPEED" or "HUMIDITY" to create a clear structural distinction from data values.
- **Legibility:** Maintain a minimum body size of 16px to ensure accessibility during outdoor use or on mobile devices.

## Layout & Spacing
This design system employs a **Fluid Grid** with fixed maximum constraints. 

- **Desktop:** A 12-column grid with 24px gutters. Dashboard modules should typically span 3, 4, or 6 columns.
- **Tablet:** 8-column grid with 20px gutters.
- **Mobile:** 4-column grid with 16px gutters. Modules stack vertically.
- **Rhythm:** Use a strict 8px base unit. Component internal padding should default to 24px (`stack-lg`) to maintain the "airy" brand promise.

## Elevation & Depth
Depth is conveyed through **Tonal Layers** and **Ambient Shadows**. 

- **Base Layer:** The background is the lowest level (`#F8FAFC`).
- **Card Layer:** Interactive or data-containing cards are raised using a soft, highly diffused shadow: `0px 4px 20px rgba(0, 0, 0, 0.03)`.
- **Active State:** Elements being hovered or interacted with increase their shadow spread to `0px 10px 30px rgba(79, 70, 229, 0.08)` to introduce a subtle indigo glow, suggesting light passing through a cloud.
- **Borders:** Use a 1px solid border in `#E2E8F0` on all cards to maintain definition in high-glare environments.

## Shapes
The shape language is friendly yet structured. 

- **Cards & Modules:** Use the `rounded-lg` (16px) setting to echo the softness of weather icons and clouds.
- **Buttons & Inputs:** Use the standard `rounded` (8px) for a more precise, "tool-like" feel.
- **Search Bars:** Use `rounded-xl` (24px) or full pill-shape to distinguish global navigation from data modules.

## Components
- **Buttons:** Primary buttons use the indigo fill with white text. Secondary buttons use a light indigo tint (`#EEF2FF`) with indigo text. Use 16px horizontal and 12px vertical padding.
- **Cards:** The core container of the system. Must include a 1px border and the "Ambient Shadow" defined in Elevation. 
- **Chips:** Used for "Chance of Rain" or "Alert Level." These should have a subtle background tint corresponding to the severity and use the `label-caps` typography.
- **Input Fields:** Search inputs should feature a leading "Location" icon. Backgrounds should be white with a focus state that adds a 2px indigo ring.
- **Weather Icons:** Should be custom-drawn with consistent stroke weights (2px) and rounded caps, using a mix of the primary and secondary blues to create depth.
- **Progress Bars:** Used for UV Index or Humidity scales. Use a rounded track with a gradient fill from Secondary Blue to Primary Indigo.