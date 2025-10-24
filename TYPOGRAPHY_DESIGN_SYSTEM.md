# Typography Design System - AUTHORITATIVE REFERENCE

## ⚠️ THIS IS THE AUTHORITATIVE TYPOGRAPHY STANDARD

**Effective Date:** October 24, 2025  
**Status:** MANDATORY - Supersedes all other typography guidance

This document defines the ONLY approved typography system for the Sapientury website. Any deviations from this system must be explicitly approved.

---

## Font Family

### Single Font Standard: Poppins

**MANDATORY RULE:**
- ✅ **ALWAYS** use Poppins for ALL text
- ❌ **NEVER** use Salesforce Sans, Inter, or any other font family
- ❌ **NEVER** mix font families within the website

**Implementation:**
```tsx
// ✅ CORRECT - Using Poppins (default)
<p className="text-base">Body text</p>

// ❌ WRONG - Using custom fonts
<p className="font-sans">...</p>  // Only if sans is not Poppins
<p style={{fontFamily: 'Inter'}}>...</p>
```

---

## Font Sizes - EXACTLY 5 SIZES ONLY

### The 5 Approved Font Sizes

| Size Class | Pixels | Line Height | Use Case | Examples |
|------------|--------|-------------|----------|----------|
| `text-sm` | 14px | 1.5 | Labels, captions, badges, metadata | Badge text, form labels, timestamps, card metadata |
| `text-base` | 16px | 1.5 | Body text, paragraphs, descriptions | All paragraph text, descriptions, list items, navigation links |
| `text-lg` | 20px | 1.5 | Subheadings, card titles, section subtitles | Card titles, feature headings, timeline items, tab labels |
| `text-2xl` | 32px | 1.25 | Section headings, page titles | Section headers, page titles, major headings |
| `text-4xl` | 48px | 1.25 | Hero headlines ONLY | Hero section main headline, landing page primary message |

### FORBIDDEN Font Sizes

❌ **NEVER USE THESE:**
- `text-xs` (12px)
- `text-xl` (24px)
- `text-3xl` (40px)
- `text-5xl`, `text-6xl`, `text-7xl`, `text-8xl`, `text-9xl`
- Custom font sizes with arbitrary values: `text-[18px]`, `text-[2rem]`

### Responsive Typography

**MANDATORY PATTERN:**
Use responsive classes sparingly and only when absolutely necessary:

```tsx
// ✅ CORRECT - Responsive hero headline
<h1 className="text-2xl md:text-4xl">Hero Headline</h1>

// ✅ CORRECT - Standard section heading (no responsive needed)
<h2 className="text-2xl">Section Title</h2>

// ❌ WRONG - Too many breakpoints
<h1 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl">...</h1>

// ❌ WRONG - Using forbidden size
<h2 className="text-3xl">...</h2>
```

**Approved Responsive Patterns:**
1. Hero headlines: `text-2xl md:text-4xl`
2. Stats/numbers: `text-2xl md:text-2xl` (stay consistent)
3. Body text: `text-base` (never responsive)
4. Labels: `text-sm` (never responsive)

---

## Font Weights - EXACTLY 3 WEIGHTS ONLY

### The 3 Approved Font Weights

| Weight Class | Value | Use Case | Examples |
|--------------|-------|----------|----------|
| `font-normal` | 400 | Body text, paragraphs, descriptions | All paragraph content, list items, general text |
| `font-semibold` | 600 | Emphasis, card titles, labels | Card titles, feature names, emphasized text |
| `font-bold` | 700 | Headings, CTAs, important text | All headings (h1-h4), button text, navigation links |

### FORBIDDEN Font Weights

❌ **NEVER USE THESE:**
- `font-thin` (100)
- `font-extralight` (200)
- `font-light` (300)
- `font-medium` (500)
- `font-extrabold` (800)
- `font-black` (900)

---

## Typography Hierarchy

### Standard Component Typography

#### Hero Section
```tsx
<h1 className="text-2xl md:text-4xl font-bold">Hero Headline</h1>
<p className="text-base font-normal">Hero description</p>
```

#### Section Headers
```tsx
<h2 className="text-2xl font-bold">Section Title</h2>
<p className="text-base font-normal">Section subtitle</p>
```

#### Cards
```tsx
<h3 className="text-lg font-semibold">Card Title</h3>
<p className="text-base font-normal">Card description</p>
<span className="text-sm font-normal">Card metadata</span>
```

#### Stats/Metrics
```tsx
<div className="text-2xl font-bold">10,000+</div>
<div className="text-sm font-normal">Label</div>
```

#### Buttons
```tsx
<button className="text-base font-bold">Button Text</button>
```

#### Navigation
```tsx
<a className="text-base font-bold">Nav Link</a>
```

#### Footer
```tsx
<p className="text-sm font-normal">Footer text</p>
```

---

## Text Overflow Prevention

### MANDATORY Rules

**1. All Card Containers:**
```tsx
<div className="overflow-hidden rounded-xl p-6">
  {/* Card content */}
</div>
```

