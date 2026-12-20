# Phase 1 Plan: Guest App Shell and Home

## Goal
Replace the Expo template landing screen with a simple guest-facing Silk Road
Kitchen app shell. Guests can reach Home, Menu, and My Bookings, and use the
Home screen buttons to continue to booking or menu browsing.

## Scope
- Add a tab bar with Home, Menu, and My Bookings.
- Make Home the initial screen.
- Show the restaurant name, `Silk Road Kitchen`.
- Show opening hours as `10:00 AM - 10:00 PM` (placeholder; can be changed
  later).
- Add a `Book a table` button that navigates to the booking section.
- Add a `View menu` button that navigates to the Menu tab.
- Keep the screen simple and readable, with accessible text and touch-target
  sizes and a modern Silk Road / Uzbek-inspired appearance.

## Implementation notes
- Use the existing Expo Router setup and React Native `StyleSheet` styling.
- Do not add dependencies for this phase.
- Menu, booking, and My Bookings may be simple placeholder screens or routes in
  this phase; their full features belong to later roadmap phases.
- No design photos or UML diagrams are available yet. Check them against this
  phase if they are added before implementation.

## Out of scope
- Menu content and dish detail behavior.
- Booking date, time, and party-size selection.
- Pre-order, confirmation, and saved booking behavior.
- Any staff or manager dashboard.
