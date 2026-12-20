import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSavedBookings } from '../../data/bookingsStorage';
import type { ConfirmedBooking } from '../../data/confirmation';
import { formatPrice, MENU_ITEMS } from '../../data/menu';
import { getPreOrderTotal } from '../../data/preOrder';
import { saveBookingRecord } from '../../data/bookingsStorage';

function formatBookingDateTime(dateTime: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Tashkent',
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(dateTime));
}

export default function BookingsScreen() {
  const [bookings, setBookings] = useState<ConfirmedBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [cancellationError, setCancellationError] = useState('');
  const [savingCancellationId, setSavingCancellationId] = useState<string | null>(null);

  async function cancelBooking(booking: ConfirmedBooking) {
    if (booking.status !== 'confirmed' || savingCancellationId !== null) return;

    const cancelledBooking: ConfirmedBooking = { ...booking, status: 'cancelled' };
    setSavingCancellationId(booking.id);
    setCancellationError('');
    try {
      await saveBookingRecord(cancelledBooking);
      setBookings((currentBookings) =>
        currentBookings.map((current) => current.id === booking.id ? cancelledBooking : current),
      );
    } catch {
      setCancellationError('We could not cancel this booking on your device. Please try again.');
    } finally {
      setSavingCancellationId(null);
    }
  }

  useFocusEffect(
    useCallback(() => {
      let isScreenActive = true;
      setIsLoading(true);
      setLoadError('');

      getSavedBookings()
        .then((savedBookings) => {
          if (isScreenActive) setBookings(savedBookings);
        })
        .catch(() => {
          if (isScreenActive) setLoadError('We could not load your saved bookings. Please try again.');
        })
        .finally(() => {
          if (isScreenActive) setIsLoading(false);
        });

      return () => {
        isScreenActive = false;
      };
    }, []),
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>YOUR VISITS</Text>
        <Text style={styles.title}>My Bookings</Text>
        {cancellationError !== '' && (
          <View accessibilityLiveRegion="polite" style={styles.errorCard}>
            <Text style={styles.errorMessage}>{cancellationError}</Text>
          </View>
        )}

        {isLoading ? (
          <View style={styles.card}>
            <Text style={styles.message}>Loading your bookings…</Text>
          </View>
        ) : loadError ? (
          <View accessibilityLiveRegion="polite" style={styles.card}>
            <Text style={styles.cardTitle}>Bookings unavailable</Text>
            <Text style={styles.message}>{loadError}</Text>
          </View>
        ) : bookings.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>No saved bookings yet</Text>
            <Text style={styles.message}>Confirmed bookings will appear here.</Text>
          </View>
        ) : (
          bookings.map((booking) => (
            <View key={booking.id} style={styles.card}>
              <View style={styles.bookingHeader}>
                <Text style={styles.cardTitle}>{booking.customer.name}</Text>
                <Text style={[styles.status, booking.status === 'cancelled' && styles.cancelledStatus]}>
                  {booking.status}
                </Text>
              </View>
              <Text style={styles.dateTime}>{formatBookingDateTime(booking.dateTime)}</Text>
              <Text style={styles.message}>
                {booking.partySize} {booking.partySize === 1 ? 'guest' : 'guests'} · Table for {booking.table.capacity}
              </Text>
              <Text style={styles.confirmation}>Confirmation {booking.id}</Text>

              {booking.preOrder ? (
                <View style={styles.orderSection}>
                  <Text style={styles.orderTitle}>Pre-order</Text>
                  {booking.preOrder.items.map((line) => {
                    const menuItem = MENU_ITEMS.find((item) => item.id === line.menuItemId);
                    if (!menuItem) return null;
                    return (
                      <View key={line.menuItemId} style={styles.orderLine}>
                        <Text style={styles.message}>{menuItem.name} × {line.quantity}</Text>
                        <Text style={styles.message}>{formatPrice(menuItem.priceUZS * line.quantity)}</Text>
                      </View>
                    );
                  })}
                  <View style={styles.orderLine}>
                    <Text style={styles.orderTitle}>Order total</Text>
                    <Text style={styles.orderTitle}>{formatPrice(getPreOrderTotal(booking.preOrder.items))}</Text>
                  </View>
                  <Text style={styles.handoffStatus}>Kitchen handoff: {booking.preOrder.status}</Text>
                </View>
              ) : (
                <Text style={styles.message}>No pre-order</Text>
              )}
              {booking.status === 'confirmed' && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Cancel booking ${booking.id}`}
                  accessibilityState={{ disabled: savingCancellationId !== null }}
                  disabled={savingCancellationId !== null}
                  onPress={() => cancelBooking(booking)}
                  style={[styles.cancelButton, savingCancellationId !== null && styles.disabledButton]}>
                  <Text style={styles.cancelButtonText}>
                    {savingCancellationId === booking.id ? 'Cancelling…' : 'Cancel booking'}
                  </Text>
                </Pressable>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F7F1E5' },
  content: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 24, paddingBottom: 32, maxWidth: 720, width: '100%', alignSelf: 'center' },
  eyebrow: { color: '#8A714D', fontSize: 11, fontWeight: '700', letterSpacing: 1.8 },
  title: { color: '#183330', fontSize: 38, fontWeight: '700', marginTop: 8, marginBottom: 20 },
  card: { backgroundColor: '#FFFDF8', borderColor: '#E9E0D1', borderWidth: 1, borderRadius: 20, padding: 20, marginBottom: 13 },
  bookingHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  cardTitle: { color: '#183330', fontSize: 19, lineHeight: 26, fontWeight: '700', flexShrink: 1 },
  status: { color: '#315C3D', fontSize: 12, fontWeight: '700', textTransform: 'capitalize' },
  cancelledStatus: { color: '#9B4536' },
  dateTime: { color: '#183330', fontSize: 15, lineHeight: 22, fontWeight: '600', marginTop: 10 },
  message: { color: '#68756D', fontSize: 14, lineHeight: 21, marginTop: 5 },
  confirmation: { color: '#8A6330', fontSize: 12, fontWeight: '600', marginTop: 7 },
  orderSection: { borderTopWidth: 1, borderTopColor: '#E9E0D1', marginTop: 14, paddingTop: 10 },
  orderTitle: { color: '#183330', fontSize: 14, fontWeight: '700', marginTop: 5 },
  orderLine: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  handoffStatus: { color: '#315C3D', fontSize: 12, fontWeight: '700', marginTop: 9 },
  cancelButton: { minHeight: 46, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#C98779', borderRadius: 12, marginTop: 15, paddingHorizontal: 14 },
  cancelButtonText: { color: '#8E4033', fontSize: 14, fontWeight: '700' },
  disabledButton: { opacity: 0.5 },
  errorCard: { backgroundColor: '#F9E9E4', borderColor: '#E8C8BC', borderWidth: 1, borderRadius: 14, padding: 14, marginBottom: 12 },
  errorMessage: { color: '#8E4033', fontSize: 14, lineHeight: 20 },
});
