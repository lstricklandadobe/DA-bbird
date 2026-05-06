# Astellas Homepage Style Fixes Plan

## Overview

Multiple styling issues need to be addressed across the Astellas homepage migrated content. This plan covers CSS-only fixes for block styles and one HTML content fix (duplicate "View all" link).

## Current State Analysis

Based on the user's screenshots and feedback, the following issues exist on the rendered page at `http://localhost:3000/content/en`:

---

## Checklist

### 1. Hero Section Fixes
- [ ] **1.1** Change hero text color from white to gray (`--color-text-gray`) — the hero currently has white text but the screenshot shows dark/gray text on a light background (the poster image is light on the left side)
- [ ] **1.2** Position text content to the left half of the hero, with the image/video filling the right side (split layout, not full-bleed overlay)
- [ ] **1.3** Ensure buttons remain left-aligned, inline, with proper primary (filled crimson) and secondary (outline crimson) styles
- [ ] **1.4** Files to edit: `blocks/hero-corporate/hero-corporate.css`

### 2. Financial Results Section Fixes
- [ ] **2.1** Add crimson red background to the financial results section container (via section styles in `styles/styles.css` or teaser-announcement section wrapper)
- [ ] **2.2** Style the "Learn more" CTA as a tertiary link — gray text with a crimson circle arrow icon (not a standard button)
- [ ] **2.3** The card overlay should have white background with rounded corners, positioned right
- [ ] **2.4** Image should have rounded corners
- [ ] **2.5** Files to edit: `blocks/teaser-announcement/teaser-announcement.css`, `styles/styles.css`

### 3. Our Stories / Cards Section Fixes
- [ ] **3.1** Cards should have white background with rounded corners and gray box-shadow
- [ ] **3.2** "Read article" CTAs: position bottom-left, gray text with a crimson arrow icon (tertiary link style, not button)
- [ ] **3.3** Category tags ("Culture", "Innovation", "Patient Focus"): styled as inline pills with rounded gray backgrounds
- [ ] **3.4** Remove duplicate "View all" link from the HTML content (`content/en.plain.html` and `content/en/index.plain.html`)
- [ ] **3.5** Style remaining "View all" as a crimson background button with white text, centered at the bottom of the cards section
- [ ] **3.6** Files to edit: `blocks/cards-stories/cards-stories.css`, content HTML files

### 4. Careers Section Cleanup
- [ ] **4.1** Match the screenshot layout: image on the left (with rounded corners), white card overlay on the right with heading, description, and "Join us" tertiary CTA
- [ ] **4.2** "Join us" CTA should match tertiary style — gray text with crimson circle arrow icon
- [ ] **4.3** Section should have a light/neutral background
- [ ] **4.4** Files to edit: `blocks/teaser-banner/teaser-banner.css`

### 5. Global Tertiary CTA Pattern
- [ ] **5.1** Define a shared tertiary link style in `styles/styles.css` for the "Learn more", "Read article", "About Astellas", "Join us" etc. CTAs — text in gray/dark color, followed by a crimson circle with white arrow
- [ ] **5.2** This pattern repeats across Financial Results, Cards, About, Medicines, R&D, and Careers sections

### 6. Verification
- [ ] **6.1** Preview all sections at localhost:3000 after changes
- [ ] **6.2** Compare hero layout against original (text left, image right, gray text)
- [ ] **6.3** Compare Financial Results section (crimson bg, white card, rounded image)
- [ ] **6.4** Compare Cards section (shadows, tag pills, tertiary CTAs, centered "View all" button)
- [ ] **6.5** Compare Careers section (image left, card right, clean tertiary CTA)

---

## Files to Modify

| File | Changes |
|------|---------|
| `blocks/hero-corporate/hero-corporate.css` | Split layout (text left, image right), gray text color |
| `blocks/teaser-announcement/teaser-announcement.css` | Crimson section background, white card overlay, rounded image, tertiary CTA |
| `blocks/cards-stories/cards-stories.css` | Card shadows/rounded corners, tag pills, tertiary CTA positioning, "View all" button |
| `blocks/teaser-banner/teaser-banner.css` | Image left with rounded corners, white card right, tertiary CTA |
| `styles/styles.css` | Global tertiary CTA pattern, section background for financial results |
| `content/en.plain.html` | Remove duplicate "View all" link |
| `content/en/index.plain.html` | Remove duplicate "View all" link (copy) |

---

## Implementation Notes

- All changes are CSS-only except the duplicate "View all" link removal (HTML edit)
- The tertiary CTA pattern (text + crimson circle arrow) should be defined once in `styles.css` and inherited by all blocks
- No re-import is needed — these are styling and minor content fixes
- The crimson circle arrow could be implemented with a CSS `::after` pseudo-element on the link

---

*This plan requires Execute mode to implement. Switch to Execute mode to proceed.*
