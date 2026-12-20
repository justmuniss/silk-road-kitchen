# Phase 5 Validation

## Behavior checks
- Start with a valid Phase 4 booking and add 1 Plov and 2 Achichuk salads.
- Verify each row shows its name, quantity, and unit price; verify total is
  81,000 UZS.
- Change quantities and verify the total recalculates correctly; remove an
  item by setting its quantity to zero.
- Verify the order is optional and cannot be created without a booking.
- Verify a booking can have at most one pre-order.
- Test submission more than 2 hours before, exactly 2 hours before, and less
  than 2 hours before booking. The first two are allowed; the last shows a
  clear deadline message and offers booking continuation without an order.
- Confirm all existing menu data and navigation remain unchanged.

## Check
Run `npx.cmd tsc --noEmit`.
