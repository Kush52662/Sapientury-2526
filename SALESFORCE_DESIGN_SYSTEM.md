# Salesforce Design System - STRICT GUIDELINES

## ⚠️ CRITICAL: Universal Color Rule

### **ALL SECTIONS MUST USE PRIMARY BLUE ONLY**

**MANDATORY RULE (Effective October 23, 2025):**
- ✅ **ALWAYS** use `primary`, `primary-light`, or `primary-dark` for ALL section branding
- ❌ **NEVER** use `success` (green), `warning` (yellow/orange), or `critical` (red) for section branding
- This applies to **ALL pages**, **ALL sections**, **ALL components**

**What this covers:**
- Hero sections and their accents
- Section badges and icons
- Icon backgrounds (`bg-success/10` → `bg-primary/10`)
- Icon text colors (`text-success` → `text-primary`)
- Stats and metrics colors
- Progress bars and charts
- Module cards and gradients
- CTA buttons and hover effects
- Floating elements and decorative blobs
- All visual hierarchy elements

**Only exceptions:**
- ✅ Form validation errors may use `critical` (red)
- ✅ Form success messages may use `success` (green)
- ✅ True warning alerts may use `warning` (yellow)

**Examples of MANDATORY fixes:**
```jsx
// ❌ WRONG - Using green for Chiguru section
className="bg-gradient-to-b from-success/5"
className="text-success"
className="bg-success/10 text-success"

// ✅ CORRECT - Using primary blue
className="bg-gradient-to-b from-primary/5"
className="text-primary"
className="bg-primary/10 text-primary"

// ❌ WRONG - Using warning for InternsFair section
className="bg-warning/10 text-warning"
className="text-warning"
className="bg-warning hover:bg-warning-dark"

// ✅ CORRECT - Using primary blue
className="bg-primary/10 text-primary"
className="text-primary"
className="bg-primary hover:bg-primary-dark"
```

---

## ⚠️ CRITICAL: Color Palette Rules

### SALESFORCE COLORS ONLY (From tailwind.config.js)

**Primary Colors (ALWAYS USE THESE):**
- `primary` / `bg-primary` / `text-primary` - **#0176D3** (Salesforce Brand Blue) - Main brand color
- `primary-light` / `bg-primary-light` - **#1B96FF** (Cloud Blue) - Interactive elements
- `primary-dark` / `bg-primary-dark` - **#014486** (Dark Brand Blue) - Hover states

**Accent Colors (USE SPARINGLY):**
- `success` / `bg-success` / `text-success` - **#2E844A** (Success Green)
- `success-light` / `bg-success-light` - **#91DB8B** (Light Success)
- `success-dark` / `bg-success-dark` - **#194E31** (Dark Success)

- `warning` / `bg-warning` / `text-warning` - **#FFB75D** (Warning Orange)
- `warning-light` / `bg-warning-light` - **#FED49A** (Light Warning)
- `warning-dark` / `bg-warning-dark` - **#DD7A01** (Dark Warning)

- `critical` / `bg-critical` / `text-critical` - **#EA001E** (Critical Red)
- `critical-light` / `bg-critical-light` - **#FE9339** (Light Critical)
- `critical-dark` / `bg-critical-dark` - **#BA0517** (Dark Critical)

**Text Colors:**
- `text-text` - **#3E3E3C** (Default body text)
- `text-text-strong` - **#032D60** (Headings and emphasis)
- `text-text-weak` - **#706E6B** (Secondary/helper text)
- `text-text-inverse` - **#FFFFFF** (White text on dark backgrounds)

**Background Colors:**
- `bg-white` - **#FFFFFF** (Pure white)
- `bg-background-subtle` - **#F3F3F3** (Light gray)
- `bg-background-muted` - **#ECEBEA** (Medium gray)
- `bg-background-contrast` - **#032D60** (Dark blue for headers/footers)

**Border Colors:**
- `border-border` - **#DDDBDA** (Default border)
- `border-border-strong` - **#C9C9C9** (Strong border)
- `border-primary` - **#0176D3** (Brand border)

---

## ❌ NEVER USE THESE COLORS:

