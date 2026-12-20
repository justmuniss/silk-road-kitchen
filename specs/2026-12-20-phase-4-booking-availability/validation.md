# Phase 4 Validation

## Behavior checks
- Enter a guest name and phone; select a date in the 7-day window, time, and
  party size. Verify the chosen values and customer details are retained.
- Select Friday 19:00 for 4 guests. Verify available status and that Continue
  is enabled.
- Select Saturday 19:00 for 4 guests. Verify unavailable status and suggestion
  for Saturday 20:00. Verify Continue is unavailable until a suitable slot is
  selected.
- Exercise party sizes 1, 2, 3, 4, 5, and 6 against capacities 2, 4, and 6.
- Verify date choices and hourly slots 10:00 and 20:00 are included and no
  offered time falls outside the range.
- Verify Home, Menu, My Bookings navigation and the seven local dish images
  remain intact.

## Check
Run `npx.cmd tsc --noEmit`.
