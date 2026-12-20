import type { BookingRequest, Table } from './booking';
import type { PreOrderLine } from './preOrder';

export type ConfirmedPreOrder = {
  id: string;
  bookingId: string;
  items: PreOrderLine[];
  status: 'sentToKitchen';
};

export type ConfirmedBooking = BookingRequest & {
  id: string;
  status: 'confirmed' | 'cancelled';
  preOrder?: ConfirmedPreOrder;
};

export function canConfirmBooking(
  request: BookingRequest,
  availableTable: Table | undefined,
): boolean {
  return Boolean(
    availableTable &&
      availableTable.id === request.table.id &&
      availableTable.capacity >= request.partySize,
  );
}

export function createConfirmedBooking(
  request: BookingRequest,
  orderLines: PreOrderLine[],
  confirmationNumber: string,
): ConfirmedBooking {
  const booking: ConfirmedBooking = {
    ...request,
    id: confirmationNumber,
    status: 'confirmed',
  };
  const items = orderLines.filter((line) => line.quantity > 0);

  if (items.length > 0) {
    booking.preOrder = {
      id: `preorder-${confirmationNumber}`,
      bookingId: booking.id,
      items,
      status: 'sentToKitchen',
    };
  }

  return booking;
}
