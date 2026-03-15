# Monolith Shopify Theme

A custom Shopify OS 2.0 landing-page theme inspired by the Monolith Studio style.

## Run locally

```bash
shopify theme dev --store your-store.myshopify.com
```

From inside this theme folder.

## Notes

- Built as a custom landing page on `templates/index.json`
- Uses one main section: `sections/monolith-landing.liquid`
- 3D hero is done with CSS transforms plus JavaScript scroll interpolation
- Reveal animations are handled with IntersectionObserver
- Contact form uses Shopify's built-in `{% form 'contact' %}`
- Artist images can be replaced in the theme editor with uploaded images

## Main files

- `layout/theme.liquid`
- `templates/index.json`
- `sections/monolith-landing.liquid`
- `assets/monolith.css`
- `assets/monolith.js`

## Important

This is a custom minimal theme for development and adaptation. It is not a full clone of the original site's backend, CMS behavior, or proprietary assets.
