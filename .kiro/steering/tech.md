# Technology Stack & Architecture

## Tech Stack
- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **No Build Process**: Intentionally simple - no npm, webpack, or bundlers
- **No Backend**: Client-side only application
- **Data Storage**: Static JavaScript file (`data.js`) loaded into `window.PROMPTS`
- **Styling**: CSS Custom Properties, Flexbox, CSS Grid
- **Icons**: Inline SVG for performance and customization

## Architecture Patterns
- **Client-side only**: All functionality runs in the browser
- **Component-based**: Modular JavaScript classes (SearchController, PromptModal)
- **Template-based rendering**: HTML `<template>` elements cloned via JavaScript
- **Event-driven**: Pub/sub pattern for search results and UI updates
- **Progressive enhancement**: Works without JavaScript (basic fallback)

## Key Libraries & Frameworks
**None** - This is a deliberate architectural choice for:
- Maximum portability and simplicity
- Easy deployment (just copy files)
- No dependency management
- Fast loading and minimal overhead

## File Structure
```
PromptBank/
├── main.html          # Single-page application entry point
├── scripts.js         # All application logic (~1800 lines)
├── data.js           # Prompt data store (~5000 lines)
├── style.css         # Complete styling with CSS custom properties
└── src/              # Brand assets and images
```

## Common Commands

### Development Server
```bash
# Option 1: Python (most common)
python -m http.server 8000
cd PromptBank && python -m http.server 8000

# Option 2: Node.js
npx http-server PromptBank

# Option 3: Direct browser (limited functionality)
# Open PromptBank/main.html directly
```

### Adding New Prompts
1. Edit `PromptBank/data.js`
2. Add prompt object to `PROMPTS` array
3. Follow existing data structure
4. Refresh browser - no build step needed

### Modifying Styles
1. Edit `PromptBank/style.css`
2. Use CSS custom properties in `:root` for colors/spacing
3. Changes are immediately visible on refresh

### Testing
- Manual testing in browsers (Chrome, Firefox, Safari, Edge)
- Test responsive breakpoints: 640px, 1024px
- Verify accessibility with screen readers
- Test keyboard navigation (Tab, Escape, Enter, Space)

## Performance Considerations
- **Lazy loading**: Cards rendered on-demand
- **Debounced search**: 150ms delay to prevent excessive filtering
- **Template cloning**: Efficient DOM manipulation
- **CSS animations**: Hardware-accelerated transforms
- **Image optimization**: SVG icons, optimized brand assets