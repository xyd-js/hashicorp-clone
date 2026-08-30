# hashicorp-clone — terrarium theme, HashiCorp-style multi-product docs

A showcase of the **terrarium** theme: a full-width, high-contrast documentation
layout inspired by the HashiCorp Developer docs, with a global **product switcher**
and per-product **tab bars** that swap the sidebar, content, **and brand accent** as
you move between products.

## What it demonstrates

- **`theme.name: "terrarium"`** — full-width docs, ~800px content pinned to the
  left, a decoupled table of contents on the far right, a taller nav, a fixed
  (independently-scrolling) sidebar, non-uppercased group headers, high-contrast
  blacks/darks, and **underlined blue links** (`#1060ff`) in prose.
- **Global product switcher** — a routeless `navigation.segments` entry with
  `appearance: "logoTrailing"` renders a **Products ▾** switcher next to the logo.
  It is global because it has **no `route`**. Each product's `page` is a route
  prefix (drives which product is *active*) and its `href` is the landing page.
- **Per-product tab bars** — one route-scoped `appearance: "tabs"` segment per
  product, rendered in the **center of the primary nav** (terrarium's default via
  `appearance.tabs.surface: "center"`). Nomad shows _Documentation / API / CLI /
  Tools / Plugins_, Vault shows _Documentation / API_, Terraform shows _Intro /
  Language / CLI / Internals_ — the tabs change with the active product.
- **Per-product brand accent** — each switcher page declares a `color`
  (Nomad → `#00ca8e`, Consul → `#dc477d`, Vault → `#ffcf25`, Terraform → `#7b42bc`).
  The active product's color drives `--theme-color-primary`, so the active sidebar
  item and TOC entry recolor per product (links stay blue).
- **Per-section route-scoped sidebars** — one `SidebarRoute` (`{ route, pages }`)
  per section (`nomad/docs`, `nomad/api`, …), so the left nav switches with the tab.
- **HashiCorp-style sidebar chrome** — a pinned (fixed) sidebar region hosting a
  section switcher, a **Filter sidebar** input, and custom sidebar components.

## Run

```bash
xyd
```

- **Hover the Products switcher** and pick Nomad / Consul / Vault / Terraform — the
  tabs, sidebar, content, and accent all change.
- **Click the tabs** (Documentation / API / CLI / …) to switch sections within a product.
- **Type in "Filter sidebar"** (where enabled) to narrow the left nav.

## Content

Real, substantial slices of the
[HashiCorp docs](https://github.com/hashicorp/web-unified-docs) — the actual per-product
section structure and nav hierarchy, converted from MDX to xyd markdown (admonitions →
`:::callout`, tabs flattened, HashiCorp-only components stripped).

## Structure

```
alike-hashicorp/
├── docs.json                 # theme + global switcher + per-product tabs + per-section sidebars
├── overview.md
├── public/logo.svg
├── nomad/{docs,api,cli,tools,plugins}/…
├── consul/{docs,api,cli}/…
├── vault/{docs,api}/…
└── terraform/{intro,language,cli,internals}/…
```
