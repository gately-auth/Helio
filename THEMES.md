# Helio Themes

Helio supports custom themes to change the look and feel of your documentation site.

## Built-in Themes

The open source version includes these free themes:

### Sidebar Styles
- `default` - Classic sidebar with category grouping
- `minimal` - Clean, minimal design
- `compact` - Space-efficient layout
- `cards` - Card-based category display
- `modern` - Contemporary design with hover effects
- `floating` - Floating sidebar panels
- `bordered` - Bordered sections
- `gradient` - Gradient accents
- `accordion` - Collapsible accordion navigation

Set your theme in `src/data/config.ts`:

```ts
export const helpCenterConfig = {
  sidebar_style: 'default', // Change this
  // ... other config
};
```

## Premium Themes

Premium themes are available for hosted Helio customers and include:

- **Enterprise** - Professional corporate design
- **Developer** - Code-focused with syntax highlighting themes
- **SaaS** - Modern SaaS product documentation
- **Startup** - Bold, colorful startup aesthetic
- **Minimal Pro** - Ultra-clean minimalist design
- **Dark Pro** - Premium dark mode optimized theme

Premium themes include:
- Advanced color customization
- Custom component styles
- Additional layout options
- Priority support
- Regular updates

[Learn more about premium themes →](https://usegately.com/themes)

## Creating Custom Themes

You can create your own themes by:

1. Modifying `src/styles/globals.css` for global styles
2. Creating custom component variants in `src/components/`
3. Adjusting colors in `src/data/config.ts`

### Theme Structure

A theme consists of:
- Color palette (primary, secondary, accent)
- Typography settings (fonts, sizes, weights)
- Component styles (buttons, cards, navigation)
- Layout configuration (spacing, borders, shadows)

### Example Custom Theme

```css
/* src/styles/custom-theme.css */
:root {
  --theme-primary: #your-color;
  --theme-secondary: #your-color;
  --theme-accent: #your-color;
  --theme-radius: 8px;
  --theme-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
```

## Sharing Themes

We encourage the community to create and share themes! To share your theme:

1. Create a theme package following our theme structure
2. Publish to npm with the `helio-theme-` prefix
3. Submit a PR to add it to our community themes list

## License

All built-in themes are MIT licensed and free to use and modify.

Premium themes are proprietary and available only through Helio hosted plans.
