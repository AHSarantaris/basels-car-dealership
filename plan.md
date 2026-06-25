# Used Car Dealership Website

## Product Requirements & Technical Specification

### Version

1.0

### Purpose

The purpose of this website is to provide a modern, responsive, and easy-to-maintain online presence for a used car dealership.

The website shall:

* Showcase available vehicles.
* Allow visitors to search and filter inventory.
* Display detailed vehicle information and image galleries.
* Provide clear contact methods.
* Be maintainable without requiring programming knowledge.
* Operate as a static website without a backend or database.

---

# Business Requirements

## Primary Goals

1. Generate sales leads.
2. Present available inventory professionally.
3. Make it easy for customers to contact the dealership.
4. Provide a polished experience on desktop and mobile.
5. Minimize operating and maintenance costs.
6. Enable inventory updates without programming knowledge

## Target Audience

1. Current customers that are directed to the website
2. Individuals looking for used vehicles.
3. Local customers searching for nearby dealerships.

---

# Pages

## Homepage

The homepage shall contain:

### Hero Section

1. Dealership logo.
2. Dealership name.
3. Marketing headline.
4. Featured vehicles section.
5. Call-to-action button linking to inventory.
6. Call-to-action button linking to contact section.
7. Why choose us section.
9. Call-to-action button linking to contact section.

### Featured Vehicles Section

* Display selected vehicles marked as featured.
* Show vehicle cards.
* Include button to view vehicle inventory.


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

* Price ascending
* Price descending
* Newest year
* Oldest year
* Lowest mileage
* Highest mileage

### Vehicle Detail View

Vehicle details shall be displayed in a modal window when clicking the image or the "view details" button.

The detail view shall include:

* Image gallery that expands when clicking on an image
* All the main information from the inventory page
* Description
* Color
* A list of features and specifications (AC, Airbags, parking sensor, seat heating, etc.)
* Contact button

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
* Opening hours
* Embedded map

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

# SEO Requirements

Each page shall include:

* Meta title
* Meta description
* Open Graph tags
* Structured vehicle data where applicable

Additional requirements:

* Sitemap.xml
* Robots.txt
* Canonical URLs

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
4. Create vehicle detail and contact pages.
5. Polish styling, responsiveness, and accessibility.
6. Test across desktop and mobile viewports.

---

# Future Enhancements

- Multiple language support
- Dark mode toggle.
- Advanced filtering

---

# Success Criteria

The project shall be considered successful when:

1. Users can browse available vehicles.
2. Users can search and filter inventory.
3. Users can view detailed vehicle information.
4. Users can contact the dealership easily.
5. The dealership can update inventory without developer assistance.
6. The website loads quickly and functions correctly on mobile and desktop devices.

