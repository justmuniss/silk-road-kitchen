export type Customer = {
  id: string;
  name: string;
  phone: string;
};

export type Table = {
  id: string;
  capacity: number;
};

export type BookingRequest = {
  customer: Customer;
  table: Table;
  dateTime: string;
  partySize: number;
};

export const MOCK_TABLES: Table[] = [
  { id: 'table-2', capacity: 2 },
  { id: 'table-4', capacity: 4 },
  { id: 'table-6', capacity: 6 },
];

export const BOOKING_TIMES = Array.from({ length: 11 }, (_, index) => {
  return `${String(index + 10).padStart(2, '0')}:00`;
});

export const PARTY_SIZES = [1, 2, 3, 4, 5, 6];

export type BookingDateOption = {
  value: string;
  label: string;
  weekday: number;
};

export type BookingSlotReservation = {
  dateTime: string;
  table: Table;
  status: 'confirmed' | 'cancelled';
};

function getTashkentDateParts(date: Date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tashkent',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day),
  };
}

export function getNextSevenBookingDates(now = new Date()): BookingDateOption[] {
  const today = getTashkentDateParts(now);
  const start = new Date(Date.UTC(today.year, today.month - 1, today.day));

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    const value = date.toISOString().slice(0, 10);
    const weekday = date.getUTCDay();
    const label = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    }).format(date);

    return { value, label, weekday };
  });
}

export function findAvailableTable(
  date: BookingDateOption,
  time: string,
  partySize: number,
): Table | undefined {
  const isUnavailableSaturday = date.weekday === 6 && time === '19:00' && partySize === 4;
  if (isUnavailableSaturday) return undefined;

  return MOCK_TABLES.find((table) => table.capacity >= partySize);
}

export function findAvailableTableConsideringBookings(
  date: BookingDateOption,
  time: string,
  partySize: number,
  bookings: BookingSlotReservation[],
): Table | undefined {
  if (!findAvailableTable(date, time, partySize)) return undefined;

  const requestedDateTime = toTashkentDateTime(date.value, time);
  const reservedTableIds = bookings
    .filter((booking) => booking.status === 'confirmed' && booking.dateTime === requestedDateTime)
    .map((booking) => booking.table.id);

  return MOCK_TABLES.find(
    (table) => table.capacity >= partySize && !reservedTableIds.includes(table.id),
  );
}

export function toTashkentDateTime(date: string, time: string): string {
  return `${date}T${time}:00+05:00`;
}
