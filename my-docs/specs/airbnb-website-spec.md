# Airbnb Vacation Rental Booking Website

## Overview
A three-page Airbnb-style vacation rental booking website as a Single Page Application (SPA) with smooth view switching between Home, Listing Detail, and Confirm & Pay.

## Architecture & Navigation
- Three-view SPA switching smoothly between **Home**, **Listing Detail**, and **Confirm & Pay** via card clicks, buttons, and logo navigation.
- Clean header — no "1. Home / 2. Detail / 3. Confirm & Pay" switcher tabs in the navbar.
- Logo always returns to Home view.

## Colors & Typography
- Brand coral `#FF385C`, crisp white `#FFFFFF` background, light border `#DDDDDD`, primary dark text `#222222`, secondary gray `#717171`.
- Load Tailwind CSS CDN (`https://cdn.tailwindcss.com`) and Google Fonts (`Plus Jakarta Sans` and `Inter`).

## Shared Header & Footer
- **Header**: Left coral `#FF385C` Airbnb logo (returns to Home); right side with `"Become a Host"`, globe icon, and profile menu button.
- **Footer**: 3 columns of links (Support, Hosting, Airbnb) and `"© 2026 Airbnb, Inc."`.

## Page 1 — Home
- Hero section with big background photo, title `"Find stays that feel like home"`, subtitle `"Whenever the trip takes you."`
- 5 service tabs: All, Homes, Hotels, Experiences, Services (All selected by default, clicking toggles selection).
- Search bar with Where, Check-in, Check-out, Who fields and round coral search button.
- "Your reservations" section: 4 cards in a horizontal scrolling row, each showing stay name, "CANCELED" badge, reservation code.
- "Stay in Seoul" section: title, 4 chips (Hotels, Motel, Guesthouse, Resort — Hotels selected), 12 stay cards with heart toggle, place name, dates, price, rating.
- "Inspiration for future getaways" section: 8 tabs, destination cards list, "Show more" button.
- Search filters stay cards by place; shows "No results. Try a different search." if none match.

## Page 2 — Listing Detail
- Title row: stay name, share button, save/heart toggle button.
- Photo grid: 1 big photo left, 4 small photos right (2x2), "사진 모두 보기" button.
- Summary: "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms".
- Guest favourite box with badge, rating 4.98, 487 reviews.
- 5 highlight rows with icons and descriptions.
- Translation notice notification.
- "About this place" text with "Show more" button.
- "Where you'll sleep": 2 bedroom cards.
- Reservation card: old price $500 crossed out, $440/night, rating 4.99, 337 reviews, check-in/checkout/guests boxes, "Reserve" button → goes to Confirm & Pay, price breakdown totaling $2,400.
- Inspiration section with 4 destination cards.

## Page 3 — Confirm & Pay
- Title row: back arrow button → goes to Listing Detail, "Confirm and pay" title.
- Step 1 box: "1. Choose when to pay" with 3 radio button choices (Pay £340.91 now, Pay £0 now with deferred charge, Pay in 3 with Klarna). Only one selectable at a time. "Next" button shows demo message.
- Step 2 box: "2. Add a payment method" (closed/empty).
- Step 3 box: "3. Review your reservation" (closed/empty).
- Summary card: stay picture, "STAY 2572", rating 4.98 (487), "Guest favourite" badge, free cancellation info, dates 22–24 Jan 2027, guests 1 adult, price breakdown totaling £340.91.
- Notice box: "Rare find! This place is usually booked".
- Inspiration section with 4 destination cards.

## Interactions
- Heart icons toggle full/empty on click (not persisted).
- Service tabs, chips, inspiration tabs toggle selection on click.
- "Reserve" button navigates to Confirm & Pay.
- Back button on Confirm & Pay navigates to Listing Detail.
- Logo navigates to Home.
- "Next" button on Confirm & Pay shows "Thanks! This is a demo. No payment was made."
