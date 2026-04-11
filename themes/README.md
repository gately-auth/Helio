# Helio Themes Directory

This directory is for organizing theme-related files and documentation.

## Built-in Themes (Open Source)

The following themes are included in the open source version and located in the main codebase:

- `default` - Classic sidebar with category grouping
- `minimal` - Clean, minimal design
- `compact` - Space-efficient layout
- `cards` - Card-based category display
- `modern` - Contemporary design with hover effects
- `floating` - Floating sidebar panels
- `bordered` - Bordered sections
- `gradient` - Gradient accents
- `accordion` - Collapsible accordion navigation

These themes are configured via the `sidebar_style` option in `src/data/config.ts`.

## Premium Themes (Hosted Version Only)

Premium themes are maintained in a separate private repository and are available only to Helio hosted customers. They include:

### Enterprise Theme
- Professional corporate design
- Advanced customization options
- Custom color schemes
- Enhanced typography controls

### Developer Theme
- Code-focused design
- Multiple syntax highlighting themes
- Enhanced code block features
- Terminal-style aesthetics

### SaaS Theme
- Modern SaaS product documentation
- Feature showcase components
- Pricing table integration
- Customer testimonial blocks

### Startup Theme
- Bold, colorful aesthetic
- Eye-catching hero sections
- Growth-focused CTAs
- Social proof components

### Minimal Pro Theme
- Ultra-clean minimalist design
- Maximum content focus
- Subtle animations
- Premium typography

### Dark Pro Theme
- Premium dark mode optimized
- Reduced eye strain
- Enhanced contrast
- Developer-friendly

## Creating Custom Themes

### For Open Source Users

You can create custom themes by:

1. **Modifying global styles** in `src/styles/globals.css`
2. **Creating component variants** in `src/components/`
3. **Adjusting configuration** in `src/data/config.ts`

### Theme Package Structure

If you want to create a shareable theme package:

```
helio-theme-yourname/
├── package.json
├── README.md
├── styles/
│   └── theme.css
├── components/
│   └── (optional component overrides)
└── config.json (theme metadata)
```

### Publishing Community Themes

1. Create your theme following the structure above
2. Publish to npm with the `helio-theme-` prefix
3. Submit a PR to add it to our community themes list
4. Share it in GitHub Discussions

## Theme Development Guidelines

### Color Palette
- Define primary, secondary, and accent colors
- Ensure WCAG AA contrast compliance
- Support both light and dark modes

### Typography
- Choose readable font pairings
- Define clear hierarchy (h1-h6)
- Optimize for long-form reading

### Components
- Maintain accessibility standards
- Ensure mobile responsiveness
- Test across browsers

### Performance
- Minimize CSS bundle size
- Avoid heavy animations
- Optimize for Core Web Vitals

## License

All built-in themes are MIT licensed.

Premium themes are proprietary and licensed only to Helio hosted customers.

Community themes maintain their own licenses (please specify in your package).
