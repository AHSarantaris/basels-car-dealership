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

# Business Description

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

---

# Website Goals

The website shall:

* Showcase available vehicles
* Present the dealership professionally
* Make it easy for customers to contact the dealership
* Allow customers to request vehicles that are not currently available
* Generate sales leads and inquiries
* Provide information about the dealership and its services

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

# Homepage Requirements

## Hero Section

Must contain:

* Company name
* Main value proposition
* Call-to-action button to inventory
* Call-to-action button to contact

## Featured Vehicles

Display:

* 6 featured vehicles
* Listed as vehicle cards in two columns on desktop and one on mobile.
* Include button to view vehicle inventory.

## New Vehicles

Display newly added vehicles.

A vehicle should be considered "new" for 3 months after being added.


## Services Section

The website shall advertise the following services:

* Vehicle collection from dealership
* Vehicle delivery
* Nationwide shipping
* International export

## About Section

Include:

* Company history
* Dealership photographs

## Contact Section

Include:

* Phone
* Email
* Contact form
* WhatsApp




---

# Vehicle Inventory Page

## Vehicle Information

Each vehicle page/modal shall display:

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


## Filters

Users must be able to filter vehicles by:

* Make
* Model
* Price
* Year
* Mileage
* Fuel Type
* Transmission
* Colour

---

## Sorting

Users must be able to sort by:

* Price (Low → High)
* Price (High → Low)
* Year (Newest → Oldest)
* Year (Oldest → Newest)
* Date Added (Newest → Oldest)
* Date Added (Oldest → Newest)
* Mileage (Low → High)
* Mileage (High → Low)


## Search

Users must be able to search inventory.

## Vehicle Request Feature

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

# Customer Contact Page

Supported contact methods:

* Phone
* Email
* Contact Form
* WhatsApp
* SMS

---

# Features that should NOT be included:

* Testimonials
* Google Reviews
* Embedded map of address


---

# Technical Requirements

## Architecture

Static website.

No backend required.

No database required.

Inventory managed through:

```text
data/cars.json
```

## Technology Stack

* HTML5
* CSS3
* Vanilla JavaScript

Optional:

* Vite

## Hosting

Compatible with:

* Cloudflare Pages
* Netlify
* GitHub Pages
* Traditional web hosting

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

A language selector shall be visible in the website header.

Example:

```text
DE | EN | KO
```

Alternative:

```text
🇩🇪 DE | 🇬🇧 EN | 🇰🇷 KO
```

The selected language shall immediately update the website without requiring a page reload.

---

## Language Switching Behavior

Changing language shall NOT redirect the user to another domain.

Example:

```text
Current URL:
https://dnrwautos.de
```

User clicks:

```text
EN
```

Result:

```text
Language changes to English
URL remains:
https://dnrwautos.de
```

This allows users to choose their preferred language regardless of location.

---

## Language Persistence

The website shall remember the user's selected language.

Preferred implementation:

- Local Storage

Fallback:

- Browser session

Example:

User selects:

```text
English
```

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

The following content shall support translation:

- Homepage content
- About section
- Services section
- Contact section
- Vehicle request form
- Footer information

Translations shall be stored separately from application code.

Suggested structure:

```text
i18n/
├── de.json
├── en.json
└── ko.json
```

---

## SEO Requirements

The website shall provide language-specific SEO metadata.

Each page shall include:

```html
<link rel="alternate" hreflang="de">
<link rel="alternate" hreflang="en">
<link rel="alternate" hreflang="ko">
```

Search engines shall be informed of the relationship between:

```text
dnrwautos.de
dnrwautos.com
dnrwautos.co.kr
```

to avoid duplicate-content penalties.


---

# Future Enhancements

Potential future features:

* Financing requests
* Trade-in requests
* Multi-language support

  * German
  * English
  * Korean
* Vehicle comparison
* Admin dashboard
* Automatic inventory import/export

---

# Success Criteria

The project will be successful when:

1. Customers can easily browse available vehicles.
2. Customers can easily contact the dealership.
3. Customers can request vehicles not currently in inventory.
4. Inventory can be updated without technical knowledge.
5. The website presents DNRW Autos as a professional international automotive business.
6. The website works well on desktop and mobile devices.
7. The website reflects the premium automotive branding of DAEHAN NRW Group.

```
```
