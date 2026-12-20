# Phase 8 Requirements: Cancel a booking

1. A confirmed booking can be cancelled from My Bookings.
2. Cancellation updates its status to `cancelled` and persists locally.
3. A cancelled booking remains visible as history and is not presented as
   active; its date, time, party size, and any order summary remain readable.
4. A cancelled booking remains cancelled after app restart.
5. Cancellation releases the associated mock table slot for a future
   availability check.
6. Repeated cancellation does not create duplicate records or reactivate a
   booking.
7. Preserve existing navigation, menu data, prices, descriptions, and photos.
