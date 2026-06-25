# Daehan NRW Autos — Implementation Roadmap (Static SEO Version)

## Version
1.0

---

# 1. System Overview

## Core Principle

The website is a fully static, SEO-optimized multi-language dealership platform with:

- Static HTML pages for SEO indexing
- JSON-based inventory source of truth
- Client-side JavaScript for filtering and interaction
- Multi-domain language routing
- No backend or database

---

## Key Architecture

Static Pages (SEO indexable)
- index.html
- inventory/index.html
- about.html
- contact.html
- vehicles/[slug].html (generated per vehicle)

Data Layer
- /data/cars.json

Localization
- /languages/de.json
- /languages/en.json
- /languages/ko.json

Assets
- /assets/images/
- /assets/icons/

Scripts
- script.js
- inventory.js
- languages.js
- seo.js
- vehicle-page.js

---

# 2. Implementation Phases

---

# PHASE 1 — Project Foundation

## Objectives
Set up base structure, styling system, and hosting compatibility.

## Tasks

### 1. Static project setup
- InfinityFree-compatible structure
- No build tools required

### 2. Design system
- Primary color: #152342
- Secondary color: #f0c541
- Gradient styling system
- UI components:
  - buttons
  - cards
  - navigation
  - modal system

### 3. Base layout
All pages must include:
- Header
- Language switcher
- Navigation
- Footer
- SEO placeholders

---

# PHASE 2 — Internationalization System

## Domain → Language Mapping

- dnrwautos.de → German
- dnrwautos.com → English
- dnrwautos.co.kr → Korean

---

## Implementation

### Language detection
```js
function detectLanguage() {
  if (location.hostname.includes(".de")) return "de";
  if (location.hostname.includes(".co.kr")) return "ko";
  return "en";
}
```

* * *

### Translation system

- Load /languages/{lang}.json
- Apply translations dynamically to DOM

* * *

### Language switcher

- DE | EN | KO
- Instant update (no reload)
- Save preference in localStorage

* * *

# 3. Inventory System

## Data Source

/data/cars.json

* * *

## Features

### Load inventory

- Fetch JSON on page load
- Store in memory array

* * *

### Vehicle cards

Each card shows:

- image (lazy-loaded)
- make/model
- year, mileage, price
- fuel, transmission
- short description
- view details button

* * *

### Filtering

Instant filtering:

- make
- vehicle type
- fuel type
- transmission
- price range
- year range

* * *

### Sorting

- price ↑ ↓
- year ↑ ↓
- mileage ↑ ↓
- date added ↑ ↓

* * *

### Performance

- lazy image loading
- avoid layout shift
- render before images

* * *

# 4. Static Vehicle Pages (SEO CRITICAL)

## URL structure

/vehicles/bmw-118d-2018-123.html

* * *

## Generation strategy

Generate HTML files from cars.json using:

generate-vehicles.js

* * *

## Each vehicle page includes

- SEO title
- meta description
- canonical URL
- image gallery
- specifications
- price
- localized description
- feature list
- contact CTA

* * *

## Structured data

- Vehicle schema
- Organization
- BreadcrumbList

* * *

# 5. Homepage

## Sections

### Hero

- brand
- CTA to inventory
- CTA to contact

### Featured vehicles

featured: true

### New vehicles

added within 90 days

### Services

- shipping
- export
- delivery
- pickup

* * *

# 6. About & Contact

## About

- company overview
- Germany + Korea presence
- services
- CTA

## Contact

- phone links
- email
- WhatsApp
- contact form

* * *

# 7. SEO SYSTEM

## Meta tags

- title
- description
- canonical

* * *

## Open Graph

- title
- description
- image

* * *

## Structured data schemas

- Organization
- LocalBusiness
- AutoDealer
- Vehicle
- WebSite
- BreadcrumbList

* * *

## Sitemap

/sitemap.xml generated from:

- cars.json
- static pages

* * *

## robots.txt

User-agent: \*  
Allow: /

Sitemap: [https://dnrwautos.de/sitemap.xml](https://dnrwautos.de/sitemap.xml)

* * *

## hreflang
&lt;link rel="alternate" hreflang="de" href="https://dnrwautos.de" /&gt;&lt;link rel="alternate" hreflang="en" href="https://dnrwautos.com" /&gt;&lt;link rel="alternate" hreflang="ko" href="https://dnrwautos.co.kr" /&gt;
* * *

# 8. Performance

- Lighthouse ≥ 90
- WebP images
- lazy loading
- minimal JavaScript
- preload hero images

* * *

# 9. Deployment (InfinityFree)

- upload to /htdocs/
- verify routing
- ensure images load
- check sitemap

* * *

## Multi-domain setup

All domains point to same hosting:

- dnrwautos.de
- dnrwautos.com
- dnrwautos.co.kr

* * *

# 10. Inventory Update Workflow

1. Add images to /assets/images/cars/
2. Edit /data/cars.json
3. Run generate-vehicles.js
4. Upload to server

* * *

# 11. Risks

- no backend flexibility
- manual deployment required
- SEO depends on generator correctness

Mitigation:

- single source of truth: cars.json
- deterministic generation

* * *

# 12. Success Criteria

- each vehicle is indexable
- filtering works smoothly
- multilingual system works
- SEO metadata is unique
- sitemap complete
- fast on mobile + desktop