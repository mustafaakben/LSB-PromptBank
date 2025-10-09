# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

LSB-PromptBank is a web-based prompt library application for higher education faculty. It provides 100+ professionally crafted AI prompts designed for teaching, research, service, and professional development workflows. The application allows users to browse, search, filter, and customize prompts before sending them to ChatGPT.

## Architecture

### Core Structure

This is a **client-side only** web application with no build process or backend. The app consists of three main files in the `PromptBank/` directory:

- **index.html** - Single-page application with sticky navigation, semantic HTML, accessibility features, and modal system
- **scripts.js** - All application logic including search, filtering, modal controls, scroll effects, and rendering
- **data.js** - Prompt data store (window.PROMPTS array)
- **style.css** - Complete styling with CSS custom properties, responsive design, and glassmorphism effects

### UI Layout

**Sticky Navigation Bar:**
- Logo (left) - clickable, links to https://www.elon.edu/u/academics/business/
- Category filter chips (center)
- Search bar (right)
- Glassmorphism effect: semi-transparent background with backdrop blur
- Scroll-enhanced shadow when user scrolls down
- Fully responsive across desktop, tablet, and mobile

**Hero Section:**
- Maroon title with gold "100+" highlight
- Decorative maroon-to-gold gradient accent line
- Improved typography hierarchy

**Prompt Cards:**
- Category color-coded left borders (4px solid)
- Hover effects with category-tinted gradients
- Template-based rendering for performance
- Staggered entrance animation on initial page load (fade + slide up)
- Randomized order on each page load/refresh for content discovery

### Data Model

Prompts in `data.js` follow this structure:

```javascript
{
  title: string,              // Display name
  desc: string,               // Short description
  category: string,           // "teaching" | "research" | "service" | "professional"
  attachments: string[],      // Optional file examples
  academicLevel: string[],    // "undergraduate" | "graduate"
  discipline: string[],       // Subject areas
  timeEstimate: string,       // Expected completion time
  complexity: string,         // "beginner" | "intermediate" | "advanced"
  collaborationType: string,  // "individual" | "team"
  tags: string[],            // Searchable keywords
  prompt: string             // Full ChatGPT prompt text with placeholders
}
```

### Key Components

**SearchController** (`scripts.js:1093-1247`)
- Manages search state and filtering logic
- Tokenizes queries and performs multi-field search across title, desc, prompt, category, tags, and attachments
- Handles category filtering combined with text search
- Notifies subscribers via callback pattern

**PromptModal** (`scripts.js:89-712`)
- Extracts placeholders from prompt text using regex patterns: `{{...}}`, `[...]`, `{...}`, `<...>`
- Dynamically generates form inputs for customization
- Real-time preview with bidirectional sync between inputs and preview textarea
- Focus trapping and keyboard navigation (Tab, Escape)
- ARIA live regions for screen reader announcements

**Filter System** (`scripts.js:1530-1650`)
- Dynamically generates category chips from data in sticky nav
- Single responsive chip implementation (no separate desktop/mobile)
- Integrates with SearchController for combined category + text filtering
- Now uses `.nav-filters-section .chips` selector for sticky navigation

**Rendering** (`scripts.js:1258-1504`)
- Template-based card rendering using `<template>` element
- No-results state with contextual messaging
- Error recovery with fallback behaviors

## Development Workflow

### Running the Application

This is a static site with no build step. To develop:

```bash
# Option 1: Use any static file server
python -m http.server 8000
# or
npx http-server PromptBank

# Option 2: Open directly in browser (may have CORS limitations)
# Navigate to PromptBank/index.html
```

### Adding/Editing Prompts

1. Edit `PromptBank/data.js`
2. Add prompt object to the `PROMPTS` array
3. Follow existing structure and include all required fields
4. Use placeholder syntax in prompt text: `{{variable}}`, `[optional]`, `{input}`, or `<field>`
5. Refresh browser - no rebuild needed

### Modifying Styles

All styles use CSS custom properties defined in `:root` (style.css:20-38):
- Colors: `--bg-page`, `--bg-card`, `--text`, `--primary`
- Spacing: `--radius`, `--container`
- Z-index: `--z-floating`, `--z-modal`

Responsive breakpoints:
- Mobile: < 640px (2-row sticky nav: logo+search, then chips below)
- Tablet: 640px-1024px (2-row sticky nav, optimized spacing)
- Desktop: ≥ 1024px (single-row sticky nav: logo, chips, search)

