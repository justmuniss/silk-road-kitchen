# Phase 4 Requirements: Booking details and mock availability

1. The booking form asks for guest name and phone and uses them for `Customer`.
2. A guest can select any of the next 7 calendar days, including today, using
   Tashkent local dates.
3. Available time choices are hourly from 10:00 through 20:00 inclusive.
4. Party size choices are integers from 1 through 6.
5. Mock tables have capacities 2, 4, and 6. A table is suitable when its
   capacity is at least the requested party size.
6. Friday at 19:00 for 4 guests is available.
7. Saturday at 19:00 for 4 guests is unavailable; the interface suggests
   Saturday at 20:00 as an alternative.
8. Availability is deterministic for repeatable checks. Other slots follow
   mock capacity and availability rules; no live service is required.
9. The interface displays a clear available or unavailable status. The guest
   can continue only when a suitable table is available.
10. Preserve existing navigation, menu photos, prices, descriptions, and other
    working features.
