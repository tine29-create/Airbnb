# Spec

## User stories

### Story 1 — View stay details (Priority: P1)

As a guest, I want to see a stay's photos, description, bedrooms, highlights and price so that I can decide whether to book it.

Why P1: The Listing Detail page is the main content of the site.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When I look at the photos section, Then I see 1 big picture on the left and 4 small pictures in 2 rows of 2 on the right, with a "사진 모두 보기" button.
2. Given I am on the Listing Detail page, When I look at the summary, Then I see the stay type "Entire home in Gangneung-si, South Korea" and "4 guests · 2 bedrooms · 2 beds · 2 bathrooms".
3. Given I am on the Listing Detail page, When I look at the highlights, Then I see 5 rows each with a title and one line of text.
4. Given I am on the Listing Detail page, When I look at "Where you'll sleep", Then I see 2 bedroom cards, each with a picture, name and bed type.
5. Given I am on the Listing Detail page, When I look at the reservation card, Then I see the old price "$500" crossed out, the price "$440" per night, rating "4.99", "337 reviews", check-in/checkout/guests boxes, a "Reserve" button, and price lines totalling "$2,400".
6. Given I click the "저장" heart button in the title row, When I click it, Then the heart turns full or empty. Not saved after the page reloads.
7. Given I click "Reserve" in the reservation card, When I click it, Then I go to /booking.

### Story 2 — Confirm and pay (Priority: P1)

As a guest, I want to choose a payment option and see a summary of my reservation so that I can confirm a demo booking.

Why P1: The Booking Confirmation page completes the booking flow.

Acceptance scenarios:

1. Given I am on the Booking Confirmation page, When I look at Step 1, Then I see 3 payment choices with radio buttons: "Pay £340.91 now", "Pay £0 now · £340.91 charged on 13 Jan 2027", and "Pay in 3 payments with Klarna".
2. Given I am on the Booking Confirmation page, When I click a payment choice, Then that choice becomes selected and the others deselect. No choice is selected when the page opens.
3. Given I click "Next" in Step 1, When I click it, Then I see "Thanks! This is a demo. No payment was made."
4. Given I am on the Booking Confirmation page, When I look at the summary card, Then I see the stay picture, name "STAY 2572", rating "4.98 (487)", "Guest favourite" label, cancellation info, dates "22–24 Jan 2027", guests "1 adult", and price "2 nights x £170.46 · £340.91".
5. Given I click the back button in the title row, When I click it, Then I go to /listing.

### Story 3 — Browse stays on the Home page (Priority: P1)

As a guest, I want to see stays on a home page with search, reservations and filtering so that I can find a place to stay.

Why P1: The Home page is the first page people see, with the search bar, reservations and stays in Seoul.

Acceptance scenarios:

1. Given I am on the Home page, When I look at the Header, Then I see the logo on the left, and on the right "Become a Host", a globe icon and the menu button with my profile picture.
2. Given I am on the Home page, When I look at the Hero, Then I see a big photo in the background with the title "Start Your Trip with Airbnb". Under it there are 5 service tabs: "All", "Homes", "Hotels", "Experiences", "Services". "All" is selected. Then the search bar with "Where", "Check-in", "Check-out", "Who" and a round search button.
3. Given I am on the Home page, When I look at "Your reservations", Then I see 4 cards in a row. Each card says "Your reservation", then "CANCELED", the stay name and the reservation code. The row scrolls sideways because the 4th card doesn't fit.
4. Given I am on the Home page, When I look at "Stay in Seoul", Then I see the title "Stay in Seoul", 4 chips ("Hotels", "Motel", "Guesthouse", "Resort") and 12 stay cards. "Hotels" is selected. Each card shows Groveland, California · Yosemite National Park · Oct 23–28 · $289 night · rating 4.91.
5. Given I am on the Home page, When I look at "Inspiration", Then I see the title "Inspiration for future getaways", 8 tabs, a list of places and a "Show more" button.
6. Given I am on the Home page, When I look at the Footer, Then I see 3 columns of links ("Support", "Hosting", "Airbnb") and a bottom line with "© 2026 Airbnb, Inc.".
7. Given I am on the Home page, When I type a place in "Where" and press the search button, Then only stay cards with that place are shown. If there are none, "No stays found." is shown.
8. Given I am on the Home page, When I click a service tab, Then that tab becomes selected. Nothing else changes.
9. Given I am on the Home page, When I click a chip, Then that chip becomes selected. The cards don't change.
10. Given I am on the Home page, When I click a heart on a stay card, Then the heart turns full or empty. Not saved after reload.
11. Given I am on the Home page, When I click an inspiration tab, Then that tab becomes selected. The list stays the same.
12. Given I am on the Home page, When I click the logo, Then I go to /.

## Edge cases

- When no stays match the search, shows "No stays found."
- When a picture is missing, the item is shown without it (from: page documents "No pictures yet").
- The reservation cards row scrolls sideways because the 4th card doesn't fit.

## Functional requirements

