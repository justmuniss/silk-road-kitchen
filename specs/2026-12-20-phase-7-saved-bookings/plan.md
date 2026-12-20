# Phase 7 Plan: Save and view bookings

## Goal
Persist confirmed bookings locally and show their details on My Bookings.

## Scope
- Save confirmed booking/customer/table and optional pre-order data using
  AsyncStorage.
- Load saved bookings in My Bookings and show date, time, party size, status,
  and pre-order summary when present.
- Keep booking and optional order relationships intact after app restart.

## Out of scope
Cloud sync, user accounts, payment, and cancellation (Phase 8).

## Dependencies and sequence
Depends on Phase 6 confirmation. AsyncStorage is specified in tech-stack.md.
Implement on its own branch after preceding phases are complete and this phase
approved.

## Design
Preserve the existing My Bookings tab and app style; make saved details usable
on mobile and web.
