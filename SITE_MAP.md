# Site Map

This sitemap is based on the Shopify theme templates and sections present in this repository. Exact menu labels and live handles come from Shopify admin data, so dynamic routes are shown as patterns.

## Top-Level Routes

- `/`
  - Homepage
  - Sections:
    - Announcement bar
    - Site header
    - Hero
    - Featured products
    - Featured collections
    - Collection grid
    - Brand benefits
    - Testimonials
    - Newsletter signup
    - Site footer

- `/collections`
  - Shopify all-collections index link target used across the theme
  - Surfaced from homepage collection sections and cart "Continue shopping"

- `/collections/{collection-handle}`
  - Collection detail page
  - Includes collection title, description, optional filters, product grid, pagination

- `/products/{product-handle}`
  - Product detail page
  - Includes gallery, variant selection, add-to-cart, trust badges, description, recently viewed, sticky add-to-cart

- `/pages/{page-handle}`
  - Generic content page using the default page template

- `/pages/about`
  - About page
  - Uses the standard page layout plus brand benefits and newsletter sections

- `/pages/contact`
  - Contact page
  - Includes Shopify contact form

- `/pages/faq`
  - FAQ page
  - Includes expandable FAQ items and newsletter section

- `/blogs/{blog-handle}`
  - Blog landing page
  - Lists articles with tag, title, date, pagination

- `/blogs/{blog-handle}/{article-handle}`
  - Article detail page
  - Includes article content, optional featured image, previous/next article navigation

- `/search`
  - Search results page
  - Searches `product`, `article`, and `page` content types

- `/cart`
  - Full cart page
  - Includes shipping-progress UI, cart lines, order summary, optional upsell products

- Cart drawer
  - Global overlay triggered from the header
  - Secondary cart access path in addition to `/cart`

- `404`
  - Not found template

## Structural Hierarchy

1. Home
2. Collections
3. Products
4. Pages
5. Blog
6. Search
7. Cart

## Page Grouping

### Home

- `/`

### Shopping

- `/collections`
- `/collections/{collection-handle}`
- `/products/{product-handle}`
- `/cart`

### Content

- `/pages/{page-handle}`
- `/pages/about`
- `/pages/contact`
- `/pages/faq`
- `/blogs/{blog-handle}`
- `/blogs/{blog-handle}/{article-handle}`

### Utility

- `/search`
- `404`

## Theme Notes

- The header and footer both render links from Shopify menus, but no menu assignment is stored in `config/settings_data.json` in this repo.
- Live navigation may expose a narrower or broader subset of the routes above once menus are configured in Shopify admin.
- The README still references `sections/monolith-landing.liquid`, but the active homepage template is `templates/index.json` with the modular sections listed above.
