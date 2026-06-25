# Daehan NRW Autos Website Requirements

## Project Overview

Develop a modern, professional used-car dealership website for **DAEHAN NRW Group** under the brand:

**Daehan NRW Autos**

Primary domain:

```text
https://dnrwautos.de
```

The website shall showcase available vehicles, generate sales leads, and support customers seeking vehicles that are not currently in inventory.

---

# Business Information

## Company

**DAEHAN NRW TRADING**

### Germany Office

Rheinstr. 86
52353 Düren
Deutschland

### Korea Office

Gwangmyeong-si
Gyeonggi-do 14245
Republic of Korea

### Contact

Phone (Germany):

```text
+49 176 89146689
```

Phone (Korea):

```text
+82 10 3065 1986
```

Email:

```text
germany101werlte@gmail.com
```

Business Registration Number:

```text
414-40-01183
```

---

## Business Description

DAEHAN NRW Group is a Korean international business group specializing in:

* Automotive import/export
* International trade
* Logistics
* Language services

The company connects markets across:

* Asia
* Europe
* Middle East

The company operates a global network and serves businesses, investors, and entrepreneurs seeking international expansion.


# Product Requirements & Technical Specification

## Overview

### Version

1.0

### Purpose

The purpose of this website is to provide a modern, responsive, and easy-to-maintain online presence for a used car dealership.

The website shall:

* Showcase available vehicles.
* Present the dealership professionally
* Make it easy for customers to contact the dealership
* Allow visitors to search and filter inventory
* Display detailed vehicle information and image galleries
* Allow customers to request vehicles that are not currently available
* Generate sales leads and inquiries
* Provide information about the dealership and its services
* Be maintainable without requiring programming knowledge
* Provide a polished experience on desktop and mobile
* Operate as a static website without a backend or database


## Target Audience

1. Current customers that are directed to the website
2. Individuals looking for used vehicles.
3. Local customers searching for nearby dealerships.


---

# Design Requirements

## Visual Style

Required:

* Modern
* Professional

Not required:

* Fancy styling
* Minimalist styling

## Colors

### Primary Color

```css
#152342
```

Dark blue.

The design should use metallic-looking linear gradients based on this color.

### Secondary Color

```css
#f0c541
```

Yellow / gold accent color.

---

# Logo

Current status:

No logo exists.

A logo might be designed in the future.

---

# Pages

## Homepage

The homepage shall contain:

### Hero Section

1. Dealership logo.
2. Dealership name.
3. Marketing headline.
5. Call-to-action button linking to inventory.
6. Call-to-action button linking to contact section.

### Featured Vehicles Section

* Display 6 selected vehicles marked as featured.
* Show vehicle cards.
* Include button to view vehicle inventory.

### New Vehicles Section

Display newly added vehicles.
A vehicle should be considered "new" for 3 months after being added.


### Services Section

The website shall advertise the following services:

* Vehicle collection from dealership
* Vehicle delivery
* Nationwide shipping
* International export

Call-to-action button linking to contact section.



## Inventory page

Display all available vehicles in a list view, as the dealer has a small inventory. 

The number of cars in the inventory should be shown, together with a filter button and a sort dropdown.

The images should be loaded asyncronously at the moment that the inventory page has loaded, such that the user is not waiting for the images to load.

Each vehicle card shall display the primary image with an image carousel, and then the details with icons in the left. 

On mobile the image and the details should be aligned column-wise, and on desktop it should be row-wise.

The details should be aligned in the following rows:
1. Make/Model.
2. Year/Mileage/Price.
3. Vehicle type/Fuel type/Transmission.
4. Short description.
5. View details button.

### Search and Filtering

Users shall be able to filter vehicles by:

* Make
* Vehicle type
* Fuel type
* Transmission
* Price range
* Year range


Filters shall update results instantly without page reload.

### Sorting

Users shall be able to sort inventory by:

* Price (Low → High)
* Price (High → Low)
* Year (Newest → Oldest)
* Year (Oldest → Newest)
* Date Added (Newest → Oldest)
* Date Added (Oldest → Newest)
* Mileage (Low → High)
* Mileage (High → Low)

### Vehicle Detail View

Vehicle details shall be displayed in a modal window when clicking the image or the "view details" button.

The detail view shall include:

