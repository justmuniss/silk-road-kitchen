# Phase 6 Validation

## Behavior checks
- Complete and confirm an available booking without a pre-order. Verify its
  confirmation number, date, time, and party size, and that confirmation is
  successful without an order or kitchen handoff.
- Complete and confirm a booking with the 1 Plov and 2 Achichuk salad order.
  Verify booking details, order quantities, 81,000 UZS total, and
  `sentToKitchen` status.
- Verify unavailable bookings cannot be confirmed.
- Verify confirmation identifies the same booking as the selected booking.

## Check
Run `npx.cmd tsc --noEmit`.
