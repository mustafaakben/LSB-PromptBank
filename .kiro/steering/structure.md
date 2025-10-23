# Project Structure & Organization

## Root Directory Structure
```
/
├── .claude/                    # Claude AI configuration
├── .git/                      # Git repository data
├── .kiro/                     # Kiro IDE settings and steering rules
├── CLAUDE.md                  # Comprehensive project documentation
├── LSB-Branding/              # Brand assets and color specifications
└── PromptBank/                # Main application directory
```

## LSB-Branding Directory
Contains Elon University Learning Spaces & Beyond brand assets:
```
LSB-Branding/
├── Colors.txt                 # Brand color specifications
├── Elon-E.png                # University logo mark
├── Primary-Full-Vertical.png  # Primary logo variant
├── Secondary-Center-Stackked.png
├── Secondary-Full-Vertical-With Seperator.png  # Used in nav
```

**Brand Colors:**
- Primary Maroon: `#73000a`
- Primary Gold: `#b59a57`
- Secondary: `#dda510`, `#527b82`, `#788a38`

## PromptBank Application Structure
```
PromptBank/
├── main.html                  # Single-page application entry point
├── scripts.js                 # Complete application logic (1800+ lines)
├── data.js                   # Prompt data store (5000+ lines, 100+ prompts)
├── style.css                 # Complete styling with CSS custom properties
└── src/                      # Application assets
    ├── Elon-E.png            # Favicon
    └── Secondary-Full-Vertical-With Seperator.png  # Navigation logo
```

## Code Organization Patterns

### HTML Structure (main.html)
- **Semantic HTML5**: Proper heading hierarchy, landmarks, ARIA labels
- **Accessibility-first**: Skip links, screen reader support, keyboard navigation
- **Sticky Navigation**: Logo, category filters, search in responsive layout
- **Modal System**: Prompt preview with customization form
- **Template-based**: `<template>` elements for efficient card rendering

### JavaScript Architecture (scripts.js)
```javascript
// 1. Utilities & Helpers (lines 1-100)
// 2. PromptModal Class (lines 100-700)
// 3. SearchController Class (lines 1100-1250)
// 4. Rendering Functions (lines 1250-1500)
// 5. Filter & Event Setup (lines 1500-1700)
// 6. Initialization (lines 1750-1820)
```

### CSS Organization (style.css)
```css
/* 1. Reset & CSS Custom Properties */
/* 2. Sticky Navigation System */
/* 3. Hero Section */
/* 4. Filter Chips */
/* 5. Cards Grid & Individual Cards */
/* 6. Modal System */
/* 7. Responsive Breakpoints */
/* 8. Accessibility & Animations */
```

### Data Structure (data.js)
Each prompt follows this schema:
```javascript
{
  title: string,              // Display name
  desc: string,               // Short description  
  category: string,           // "teaching"|"research"|"service"|"professional"
  attachments: string[],      // Optional file examples
  academicLevel: string[],    // "undergraduate"|"graduate"
  discipline: string[],       // Subject areas
  timeEstimate: string,       // Expected completion time
  complexity: string,         // "beginner"|"intermediate"|"advanced"
  collaborationType: string,  // "individual"|"team"
  tags: string[],            // Searchable keywords
  prompt: string             // Full ChatGPT prompt with placeholders
}
```

## Key Architectural Decisions

### No Build Process
- Files can be edited directly and refreshed in browser
- Easy deployment: copy entire PromptBank folder to any web server
- No dependency management or version conflicts

### Component Separation
- **PromptModal**: Handles prompt preview, customization, and ChatGPT integration
- **SearchController**: Manages search state, filtering, and result callbacks
- **Rendering functions**: Template-based card generation with error handling

### Responsive Design Strategy
- **Mobile-first CSS**: Base styles for mobile, enhanced for larger screens
- **Breakpoints**: 640px (tablet), 1024px (desktop)
- **Sticky nav adaptation**: Single-row on desktop, two-row on mobile/tablet
- **Touch-friendly**: 44px minimum touch targets, appropriate spacing

### Accessibility Implementation
- **WCAG AA compliance**: Color contrast, keyboard navigation, screen reader support
- **Focus management**: Visible focus indicators, logical tab order
- **ARIA patterns**: Live regions, modal dialogs, tab panels for filters
- **Semantic markup**: Proper headings, landmarks, form labels