* Image gallery that expands when clicking on an image
* All the main information from the inventory page
* Make
* Model
* Vehicle Type
* Year
* Registration Date
* Mileage
* Fuel Type
* Transmission
* Colour
* Price
* Description
* Vehicle Images
* Number of Previous Owners
* Service History
* Warranty Information
* A list of features and specifications (AC, Airbags, parking sensor, seat heating, etc.)
* Contact button


### Vehicle Request Feature

The website shall include a section allowing customers to request vehicles that are not currently available.

Suggested fields:

* Name
* Email
* Phone
* Desired Make
* Desired Model
* Budget
* Additional Notes

---

## About Page

Display dealership information:

* Company history
* Company values
* Images of dealership
* Team or owner profile section.
* CTA to contact page

## Contact Page

Display:

* Telephone number
* Email address
* Physical address

Provide:

* Click-to-call button
* Email contact button
* WhatsApp contact button
* Contact form

## Footer

Display:

* Company name
* Address
* Contact link
* VAT/CVR number
* Copyright information
* Privacy policy link

---

# Inventory Management Requirements

## Data Source

Vehicle inventory shall be stored in:

```text
/data/cars.json
```

No database shall be used.

## Vehicle Schema

Each vehicle shall contain:

```json
{
  "id": 1,
  "featured": true,
  "make": "BMW",
  "model": "118d",
  "year": 2018,
  "price": 8900,
  "mileage": 120000,
  "fuel": "Diesel",
  "transmission": "Manual",
  "color": "Black",
  "description": "Well maintained vehicle.",
  "images": [
    "images/cars/bmw118d_1.jpg",
    "images/cars/bmw118d_2.jpg"
  ]
}
```

## Inventory Update Process

The dealership shall update inventory by:

1. Uploading vehicle images.
2. Editing cars.json.
3. Deploying updated files.

No technical knowledge beyond basic file editing shall be required.


# Internationalization and Multi-Domain Requirements

## Overview

The website shall support multiple domains and multiple languages.

All domains shall use the same codebase, design, and vehicle inventory.

The only difference between domains shall be the default language presented to the visitor.

---

## Supported Domains

| Domain | Default Language | Target Market |
|----------|----------|----------|
| dnrwautos.de | German | Germany |
| dnrwautos.com | English | International |
| dnrwautos.co.kr | Korean | South Korea |

---

## Language Support

The website shall support the following languages:

- German
- English
- Korean

All user interface elements shall be translatable, including:

- Navigation
- Buttons
- Forms
- Vehicle details
- Company information
- Contact information
- Error messages
- Success messages

---

## Default Language Selection

The website shall automatically select the default language based on the domain.

### Rules

```text
dnrwautos.de     → German
dnrwautos.com    → English
dnrwautos.co.kr  → Korean
```

Example:

Visitor opens:

https://dnrwautos.de

Result:

German language is loaded automatically.

---

Visitor opens:

https://dnrwautos.com

Result:

English language is loaded automatically.

---

Visitor opens:

https://dnrwautos.co.kr

Result:

