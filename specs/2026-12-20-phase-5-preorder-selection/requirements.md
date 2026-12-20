# Phase 5 Requirements: Pre-order selection

1. A pre-order can only be created in the context of an existing booking.
2. A booking may have no pre-order or at most one pre-order.
3. The guest can add dishes from the existing menu and adjust each quantity.
4. The order summary shows dish name, quantity, individual unit price, and
   calculated total in UZS. Prices come from the existing menu data.
5. Total equals the sum of each item's unit price multiplied by its quantity.
6. The required example is 1 Plov plus 2 Achichuk salads, totaling 81,000 UZS.
7. A pre-order may be submitted only when submission time is at least 2 hours
   before the selected booking time. Exactly 2 hours before is allowed.
8. When the deadline has passed, explain that the pre-order deadline has
   passed; do not submit it. The guest may still continue with the booking
   without a pre-order.
9. Preserve existing menu names, descriptions, categories, prices, images, and
   navigation.
