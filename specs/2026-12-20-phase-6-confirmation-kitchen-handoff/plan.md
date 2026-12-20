# Phase 6 Plan: Booking confirmation and kitchen handoff

## Goal
Submit a valid booking, optionally with its pre-order, then present a clear
confirmation and simulated kitchen handoff status.

## Scope
- Create confirmation only for a valid available booking.
- Show confirmation number, date, time, guest count, order lines and quantities,
  and total price.
- Allow confirmation with or without a pre-order.
- Simulate sending submitted pre-order details to the kitchen and display its
  handoff status.

## Out of scope
Real kitchen integration, payment, live booking service, and booking changes.

## Dependencies and sequence
Depends on Phase 4 booking data and Phase 5 optional pre-order. Implement on its
own branch after preceding phases are complete and this phase approved.

## Design
Use the current Silk Road Kitchen style and responsive layouts. Keep
confirmation details readable and provide clear navigation onward.
