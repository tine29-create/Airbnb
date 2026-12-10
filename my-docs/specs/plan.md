# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/zrqq2F92iVtCoxKzj4b8Pm/testing-Airbnb-UI-Kit--Community-
- Mood words: Clean, warm, minimal

### Token intent

- Main action: Comes from Figma (the AI brings in tokens with `pnpm ds:figma`).
- Text: Comes from Figma (the AI brings in tokens with `pnpm ds:figma`).
- Notes from the documents: Colors and fonts come from the Figma file. The Listing Detail reservation card has a soft shadow and 12px corners. The Booking step 1 box has a soft shadow and no border; step 2 and 3 boxes have a thin border and no shadow.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Text | Headings, body text, labels on every page | Story 1, Story 2, Story 3, FR-001, FR-002, FR-008 to FR-017 |
| Button | "Reserve", "Next", "Show more", "Change", "사진 모두 보기", round search button, "Show more" (Inspiration) | Story 1, Story 2, Story 3, FR-001, FR-002, FR-009, FR-013 |
| IconButton | Share, save/heart, globe, menu, back arrow, heart on stay cards | Story 1, Story 2, Story 3, FR-001, FR-002, FR-016 |
| Icon | Logo, share icon, heart icon, flag icon, info icon, leaf pictures | Story 1, FR-001 |
| Link | "Become a Host", "Show original", "리스팅 신고하기", "Full policy", "Price breakdown", "GBP", footer links | Story 1, Story 2, Story 3, FR-001, FR-002, FR-014 |
| Card | Guest favourite box, reservation card, step boxes, summary card, notice box, bedroom cards, Home reservation cards, stay cards | Story 1, Story 2, Story 3, FR-001, FR-002, FR-011, FR-012 |
| Badge | "Guest favourite" label, "CANCELED" status | Story 1, Story 2, Story 3, FR-001, FR-002, FR-011 |
| RadioButton | Payment choices in Step 1 | Story 2, FR-006 |
| Notification | Translation notice ("Some info has been automatically translated."), "Rare find!" notice box | Story 1, FR-001 |
| Search | Home page search bar ("Where", "Check-in", "Check-out", "Who") | Story 3, FR-009, FR-010 |
| Tabs | Service tabs ("All", "Homes", "Hotels", "Experiences", "Services"), chips ("Hotels", "Motel", "Guesthouse", "Resort"), inspiration tabs (8 tabs) | Story 3, FR-015 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | It's the first page people see. It has the search bar, my reservations and stays in Seoul. | Story 3, FR-008 to FR-017 |
| ListingDetail | /listing | Listing Detail | Showing one stay with its photos, details, bedrooms and price | Story 1, FR-001 |
| BookingConfirmation | /booking | Booking Confirmation | Showing the steps to confirm and pay, next to a summary of the stay and its price | Story 2, FR-002 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Icon (logo), Link, IconButton | Logo on the left. On the right: "Become a Host", a globe icon and the menu button with my profile picture. |
| Hero | Text, Button, Search | Big photo in the background. Title: "Start Your Trip with Airbnb". Under it 5 service tabs: "All", "Homes", "Hotels", "Experiences", "Services". "All" is selected. Search bar: "Where", "Check-in", "Check-out", "Who" and a round search button. |
| Your reservations | Card, Text | 4 cards in a row. Each card: "Your reservation", "CANCELED", stay name and reservation code. Row scrolls sideways. All 4 cards: tiny house, tiny farm · CANCELED · XMPQKAPZ6D. |
| Stay in Seoul | Text, Button, Card, IconButton | Title: "Stay in Seoul". 4 chips: "Hotels", "Motel", "Guesthouse", "Resort". "Hotels" is selected. 12 stay cards. Each card: Groveland, California · Yosemite National Park · Oct 23–28 · $289 night · rating 4.91. Heart on each card. |
| Inspiration | Text, Button | Title: "Inspiration for future getaways". 8 tabs. A list of places. "Show more" button. Use the same words as the Figma. |
| Footer | Text, Link | 3 columns of links: "Support", "Hosting", "Airbnb". Bottom line: "© 2026 Airbnb, Inc.". Use the same words as the Figma. |