**2. Long Text Content:**
```tsx
// Single line truncation
<p className="text-base truncate">Long text that might overflow...</p>

// Multi-line clamping (2 lines)
<p className="text-base line-clamp-2">Long paragraph text...</p>

// Multi-line clamping (3 lines)
<p className="text-base line-clamp-3">Even longer paragraph text...</p>
```

**3. Paragraph Containers:**
```tsx
<div className="max-w-prose">
  <p className="text-base">Paragraph text that should wrap naturally...</p>
</div>
```

**4. Flex/Grid Items:**
```tsx
<div className="flex gap-4">
  <div className="flex-1 min-w-0">
    <p className="text-base truncate">Text that respects container</p>
  </div>
</div>
```

### Overflow Prevention Utilities

| Utility | Use Case |
|---------|----------|
| `overflow-hidden` | Container that should clip content |
| `truncate` | Single line text with ellipsis |
| `line-clamp-2` | 2 lines of text with ellipsis |
| `line-clamp-3` | 3 lines of text with ellipsis |
| `max-w-prose` | Readable line length (65ch) |
| `min-w-0` | Flex/grid items that need to shrink |
| `break-words` | Allow word breaking for long URLs |

---

## Implementation Checklist

### For Every Component:

- [ ] Uses ONLY Poppins font (no font-family overrides)
- [ ] Uses ONLY the 5 approved font sizes
- [ ] Uses ONLY the 3 approved font weights
- [ ] Has overflow protection on containers
- [ ] Has appropriate truncation on long text
- [ ] Maintains consistent visual hierarchy
- [ ] No text bleeds outside containers
- [ ] Responsive typography follows approved patterns

### For Every Pull Request:

- [ ] Verify no forbidden font sizes (`text-xs`, `text-xl`, `text-3xl`, etc.)
- [ ] Verify no forbidden font weights (`font-medium`, `font-extrabold`, etc.)
- [ ] Verify no custom font families
- [ ] Test at mobile (320px), tablet (768px), desktop (1440px)
- [ ] Verify no text overflow at any breakpoint

---

## Examples of Common Violations

### ❌ WRONG Examples

```tsx
// Using forbidden font sizes
<h1 className="text-5xl">Too large</h1>
<p className="text-xs">Too small</p>
<h2 className="text-3xl">Not in approved list</h2>

// Using forbidden font weights
<p className="font-medium">Should be semibold or normal</p>
<h3 className="font-extrabold">Should be bold</h3>

// Missing overflow protection
<div className="rounded-xl p-6">
  <p>Long text without truncation or line-clamp...</p>
</div>

// Too many responsive breakpoints
<h1 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">...</h1>

// Custom font family
<p className="font-sans">Should default to Poppins</p>
<p style={{fontFamily: 'Arial'}}>Never do this</p>
```

### ✅ CORRECT Examples

```tsx
// Hero section
<h1 className="text-2xl md:text-4xl font-bold">Building True Creators</h1>
<p className="text-base font-normal max-w-prose">Description text</p>

// Section header
<h2 className="text-2xl font-bold">Our Impact</h2>

// Card with overflow protection
<div className="overflow-hidden rounded-xl p-6">
  <h3 className="text-lg font-semibold mb-2">Card Title</h3>
  <p className="text-base font-normal line-clamp-3">
    Card description that might be long...
  </p>
  <span className="text-sm font-normal">Metadata</span>
</div>

// Stats
<div className="text-2xl font-bold">10,000+</div>
<div className="text-sm font-normal">Students</div>

// Button
<button className="text-base font-bold px-6 py-3">Call to Action</button>
```

---

## Enforcement

### Linting Rules
Configure ESLint/Stylelint to flag:
- Forbidden font size classes
- Forbidden font weight classes
- Custom font-family declarations

### Code Review Checklist
Reviewers must verify:
- ✅ Only approved font sizes
- ✅ Only approved font weights
- ✅ Only Poppins font family
- ✅ Overflow protection in place
- ✅ No text bleeding

### Automated Testing
Include visual regression tests for:
- Typography consistency across pages
- Text overflow prevention
- Responsive behavior

---

## Migration Notes

### From Old System to New System

| Old Class | New Class | Notes |
|-----------|-----------|-------|
| `text-xs` | `text-sm` | Increase from 12px to 14px |
| `text-xl` | `text-lg` | Decrease from 24px to 20px |
| `text-3xl` | `text-2xl` | Decrease from 40px to 32px |
| `text-5xl` | `text-4xl` | Decrease from 60px to 48px |
| `font-medium` | `font-semibold` | Increase weight from 500 to 600 |
| `font-extrabold` | `font-bold` | Decrease weight from 800 to 700 |

---

## Questions & Support

If you need a font size or weight not in this system:
1. Document the specific use case
2. Explain why existing sizes don't work
3. Request approval from design lead
4. Update this document if approved

**Remember: Professional typography is about consistency and restraint, not variety.**

---

**Last Updated:** October 24, 2025  
**Version:** 1.0  
**Status:** ACTIVE - MANDATORY COMPLIANCE

