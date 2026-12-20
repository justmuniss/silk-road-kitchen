# Phase 4 Plan: Booking details and mock availability

## Goal
Collect customer details and a requested booking date, time, and party size;
evaluate the request against deterministic mock table availability.

## Scope
- Add a booking form with guest name and phone, date, time, and party size.
- Offer the next 7 calendar days starting today in Tashkent time.
- Offer hourly slots from 10:00 through 20:00 and party sizes 1 through 6.
- Model mock tables with capacities 2, 4, and 6 and select a suitable table.
- Make Friday 19:00 for 4 available; make Saturday 19:00 for 4 unavailable
  and suggest 20:00.
- Provide a clear available/unavailable result and allow continuation only for
  an available suitable table.

## Out of scope
Pre-order selection, confirmation, persistence, cancellation, live inventory,
and changes to existing menu data, prices, descriptions, photos, or navigation.

## Dependencies and sequence
Use the existing Expo Router, TypeScript, Customer, Table, and Booking model
definitions. Implement Phase 4 on its own branch after approval; later phases
consume its selected customer, table, and booking slot.

## Design
Keep the existing Silk Road Kitchen style and responsive mobile/web layout.
Use accessible labels and large controls. No new library is planned.
