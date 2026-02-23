# 🎨 Design System - EcoScan FR

## Palette de Couleurs

### Primaires
- **Vert Émeraude**: `#10b981` - Écologie, croissance, nature
  - Lighter: `#6ee7b7`
  - Darker: `#059669`
  
- **Bleu France**: `#0055A4` - Confiance, institutionnel
  - Lighter: `#0078d4`
  - Darker: `#003d7a`

### Neutres
- **Background**: `#0f172a` - Slate 900 (très sombre)
- **Surface**: `#1e293b` - Slate 800
- **Light**: `#f1f5f9` - Slate 50

### Sémantiques
- **Success**: `#10b981` (vert)
- **Warning**: `#f59e0b` (orange)
- **Danger**: `#ef4444` (rouge)
- **Info**: `#3b82f6` (bleu)

---

## Typographie

### Font Stack
```css
font-family: 'Inter', 'Segoe UI', sans-serif;
```

### Heading (Display)
```css
font-family: 'Montserrat', 'Arial', sans-serif;
font-weight: 700-800;
letter-spacing: -1px;
```

### Styles d'Utilisation

#### H1 - Hero Title
- Size: 48px (mobile: 32px)
- Weight: 800
- Line-height: 1.2
- Example: "Réparer est un Super-Pouvoir"

#### H2 - Section Title
- Size: 32px (mobile: 24px)
- Weight: 700
- Line-height: 1.3
- Example: "Diagnostic Détaillé"

#### H3 - Card Title
- Size: 20px
- Weight: 600
- Line-height: 1.4
- Example: "Batterie Dégradée"

#### Body Text
- Size: 16px
- Weight: 400
- Line-height: 1.6
- Color: #e2e8f0 (gray-200)

#### Small Text
- Size: 12-14px
- Weight: 400
- Color: #94a3b8 (gray-400)

---

## Spacing System

```
8px base unit (xs)
4 × 8px = 16px (sm)
8 × 8px = 64px (lg)
12 × 8px = 96px (xl)

Équivalents Tailwind:
p-2 = 8px
p-4 = 16px
p-8 = 32px
p-12 = 48px
p-16 = 64px
gap-6 = 24px
```

---

## Composants

### ✨ Button

#### Primary Button
```html
<button class="btn-primary px-8 py-3 rounded-lg font-semibold">
    Analyser
</button>
```
- Background: Gradient Vert Émeraude
- Hover: +2px translateY + shadow
- Padding: 12px 32px

#### Secondary Button
```html
<button class="btn-secondary px-6 py-2 rounded-lg font-semibold">
    Wallet
</button>
```
- Background: Gradient Bleu France
- Hover: Shadow + glow

#### Ghost Button
```html
<button class="glass px-6 py-2 rounded-lg hover:bg-white/10">
    Secondary Action
</button>
```
- Background: Transparent + border
- Hover: White /10 background

### 🎨 Card

```html
<div class="glass rounded-2xl p-6">
    <h3 class="font-display font-bold text-xl mb-4">Title</h3>
    <p class="text-gray-400">Content</p>
</div>
```
- Background: Glassmorphism
- Border: 1px solid white/10
- Padding: 24px
- Rounded: 16px

### 📊 Badge

#### Severity High
```html
<span class="bg-red-500/20 text-red-300 px-3 py-1 rounded-full">
    🔴 Critique
</span>
```

#### Severity Medium
```html
<span class="bg-yellow-500/20 text-yellow-300">
    🟡 Important
</span>
```

### 🎚 Gauge/Progress

```html
<div class="gauge-circle" style="--rotation: 67.5deg;">
    <div class="gauge-circle-inner">
        <span>6.75</span>/10
    </div>
</div>
```
- Taille: 200px
- Conic gradient animation
- Center display

### 📈 Progress Bar

```html
<div class="w-full bg-white/10 rounded-full h-3">
    <div class="bg-gradient-to-r from-emerald-500 to-emerald-400 h-3 rounded-full"
         style="width: 67%"></div>
</div>
```

---

## Animations & Effects

### Hover Micro-Interactions

#### Button Hover
```css
Transform: translateY(-2px)
Box-shadow: 0 20px 25px -5px rgba(16, 185, 129, 0.3)
Transition: all 0.3s ease
```

#### Card Hover
```css
Transform: translateY(-4px)
Box-shadow: 0 20px 25px -5px rgba(16, 185, 129, 0.2)
Transition: all 0.3s ease
```

### Entry Animations

#### Fade In
```css
fadeIn: from opacity: 0, translateY(20px)
       to opacity: 1, translateY(0)
duration: 0.5s ease-in
```

