# Roadmap

Build one phase at a time, on its own git branch. Before coding a phase, create
its `specs/YYYY-MM-DD-feature-name/plan.md`, `requirements.md`, and
`validation.md`, then get approval for those files. The wireframes and UML
diagrams are not available yet; once added under `docs/`, check the relevant
phase against them before implementation.

Each phase below is a small, reviewable slice. Its validation describes the
expected behavior; its checks describe how to verify the slice. Run
`npx tsc --noEmit` before considering a phase complete.

## Phase 1 — Guest app shell and home
- [ ] Replace the Expo template screen with the Silk Road Kitchen app shell.
- [ ] Add tabs for Home, Menu, and My Bookings.
- [ ] Show the restaurant name, opening hours, and entry buttons for booking
      and menu browsing.
- **Validation:** Home is the initial screen, the three tabs are reachable, and
  the two entry buttons lead to the matching app sections.
- **Checks:** Open the app and tap each tab and home button; run
  `npx tsc --noEmit`.

## Phase 2 — Menu list
- [ ] Add fixed TypeScript mock menu data using `MenuItem`.
- [ ] Show menu items grouped by category with photo, name, and UZS price.
- **Validation:** Each mock item appears in its category with a readable name
  and price, and an unavailable item is clearly identified if included.
- **Checks:** Open Menu and inspect each category and item; run
  `npx tsc --noEmit`.

## Phase 3 — Dish details
- [ ] Open a dish detail view from the menu.
- [ ] Show the selected dish photo, name, description, and UZS price.
- [ ] Provide a clear way back to the menu.
- **Validation:** The detail view matches the item selected, and returning
  restores access to the menu.
- **Checks:** Open details for multiple dishes, verify their content, and
  return to Menu; run `npx tsc --noEmit`.

## Phase 4 — Booking details and mock availability
- [ ] Collect guest name and phone for the Customer model.
- [ ] Offer dates in the next 7 calendar days, starting today in Tashkent time,
      and hourly slots from 10:00 through 20:00.
- [ ] Let the guest choose a party size from 1 to 6.
- [ ] Check choices against fixed mock tables of capacities 2, 4, and 6.
- [ ] Friday at 19:00 for 4 guests is available. Saturday at 19:00 for 4 is
      unavailable, with 20:00 suggested as an alternative.
- **Validation:** A suitable available choice can continue. An unavailable
  choice is clearly identified and suggests another time when specified.
- **Checks:** Try Friday 19:00 for 4, Saturday 19:00 for 4 and the 20:00
  suggestion, plus party sizes that fit and do not fit; run `npx tsc --noEmit`.

## Phase 5 — Pre-order selection
- [ ] Let the guest add menu items and change quantities for the selected
      booking.
- [ ] Show dish names, quantities, individual prices, and total in UZS.
- [ ] Enforce submission at least 2 hours before booking time and explain
      clearly when the deadline has passed.
- [ ] Allow a booking without a pre-order; associate at most one pre-order
      with a booking.
- [ ] Required example: 1 Plov and 2 Achichuk salads total 81,000 UZS.
- **Validation:** The guest can review and change quantities before
  confirmation; too-late bookings cannot submit a pre-order and receive a clear
  explanation. No pre-order can exist without its booking.
- **Checks:** Add multiple dishes, change quantities, verify the example total,
  inspect the summary, and test before, at, and after the 2-hour boundary; run
  `npx tsc --noEmit`.

## Phase 6 — Booking confirmation and kitchen handoff
- [ ] Confirm a valid booking with its selected table and optional pre-order.
- [ ] Show a confirmation number, date, time, number of guests, ordered dishes
      and quantities, and total price.
- [ ] Simulate sending pre-order details to the kitchen and show handoff status.
- **Validation:** Confirmation appears only after a valid available booking is
  submitted. A pre-order is linked to that booking and shows simulated kitchen
  handoff status; a booking without an order also confirms correctly.
- **Checks:** Confirm bookings with and without a pre-order and inspect all
  confirmation fields and handoff status; run `npx tsc --noEmit`.

## Phase 7 — Save and view bookings
- [ ] Save confirmed bookings locally with AsyncStorage.
- [ ] Show saved bookings on My Bookings, including date, time, party size,
      status, and pre-order details when present.
- **Validation:** A confirmed booking remains visible after leaving and
  reopening the app; each booking shows its own order details.
- **Checks:** Create a booking, navigate away, restart the app, and inspect My
  Bookings; run `npx tsc --noEmit`.

## Phase 8 — Cancel a booking
- [ ] Let the guest cancel a confirmed booking from My Bookings.
- [ ] Preserve the cancelled booking in history and release its mock slot.
- **Validation:** A cancelled booking is no longer presented as active and
  stays cancelled after the app is reopened.
- **Checks:** Cancel a saved booking, revisit My Bookings, restart the app, and
  verify its status and that its mock slot is available; run
  `npx tsc --noEmit`.

Later (not planned yet): online payment, live table availability, booking
modifications, push notifications, reviews, loyalty points, and staff or
manager dashboards.