Korean language is loaded automatically.
```

---

## Manual Language Switching

The user shall be able to manually switch languages.

A language selector with flag icons shall be visible in the website header.

Example:

```text
DE | EN | KO
```

The selected language shall immediately update the website without requiring a page reload.

---

## Language Switching Behavior

Changing language shall NOT redirect the user to another domain.

This allows users to choose their preferred language regardless of location.

---

## Language Persistence

The website shall remember the user's selected language.

Preferred implementation:

- Local Storage

Fallback:

- Browser session

The website shall continue displaying English on subsequent visits until the user changes the language.

---

## Vehicle Data Localization

Vehicle inventory shall remain a single shared inventory.

Vehicle descriptions shall support multiple languages.

Example:

```json
{
  "id": 1,
  "make": "BMW",
  "model": "118d",

  "description": {
    "de": "Gepflegtes Fahrzeug.",
    "en": "Well maintained vehicle.",
    "ko": "관리 상태가 우수한 차량입니다."
  }
}
```

The displayed description shall match the currently selected language.

---

## Website Content Localization

Translations shall be stored separately from application code.

Suggested structure:

```text
languages/
├── de.json
├── en.json
└── ko.json
```

---

# SEO Requirements

## General SEO

The website shall be optimized for search engines.

Goals:

- Rank for used car searches in Germany.
- Rank for dealership-related searches.
- Rank for specific vehicle listings.
- Generate organic traffic and sales leads.

---

## Page Metadata

Every page shall contain:

- Unique title tag
- Unique meta description
- Canonical URL

Example:

Title:
BMW 118d (2018) | DNRW Autos

Description:
Well-maintained BMW 118d with low mileage available at DNRW Autos in Germany.

---

## Vehicle Pages

Every vehicle shall have its own URL.

Example:

/vehicles/bmw-118d-2018-123

Avoid:

/vehicle?id=123

Each vehicle page shall contain:

- Vehicle title
- Vehicle description
- Vehicle specifications
- Vehicle images
- Vehicle price
- Contact CTA

---

## SEO-Friendly URLs

URLs shall be human-readable.

Examples:

/vehicles/bmw-118d-2018

/about

/contact

/services

Avoid URLs containing:

- IDs only
- Query-string-only navigation

---

## Structured Data

The website shall include Schema.org structured data.

Required schemas:

- Organization
- LocalBusiness
- AutoDealer
- Vehicle
- WebSite
- BreadcrumbList

Example:

Vehicle schema shall include:

- Brand
- Model
- Price
- Mileage
- Fuel type
- Transmission
- Year

---

## Sitemap

The website shall automatically generate:

sitemap.xml

The sitemap shall include:

- Homepage
- Vehicle pages
- About page
- Contact page
- Service pages

---

## Robots File

The website shall include:

robots.txt

The file shall:

- Allow indexing of public pages
- Reference sitemap.xml


---

## Image SEO

All vehicle images shall include:

- Alt text
- Descriptive filenames

Example:

bmw-118d-front.jpg

Avoid:

IMG_1234.jpg

Example alt text:

BMW 118d front view

---

## Local SEO

The website shall emphasize:

- Germany
- North Rhine-Westphalia (NRW)
- Düren
- Nearby cities

Company information shall appear consistently across:

- Website
- Google Business Profile
- Social media

---

## Multilingual SEO

Each language version shall include:

hreflang tags

Supported languages:

- de
- en
- ko

Example:

<link rel="alternate" hreflang="de">
<link rel="alternate" hreflang="en">
<link rel="alternate" hreflang="ko">

---

## Performance SEO

Target Lighthouse scores:

- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 95+

Core Web Vitals shall pass Google's recommended thresholds.

<!-- 
---

## Social Media Preview

Pages shall generate rich previews when shared.

Required metadata:

- Open Graph title
- Open Graph description
- Open Graph image

Platforms:

- Facebook
- LinkedIn
- WhatsApp
- KakaoTalk -->

<!-- 
---

## Search Engine Registration

The website shall be registered with:

- Google Search Console
- Google Business Profile
- Bing Webmaster Tools
- Naver Search Advisor (Korea) -->
<!-- 
---

## Analytics

The website shall support:

- Google Analytics 4

Track:

- Vehicle detail views
- Contact form submissions
- Vehicle requests
- Phone click events
- WhatsApp click events -->




---

# Non-Functional Requirements

## Performance

* Initial page load under 2 seconds on broadband connections.
* Lighthouse performance score above 90.
* Images shall be optimized using WebP where possible.

## Mobile Responsiveness

Website shall support:

* Mobile phones
* Tablets
* Desktop computers

Responsive design shall adapt to screen size automatically.

## Accessibility

The website shall:

* Use semantic HTML.
* Provide alt text for images.
* Support keyboard navigation.
* Maintain sufficient color contrast.

## Browser Compatibility

Support latest versions of:

* Chrome
* Firefox
* Safari
* Edge

---

# Technical Architecture

## Technology Stack

Frontend:

* HTML5
* CSS3
* Vanilla JavaScript

No frameworks required.

## File Structure

- index.html
- styles.css
- script.js
- assets/
  - images/
  - icons/

---

# Security Requirements

Because the website is static:

* No server-side code.
* No user authentication.
* No database access.

Security considerations:

* Input validation for contact forms.
* Spam protection for contact submissions.

---

# Implementation Phases
1. Create the overall page structure and navigation.
2. Design the homepage layout and branding.
3. Build inventory listing and filtering.
4. Create vehicle details.
5. Polish styling, responsiveness, and accessibility.
6. Test across desktop and mobile viewports.

---

# Success Criteria

The project shall be considered successful when:

1. Users can browse available vehicles.
2. Users can search and filter inventory.
3. Users can view detailed vehicle information.
4. Users can contact the dealership easily.
5. The dealership can update inventory without developer assistance.
6. The website loads quickly and functions correctly on mobile and desktop devices.