**Tailwind Default Colors (NOT IN OUR PALETTE):**
- ❌ `blue-500`, `blue-600`, etc.
- ❌ `purple-500`, `purple-600`, etc.
- ❌ `pink-500`, `pink-600`, etc.
- ❌ `red-500`, `red-600`, etc.
- ❌ `orange-500`, `orange-600`, etc.
- ❌ `yellow-500`, `yellow-600`, etc.
- ❌ `indigo-*`, `violet-*`, `fuchsia-*`, `rose-*`, `amber-*`, `lime-*`, `emerald-*`, `teal-*`, `cyan-*`, `sky-*`

**Why?** These colors are not part of the Salesforce Lightning Design System and will break visual consistency across the website.

---

## ✅ Correct Gradient Examples:

```jsx
// ✅ CORRECT - Using Salesforce colors
className="bg-gradient-to-r from-primary to-primary-light"
className="bg-gradient-to-br from-success to-success-light"
className="bg-gradient-to-t from-warning to-warning-light"
className="bg-gradient-to-br from-primary via-primary/90 to-primary-dark"
```

```jsx
// ❌ WRONG - Using Tailwind default colors
className="bg-gradient-to-r from-blue-500 to-purple-500"
className="bg-gradient-to-br from-pink-500 to-red-500"
className="bg-gradient-to-t from-orange-500 to-yellow-500"
```

---

## 🎨 When to Use Each Color:

### Primary Blue (#0176D3)
- **Use for:** Main CTAs, brand elements, links, navigation active states
- **Examples:** "Schedule Demo" buttons, logo accents, active nav links

### Success Green (#2E844A)
- **Use for:** Success states, positive metrics, completion indicators
- **Examples:** "✓ Completed", success messages, positive stats

### Warning Orange (#FFB75D)
- **Use for:** Warnings, attention-grabbing elements, secondary CTAs
- **Examples:** "Important" labels, highlighted features

### Critical Red (#EA001E)
- **Use for:** Errors, urgent alerts, critical actions
- **Examples:** Error messages, delete buttons, urgent warnings

---

## 📐 Other Design System Rules:

### Spacing (8-point Grid System)
```jsx
// Use these spacing values (all multiples of 8px)
p-2   // 8px
p-4   // 16px
p-6   // 24px
p-8   // 32px
p-10  // 40px
p-12  // 48px
```

### Typography
- **Font Family:** Salesforce Sans (defined in config)
- **Headings:** Use `text-text-strong` color and `font-bold`
- **Body:** Use `text-text` color and `font-normal`
- **Secondary:** Use `text-text-weak` color

### Shadows
```jsx
shadow-card        // 0 2px 4px rgba(0,0,0,0.07)
shadow-card-hover  // 0 4px 8px rgba(0,0,0,0.1)
shadow-lg          // 0 8px 16px rgba(0,0,0,0.12)
shadow-nav         // 0 2px 4px rgba(0,0,0,0.07)
```

### Border Radius
**All border radius values are 4px in our config:**
```jsx
rounded     // 4px
rounded-lg  // 4px
rounded-xl  // 4px
rounded-2xl // 4px
```

### Buttons
```jsx
// Primary Button
className="bg-primary text-white hover:bg-primary-dark"

// Secondary Button
className="bg-white text-primary border-2 border-primary hover:bg-primary/10"

// Success Button
className="bg-success text-white hover:bg-success-dark"
```

---

## 🔍 How to Check Your Code:

Before committing any component, search for these patterns:

1. **Search for default Tailwind colors:**
   ```bash
   grep -r "blue-[0-9]" .
   grep -r "purple-[0-9]" .
   grep -r "pink-[0-9]" .
   grep -r "red-[0-9]" .
   grep -r "orange-[0-9]" .
   grep -r "yellow-[0-9]" .
   ```

2. **Replace with Salesforce colors:**
   - `blue-500` → `primary`
   - `green-500` → `success`
   - `orange-500` → `warning`
   - `red-500` → `critical`

---

## 📚 Reference:

- **Config File:** `tailwind.config.js`
- **Home Page:** `app/page.tsx` (reference for consistent styling)
- **Component Examples:** `components/home/*` (all follow Salesforce design)

---

## 🚨 REMEMBER:

> **"If it's not in tailwind.config.js, don't use it!"**

Always refer to the defined color palette in `tailwind.config.js`. This ensures visual consistency across the entire website and maintains adherence to the Salesforce Lightning Design System.

