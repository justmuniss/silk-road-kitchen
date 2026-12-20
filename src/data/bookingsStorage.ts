import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ConfirmedBooking } from './confirmation';

const BOOKINGS_STORAGE_KEY = 'silk-road-kitchen.bookings.v1';

function isConfirmedBooking(value: unknown): value is ConfirmedBooking {
  if (!value || typeof value !== 'object') return false;
  const booking = value as Partial<ConfirmedBooking>;
  return (
    typeof booking.id === 'string' &&
    (booking.status === 'confirmed' || booking.status === 'cancelled') &&
    typeof booking.dateTime === 'string' &&
    typeof booking.partySize === 'number' &&
    Boolean(booking.customer) &&
    Boolean(booking.table)
  );
}

export async function getSavedBookings(): Promise<ConfirmedBooking[]> {
  const storedValue = await AsyncStorage.getItem(BOOKINGS_STORAGE_KEY);
  if (!storedValue) return [];

  const parsedValue: unknown = JSON.parse(storedValue);
  if (!Array.isArray(parsedValue)) return [];

  return parsedValue.filter(isConfirmedBooking);
}

export async function saveBookingRecord(booking: ConfirmedBooking): Promise<void> {
  const savedBookings = await getSavedBookings();
  const updatedBookings = [booking, ...savedBookings.filter((saved) => saved.id !== booking.id)];
  await AsyncStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updatedBookings));
}

export async function saveConfirmedBooking(booking: ConfirmedBooking): Promise<void> {
  await saveBookingRecord(booking);
}