#### Skeleton Loading
```css
background-position animation over 1.5s
Makes UI feel responsive during loading
```

### Scan Laser Effect
```css
scan-laser: translateX(-100% → 100%)
duration: 1.5 - 2s linear
gradient: transparent → #10b981 → transparent
z-index: 10 (above image)
```

---

## Glassmorphism Formula

```
1. Transparent background (rgba with low opacity)
   background: rgba(255, 255, 255, 0.05);

2. Blur effect
   backdrop-filter: blur(10px);

3. Border to define shape
   border: 1px solid rgba(255, 255, 255, 0.1);

4. Dark theme requires higher opacity
   background: rgba(255, 255, 255, 0.08);
```

---

## Layout Grid

### Hero Section
```
max-width: 1280px (lg)
Centered
Padding: 80px horizontal (desktop), 32px (mobile)
```

### Main Content
```
max-width: 1536px (2xl)
3-column grid (desktop)
1-column grid (mobile)
gap-8 (32px)
```

### Card Layout
```
Grid auto-fit, minmax(280px, 1fr)
Mobile: 1 column
Tablet: 2 columns (md:)
Desktop: 3 columns (lg:)
```

---

## Responsive Breakpoints

```
xs: 320px    (mobile phone)
sm: 640px    (small tablet)
md: 768px    (tablet)
lg: 1024px   (laptop)
xl: 1280px   (desktop)
2xl: 1536px  (large desktop)
```

### Mobile-First Strategy

```
Base styles for mobile
Then add md:, lg:, xl: for larger screens

❌ Mauvais:
<div class="text-3xl lg:text-base">

✅ Bon:
<div class="text-lg md:text-2xl lg:text-3xl">
```

---

## Dark Mode Implementation

```css
/* Baseline dark theme */
background: #0f172a
color: #f1f5f9

/* Text Hierarchy */
Primary text: #f1f5f9 (100%)
Secondary text: #e2e8f0 (gray-200)
Muted text: #94a3b8 (gray-400)
Placeholder: #64748b (gray-500)

/* Interactive Elements */
Active state: #10b981 (vert)
Hover state: rgba(255, 255, 255, 0.1)
Disabled: rgba(255, 255, 255, 0.05)
```

---

## Elevation/Shadows

### Level 1 (Subtle)
```css
box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
```

### Level 2 (Cards)
```css
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
```

### Level 3 (Interactive)
```css
box-shadow: 0 20px 25px -5px rgba(16, 185, 129, 0.2);
```

### Level 4 (Focus)
```css
box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

---

## Accessibility (a11y)

### Color Contrast
- Main text: 16px → Minimum WCAG AA (4.5:1)
- Large text: 18px bold → Minimum 3:1
- All buttons contrast checked

### Focus Indicators
```css
:focus {
    outline: 2px solid #10b981;
    outline-offset: 2px;
}
```

### Alternative Text
```html
<img alt="Laptop computer showing reparability score" />
<button aria-label="Upload device photo">📸</button>
```

### Semantic HTML
```
<button> au lieu de <div onclick>
<nav> pour navigation
<article> pour contenu
<section> pour regroupements
```

---

## Performance Specifications

### Critical Rendering Path
1. HTML parsed (< 100ms)
2. CSS stylesheet loaded (< 200ms)
3. Above-the-fold rendered (< 1s)
4. Interactive (< 2.5s)

### Image Optimization
- Max 100KB per image
- Modern formats (WebP fallback)
- Lazy loading for below-fold
- Responsive images (srcset)

### CSS Optimization
- Tailwind CSS purged
- Only critical CSS inline
- Rest defered or async loaded

### JavaScript Optimization
- Vanilla JS (no bundler needed)
- Async/await for I/O
- Debounce for events
- Code splitting considered

---

## Animation Performance

### GPU Acceleration
```css
/* Optimized */
transform: translateY(-2px);
opacity: 1;

/* Avoid */
left: 10px;
top: 20px;
background-color: change;
```

### FPS Target
- 60 FPS for smooth animations
- Use Transform & Opacity only
- Avoid layout thrashing

---

## Print Styles

```css
@media print {
  .navbar, .buttons { display: none; }
  background: white;
  color: black;
  max-width: 100%;
}
```

---

## Design Quality Checklist

- [x] Consistent spacing (8px grid)
- [x] Proper color contrast (WCAG AA)
- [x] Mobile-first responsive
- [x] Accessible keyboard navigation
- [x] No layout shift during load
- [x] Smooth 60fps animations
- [x] Clear visual hierarchy
- [x] Semantic HTML structure
- [x] Performance optimized
- [x] Dark mode native support

---

**Design System v1.0 - Ready for Production ✅**
