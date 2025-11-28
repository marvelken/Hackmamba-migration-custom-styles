# Custom Styles for Hackmamba Migration

A JavaScript utility for dynamically applying custom styling to Mintlify documentation elements based on theme preferences.

## Overview

This project provides a custom styling solution that automatically adjusts text colors for various documentation elements in Mintlify-based sites. It intelligently detects the current theme (light/dark) and applies appropriate text colors to ensure optimal readability.

## Features

- **Dynamic Theme Detection**: Automatically detects light/dark theme preferences from localStorage
- **Comprehensive Element Coverage**: Styles paragraphs, lists, tables, accordions, and MDX content
- **Real-time Updates**: Responds to theme changes without page refresh
- **Persistent Monitoring**: Uses MutationObserver to handle dynamic content changes
- **Homepage Exclusion**: Skips styling on the homepage to preserve original design

## Targeted Elements

- `span[data-as="p"]` - Paragraph elements
- `ul` - Unordered lists
- `p` - Description paragraphs
- `tr` - Table rows
- `.accordion-group` - Accordion components
- `.mdx-content` - MDX content containers

## Usage

Include the `custom.js` file in your Mintlify documentation site:

```html
<script src="custom.js"></script>
```

The script will automatically:
1. Apply styling on page load
2. Listen for theme toggle changes
3. Monitor for new content additions
4. Respond to style and class attribute changes

## How It Works

1. **Theme Detection**: Checks `localStorage.getItem("isDarkMode")` to determine current theme
2. **Color Application**: Applies white text (`#FFF`) for dark mode and black text (`#000`) for light mode
3. **Event Monitoring**: Listens for:
   - DOM content loaded events
   - localStorage changes
   - Click events (to catch theme toggles)
   - Periodic checks every 50ms
   - DOM mutations for new elements and style changes

## File Structure

```
.
├── custom.js    # Main styling script
└── README.md    # This file
```

## Browser Compatibility

This script uses modern JavaScript features and is compatible with:
- Chrome/Edge 51+
- Firefox 14+
- Safari 10+

## Contributing

This is a migration utility specifically designed for Hackmamba's documentation transition. Modifications should be tested across different themes and page types to ensure consistent styling.