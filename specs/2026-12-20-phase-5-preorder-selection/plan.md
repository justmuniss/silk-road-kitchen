# Phase 5 Plan: Pre-order selection

## Goal
Let a guest optionally build a menu pre-order for the selected booking, review
its quantities and UZS total, and enforce the two-hour submission deadline.

## Scope
- Add menu dishes to the selected booking's optional pre-order.
- Change quantities and show names, individual prices, quantities, and total
  in UZS.
- Enforce the 2-hour deadline relative to the booking date/time.
- Support a booking with no pre-order and at most one pre-order per booking.
- Demonstrate 1 Plov and 2 Achichuk salads totaling 81,000 UZS.

## Out of scope
Booking availability, final confirmation, kitchen handoff, persistence,
cancellation, and changes to existing menu data or navigation.

## Dependencies and sequence
Depends on Phase 4 selected booking details and existing MenuItem data/prices.
Implement on its own branch after Phase 4 is complete and this phase approved.

## Design
Retain existing app styling and accessible mobile/web controls. Use existing
menu data; do not duplicate or alter dish descriptions or prices.
