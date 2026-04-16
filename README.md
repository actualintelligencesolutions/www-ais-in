# Actual Intelligence Solutions Frontend

A production-minded Vite + React + SCSS scaffold for a marketing and product website for Actual Intelligence Solutions.

## Stack

- React with Vite
- React Router
- SCSS with design tokens and page/component styles
- JSON-driven page content
- Atomic Design-inspired component structure

## Folder Structure

```text
.
├── index.html
├── package.json
├── vite.config.js
└── src
    ├── App.jsx
    ├── main.jsx
    ├── components
    │   ├── atoms
    │   ├── molecules
    │   ├── organisms
    │   └── templates
    ├── content
    │   ├── products.json
    │   └── site.json
    ├── hooks
    │   └── useSeo.js
    ├── pages
    │   ├── About
    │   ├── Contact
    │   ├── FAQ
    │   ├── Home
    │   ├── PrivacyPolicy
    │   ├── ProductDetail
    │   ├── Products
    │   └── Terms
    ├── services
    │   └── productService.js
    └── styles
        ├── _base.scss
        ├── _mixins.scss
        ├── _tokens.scss
        └── main.scss
```

## Architecture Decisions

- Each page owns a `content.json` and `style.scss` so page-specific messaging and presentation stay localized.
- Shared brand content such as navigation, footer data, and reusable product metadata live in `src/content`.
- Routing is intentionally simple, with a dedicated solutions index and a generic product detail route powered by `products.json`.
- UI components are split by atomic design level so content, layout, and interaction concerns remain modular.
- Global styling uses SCSS tokens and mixins for consistency, while component and page styles stay close to the files they affect.
- `useSeo` provides a lightweight SEO baseline without coupling metadata directly into layout components.

## Scaling Notes

- Add a new product by updating `src/content/products.json`, then extend `src/pages/ProductDetail/content.json` or introduce product-specific content registries if the detail layout needs to branch.
- Legal and contact placeholders are content-driven so real business details can replace them without component rewrites.
- If the platform grows into richer product marketing, the next sensible step is a route-level content loader pattern and product-specific JSON modules.
