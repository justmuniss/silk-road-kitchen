# Phase 8 Plan: Cancel a booking

## Goal
Allow cancellation of a confirmed saved booking and preserve the cancelled
record as booking history.

## Scope
- Add a cancellation action for confirmed bookings on My Bookings.
- Persist the cancelled status locally.
- Keep cancelled bookings visible as history, clearly distinguished from active
  bookings.
- Release the cancelled booking's mock table slot.

## Out of scope
Deleting booking history, cancellation of already-cancelled records, payment
refunds, and live inventory updates.

## Dependencies and sequence
Depends on Phase 7 local persistence and saved booking display. Implement on
its own branch after preceding phases are complete and this phase approved.

## Design
Keep the existing Silk Road Kitchen presentation and My Bookings navigation.
Use an accessible cancellation control and clear cancelled status.