#### ListingDetail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Icon (logo), Search, Link, IconButton | Logo picture. Search pill: "Anywhere", "Any week", "Add guests". Link: "Become a Host". Globe icon button. Menu button with profile picture. |
| Title row | Text, IconButton | Stay title: "서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길". Button "공유하기" with share icon. Button "저장" with heart icon. |
| Photos | Card, Button, Icon | 1 big picture left, 4 small pictures right (2 rows of 2). Button "사진 모두 보기" on last picture. |
| Summary | Text | "Entire home in Gangneung-si, South Korea". "4 guests · 2 bedrooms · 2 beds · 2 bathrooms". |
| Guest favourite box | Card, Text, Badge | "Guest favourite" between two leaf pictures. "One of the most loved homes on Airbnb, according to guests". Rating "4.98" with 5 stars. "487" "Reviews". |
| Highlights | ContainedList, Icon, Text | 5 rows: "Top 10% of homes" / "This home is highly ranked based on ratings, reviews and reliability." · "Near Anmok Beach" / "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing." · "Roomy home with a full kitchen" / "A roomy private home with a full kitchen gives your group space to cook and settle in." · "Guests praise the cleanliness" / "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home." · "Hosted by [host name left out for now]" / "Superhost · 6 years hosting". Line: "Learn more about summaries" with info icon. |
| Translation notice | Notification | "Some info has been automatically translated." Link: "Show original". |
| About this place | Text, Button | "This is' stay 2572 ', located on the way to Anmok Coffee Street." / "We will try to provide a complete 'rest' for our guests." / "Stay 2572 provides a 40-pyeong space used by the host as a private house." / "(This is for 4 people)". Button "Show more". |
| Where you'll sleep | Card, Text | Title: "Where you'll sleep". Bedroom 1: "1 queen bed". Bedroom 2: "1 queen bed". |
| Reservation card | Card, Button, Text, Dropdown | Old price "$500" crossed out. Price "$440" "night". Rating "4.99". "337 reviews". Boxes: "CHECK-IN" "2/6/2023", "CHECKOUT" "2/11/2023", "GUESTS" "1 guest". Button "Reserve". Small text: "You won't be charged yet". Price lines: "500 x 5 nights · $2,500" / "Long stay discount · -$300" / "Cleaning fee · $200" / "Service fee · $0". "Total before taxes" "$2,400". Link: "리스팅 신고하기" with flag icon. |
| Inspiration | Card, Text, Icon | Same as Home page: destination cards — Seoul, Busan, Jeju, Jeonju (picture none each). |
| Footer | Text | Same as Home page: "© 2026 Airbnb, Inc." |

#### BookingConfirmation (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Icon (logo), Link, IconButton | Logo picture. Link: "Become a Host". Globe icon button. Menu button with profile picture. (No search pill, unlike Listing Detail.) |
| Title row | IconButton, Text | Round back button with arrow. Title: "Confirm and pay". |
| Step 1 box | Card, RadioButton, Button, Text | Title: "1. Choose when to pay". Choices: "Pay £340.91 now" · "Pay £0 now" / "£340.91 charged on 13 Jan 2027. No extra fees." / "More info" · "Pay in 3 payments with Klarna" / "3 payments of £113.63 each (0% APR). 18+, T&C apply" / "Credit subject to status." / "More info". Button: "Next". |
| Step 2 box | Card, Text | Title: "2. Add a payment method". (Closed, nothing inside.) |
| Step 3 box | Card, Text | Title: "3. Review your reservation". (Closed, nothing inside.) |
| Summary card | Card, Text, Badge, Button | Stay picture. Name: "STAY 2572". Rating: "4.98 (487)". Label: "Guest favourite". "Free cancellation" / "Cancel before 21 January for a full refund." Link: "Full policy". "Dates" / "22–24 Jan 2027" with "Change" button. "Guests" / "1 adult" with "Change" button. "Price details". "Total" with "GBP" link. Link: "Price breakdown". Price lines: "2 nights x £170.46 · £340.91" / "Total · £340.91". |
| Notice box | Card, Icon, Text | Diamond picture. "Rare find! This place is usually booked". |
| Inspiration | Card, Text, Icon | Same as Home page: destination cards — Seoul, Busan, Jeju, Jeonju (picture none each). |
| Footer | Text | Same as Home page: "© 2026 Airbnb, Inc." |

### Data and actions

- Home, Logo: goes to /. (Link)
- Home, service tabs: when I click a tab it becomes selected. Nothing else changes. (Demo)
- Home, search "Where": I can type a place. When I press the search button, show only the stay cards with that place. If there are none, show "No stays found." (Demo)
- Home, "Check-in", "Check-out" and "Who": nothing, just show them. (Demo)
- Home, reservation cards: the row scrolls sideways because the 4th card doesn't fit. Clicking a card does nothing. (Demo)
- Home, chips: the chip I click becomes selected. The cards don't change. (Demo)
- Home, heart on a stay card: turns full or empty when clicked. Not saved after reload. (Demo)
- Home, stay card: nothing for now. Will link to the listing page later. (Demo)
- Home, inspiration tabs: the tab I click becomes selected. The list stays the same. (Demo)
- Home, everything else (header buttons, place links, "Show more", footer links): nothing, just show them. (Demo)
- Listing Detail, "저장" heart button: toggles full/empty on click. Not saved after reload. (Demo)
- Listing Detail, "Reserve" button: goes to /booking. (Link)
- Listing Detail, all other buttons and links: nothing, just shows them. (Demo)
- Booking Confirmation, payment choices: clicked choice becomes selected, only one at a time. No choice selected on page open. (Demo)
- Booking Confirmation, "Next" button: shows "Thanks! This is a demo. No payment was made." (Demo)
- Booking Confirmation, back button: goes to /listing. (Link)
- Booking Confirmation, all other buttons and links: nothing, just shows them. (Demo)
