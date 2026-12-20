# Phase 6 Requirements: Booking confirmation and kitchen handoff

1. Submit and confirm only a booking that has passed Phase 4 availability.
2. A confirmation number identifies the booking.
3. Confirmation displays confirmation number, date, time, party size, and
   ordered dish names and quantities when a pre-order exists.
4. The confirmation displays the total in UZS. A booking without pre-order has
   no order lines and a zero order total.
5. A pre-order remains associated with its booking and at most one exists per
   booking.
6. Simulate sending a confirmed pre-order to the kitchen and show its
   `sentToKitchen` handoff status. No external kitchen service is contacted.
7. A booking without a pre-order confirms successfully without kitchen handoff.
8. Preserve all existing menu data, photos, prices, descriptions, and
   navigation.