- FR-001: The site MUST show a Listing Detail page at /listing with photos, summary, highlights, about text, bedrooms and a reservation card.
- FR-002: The site MUST show a Booking Confirmation page at /booking with payment choices, step boxes and a summary card.
- FR-003: The "Reserve" button on the Listing Detail page MUST link to /booking.
- FR-004: The back button on the Booking Confirmation page MUST link to /listing.
- FR-005: The heart icon in the Listing Detail title row MUST toggle full/empty on click, without saving after reload.
- FR-006: Payment choices in Step 1 MUST allow only one selection at a time, with no choice selected on page open.
- FR-007: The "Next" button in Step 1 MUST show a demo message, not process any payment.
- FR-008: The Home page MUST show a Header with logo, "Become a Host", globe icon and menu button.
- FR-009: The Home page Hero MUST have a background photo, title "Start Your Trip with Airbnb", 5 service tabs and a search bar with "Where", "Check-in", "Check-out", "Who" and a round search button.
- FR-010: The Home page search MUST filter stay cards by place when the search button is pressed, showing "No stays found." if none match.
- FR-011: The Home page MUST show a "Your reservations" section with 4 cards that scroll sideways.
- FR-012: The Home page MUST show a "Stay in Seoul" section with 4 chips and 12 stay cards.
- FR-013: The Home page MUST show an "Inspiration" section with 8 tabs, a list of places and a "Show more" button.
- FR-014: The Home page Footer MUST have 3 columns of links ("Support", "Hosting", "Airbnb") and "© 2026 Airbnb, Inc.".
- FR-015: Service tabs, chips and inspiration tabs on the Home page MUST toggle selection on click without other changes.
- FR-016: The heart on Home page stay cards MUST toggle full/empty on click, without saving after reload.
- FR-017: The logo on the Home page MUST link to /.

## Key entities

- Stay: title, type, location, guests, bedrooms, beds, bathrooms, description, photos, old price, price per night, rating, review count, highlights
- Home stay card: place, area, dates, price per night, rating (all 12 cards show: Groveland, California · Yosemite National Park · Oct 23–28 · $289 night · rating 4.91)
- Reservation card: stay name, status, reservation code (all 4 cards show: tiny house, tiny farm · CANCELED · XMPQKAPZ6D)
- Bedroom: name, bed type, picture
- Highlight: title, text, picture
- Price line: description, amount
- Booking summary: stay name, picture, rating, review count, label, cancellation policy, dates, guests, price lines, total

## Success criteria

- SC-001: All three pages (Home, Listing Detail, Booking Confirmation) load and links between them work.
- SC-002: The Home page search filters stay cards by place and shows "No stays found." when nothing matches.
- SC-003: Service tabs, chips and inspiration tabs on the Home page toggle selection on click.
- SC-004: Hearts on Home page stay cards toggle full/empty on click.

## Clarifications

### Session 2026-12-10

- Q: Home page Figma link? → A: https://www.figma.com/design/zrqq2F92iVtCoxKzj4b8Pm/testing-Airbnb-UI-Kit--Community-?node-id=389-2752&t=pkq49Oriwr0to9cY-4 (from document)

### Session 2026-12-09

- Q: What is the name of the website? → A: Airbnb (chosen in chat)
- Q: Who is the website for? → A: Anyone browsing stays online (chosen in chat)
- Q: What three mood words describe the look and feel? → A: Clean, warm, minimal (chosen in chat)
- Q: What is out of scope? → A: Real payments/accounts and mobile responsive design (chosen in chat)
- Q: What is the Home page's tab title and what is it for? → A: Tab title "Airbnb", for showing stays you can browse (chosen in chat)
- Q: What sections does the Home page have? → A: Header, Hero with search, Stay list, Inspiration, Footer (chosen in chat)
- Q: Host name for highlights? → A: Leave it out for now (chosen in chat)
- Q: How will you know the website works? → A: All three pages load and links between them work (chosen in chat)
- Q: Home page Hero copy? → A: Title "Find stays that feel like home", text "Whenever the trip takes you." (chosen in chat)
- Q: Stay data for Home page? → A: The Listing Detail stay plus 3 more (chosen in chat)
- Q: Home page actions? → A: Like the template example — search filters cards, stay card → /listing, heart toggles (chosen in chat)
- Q: Home page design? → A: Figma link provided (chosen in chat)
- Q: What are the 3 additional stays? → A: Made-up Korean stays — Jeonju, Busan, Jeju (chosen in chat)
- Q: What does the Inspiration section show? → A: Destination cards with pictures and names (chosen in chat)
- Q: What exact copyright text in the Footer? → A: "© 2026 Airbnb, Inc." (chosen in chat)
- Q: What does the Dates button do? → A: Opens a date picker to choose trip dates (chosen in chat)
- Q: What message when no stays match the search? → A: "No results. Try a different search." (chosen in chat)
- Q: What destinations does the Inspiration section show? → A: 4 Korean destinations — Seoul, Busan, Jeju, Jeonju (chosen in chat)