### Branding

**LSB brand colors are now applied** throughout the application:

Brand assets in `LSB-Branding/`:
- Primary colors: Maroon `#73000a`, Gold `#b59a57`
- Secondary colors: `#dda510`, `#527b82`, `#788a38`
- Logo: Secondary-Full-Vertical-With Seperator.png (displayed in sticky nav)

Color scheme (style.css:20-64):
- Maroon primary: `#73000a` - buttons, links, primary actions, card borders (teaching)
- Gold accent: `#b59a57` - focus states, active chips, highlights, card borders (research)
- Secondary teal: `#527b82` - card borders (service)
- Secondary green: `#788a38` - card borders (professional)
- Warm neutral background: `#f9f7f4`
- All text combinations meet WCAG AA accessibility standards

**Category Color-Coding:**
- Teaching prompts: Maroon left border
- Research prompts: Gold left border
- Service prompts: Teal left border
- Professional prompts: Green left border
- Cards show subtle category-colored gradient on hover

## Code Patterns

### Error Handling

The codebase implements comprehensive error handling with:
- Try-catch blocks around all major functions
- Console warnings for validation failures
- Graceful degradation (e.g., filter chips fallback to "All" only)
- Input validation with type checking

### Accessibility

- ARIA attributes throughout (aria-live, aria-label, aria-busy, aria-hidden)
- Keyboard navigation support (Tab, Escape, Enter, Space)
- Focus management in modal with focus trapping
- Screen reader announcements via live regions
- Skip link for keyboard navigation
- Semantic HTML with proper heading hierarchy

### Search Implementation

Search is **multi-field and tokenized**:
1. User query is normalized (lowercase, trimmed, whitespace normalized)
2. Query split into tokens by spaces
3. Each token must match somewhere in: title, desc, prompt, category, tags, or attachments
4. Combined with category filtering (category filter applied first, then search)
5. Results update in real-time with 150ms debounce

## Important Notes

- **No npm or build tools** - this is intentional for simplicity and portability
- **All code runs client-side** - data.js is loaded directly into window.PROMPTS
- **ChatGPT integration** - prompts open ChatGPT in new window via deep link: `https://chatgpt.com/?prompt=...`
- **Modal placeholders** - regex extracts any bracketed/braced content as customizable fields
- **No backend** - all filtering, search, and rendering happens in browser
- **Random shuffle** - prompts are shuffled once on page load using Fisher-Yates algorithm for content discovery
- **Entrance animation** - cards animate in with staggered delays (50ms each, capped at 1000ms) only on initial load

## Common Tasks

### Update prompt content
Edit `PromptBank/data.js`, modify existing prompt object, refresh page

### Add new prompt category
Add prompts with new `category` value to data.js - filter chips generate automatically in sticky nav

### Change site colors
Update CSS custom properties in `style.css` `:root` section (lines 20-64)

### Modify search behavior
Edit `SearchController.matchesQuery()` method (scripts.js:1197-1233)

### Adjust modal placeholder detection
Modify regex pattern in `PromptModal._extractPlaceholders()` (scripts.js:258)

### Update sticky navigation
- HTML structure: `index.html` lines 18-69 (`.sticky-nav` container)
- Styles: `style.css` lines 82-272 (sticky nav + responsive layouts)
- Scroll effect: `scripts.js` lines 1791-1819 (`setupStickyNavScrollEffect()`)

### Fix filter chip selectors (if HTML structure changes)
- Update `generateFilterChips()`: look for `.nav-filters-section .chips` container
- Update `setupFilters()`: look for `.nav-filters-section .chip` elements
- These must match the HTML structure in sticky navigation

### Disable/modify animations
- **Shuffle**: Edit `scripts.js` line 1757 - remove or modify `shuffleArray()` call
- **Entrance animation**: Edit `scripts.js` lines 1347-1352 - remove or modify animation logic
- **Animation timing**: Adjust delay in `scripts.js:1350` (currently 50ms between cards)
- **Animation cap**: Modify `Math.min(successfulRenders * 50, 1000)` to change max delay

### Update footer attribution
- Edit `index.html` lines 149-151 for developer credit
- Styles in `style.css` lines 554-564 (`.footer-link` class)
