import { useCallback, useMemo, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  BOOKING_TIMES,
  findAvailableTableConsideringBookings,
  getNextSevenBookingDates,
  PARTY_SIZES,
  toTashkentDateTime,
  type BookingRequest,
} from '../data/booking';
import { formatPrice, MENU_ITEMS } from '../data/menu';
import {
  getPreOrderDeadlineStatus,
  getPreOrderTotal,
  type PreOrderLine,
} from '../data/preOrder';
import {
  canConfirmBooking,
  createConfirmedBooking,
  type ConfirmedBooking,
} from '../data/confirmation';
import { getSavedBookings, saveConfirmedBooking } from '../data/bookingsStorage';

const colors = {
  cream: '#F7F1E5',
  ink: '#183330',
  muted: '#68756D',
  green: '#143A35',
  gold: '#D9AE68',
  card: '#FFFDF8',
  border: '#E9E0D1',
  success: '#E9F0E9',
  error: '#F9E9E4',
};

export default function BookingScreen() {
  const router = useRouter();
  const dates = useMemo(() => getNextSevenBookingDates(), []);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedTime, setSelectedTime] = useState('19:00');
  const [partySize, setPartySize] = useState(4);
  const [readyRequest, setReadyRequest] = useState<BookingRequest | null>(null);
  const [orderItems, setOrderItems] = useState<PreOrderLine[]>([]);
  const [orderMessage, setOrderMessage] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [continuedWithoutOrder, setContinuedWithoutOrder] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);
  const [isSavingBooking, setIsSavingBooking] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [savedBookings, setSavedBookings] = useState<ConfirmedBooking[]>([]);
  const [bookingsLoaded, setBookingsLoaded] = useState(false);
  const [bookingLoadError, setBookingLoadError] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let isScreenActive = true;
      setBookingsLoaded(false);
      setBookingLoadError(false);
      getSavedBookings()
        .then((bookings) => {
          if (isScreenActive) setSavedBookings(bookings);
        })
        .catch(() => {
          if (isScreenActive) setBookingLoadError(true);
        })
        .finally(() => {
          if (isScreenActive) setBookingsLoaded(true);
        });

      return () => {
        isScreenActive = false;
      };
    }, []),
  );

  const table = bookingsLoaded && !bookingLoadError
    ? findAvailableTableConsideringBookings(selectedDate, selectedTime, partySize, savedBookings)
    : undefined;
  const isSaturdayFourAtSeven =
    selectedDate.weekday === 6 && selectedTime === '19:00' && partySize === 4;
  const hasGuestDetails = name.trim().length > 0 && phone.trim().length > 0;
  const canContinue = Boolean(table && hasGuestDetails);
  const deadlineStatus = readyRequest
    ? getPreOrderDeadlineStatus(readyRequest.dateTime)
    : 'passed';
  const orderTotal = getPreOrderTotal(orderItems);

  function clearReadyState() {
    if (readyRequest) {
      setReadyRequest(null);
      setOrderItems([]);
      setOrderMessage('');
      setOrderSubmitted(false);
      setContinuedWithoutOrder(false);
    }
  }

  function continueBooking() {
    if (!table || !hasGuestDetails) return;

    setReadyRequest({
      customer: {
        id: `customer-${Date.now()}`,
        name: name.trim(),
        phone: phone.trim(),
      },
      table,
      dateTime: toTashkentDateTime(selectedDate.value, selectedTime),
      partySize,
    });
    setOrderItems([]);
    setOrderMessage('');
    setOrderSubmitted(false);
    setContinuedWithoutOrder(false);
  }

  function changeQuantity(menuItemId: string, change: number) {
    if (orderSubmitted || continuedWithoutOrder) return;
    setOrderItems((currentItems) => {
      const currentLine = currentItems.find((line) => line.menuItemId === menuItemId);
      const nextQuantity = (currentLine?.quantity ?? 0) + change;
      if (nextQuantity <= 0) {
        return currentItems.filter((line) => line.menuItemId !== menuItemId);
      }
      if (currentLine) {
        return currentItems.map((line) =>
          line.menuItemId === menuItemId ? { ...line, quantity: nextQuantity } : line,
        );
      }
      return [...currentItems, { menuItemId, quantity: nextQuantity }];
    });
    setOrderMessage('');
    setOrderSubmitted(false);
  }

  function submitPreOrder() {
    if (!readyRequest || orderItems.length === 0 || orderSubmitted || continuedWithoutOrder) return;
    if (getPreOrderDeadlineStatus(readyRequest.dateTime) === 'passed') {
      setOrderMessage('The pre-order deadline has passed. Pre-orders must be submitted at least two hours before your booking. You can continue without a pre-order.');
      return;
    }
    setOrderSubmitted(true);
    setOrderMessage('Your pre-order is ready with these booking details.');
  }

  function continueWithoutOrder() {
    setOrderItems([]);
    setOrderSubmitted(false);
    setContinuedWithoutOrder(true);
    setOrderMessage('You can continue with your booking without a pre-order.');
  }

  async function confirmBooking() {
    if (!readyRequest || (!orderSubmitted && !continuedWithoutOrder) || isSavingBooking) return;

    const availableTable = findAvailableTableConsideringBookings(
      selectedDate,
      selectedTime,
      partySize,
      savedBookings,
    );
    if (!availableTable || !canConfirmBooking(readyRequest, availableTable)) {
      setOrderMessage('This table is no longer available. Please choose another booking time.');
      setReadyRequest(null);
      return;
    }

    const confirmationNumber = `SRK-${Date.now().toString(36).toUpperCase()}`;
    const booking = createConfirmedBooking(
        { ...readyRequest, table: availableTable },
        orderSubmitted ? orderItems : [],
        confirmationNumber,
      );
    setIsSavingBooking(true);
    setSaveError('');
    try {
      await saveConfirmedBooking(booking);
      setConfirmedBooking(booking);
    } catch {
      setSaveError('We could not save your booking on this device. Please try again.');
    } finally {
      setIsSavingBooking(false);
    }
  }

  function useSuggestedTime() {
    setSelectedTime('20:00');
    clearReadyState();
  }

  if (confirmedBooking) {
    const bookingDateTime = new Date(confirmedBooking.dateTime);
    const displayDateTime = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Tashkent',
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(bookingDateTime);
    const confirmedLines = confirmedBooking.preOrder?.items ?? [];
    const confirmedTotal = getPreOrderTotal(confirmedLines);

    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
          <Text style={styles.title}>Booking confirmed</Text>
          <Text style={styles.intro}>Your table is reserved. Keep this confirmation number for your visit.</Text>
          <View accessibilityLiveRegion="polite" style={styles.confirmationCard}>
            <Text style={styles.confirmationLabel}>CONFIRMATION NUMBER</Text>
            <Text style={styles.confirmationNumber}>{confirmedBooking.id}</Text>
            <View style={styles.confirmationDivider} />
            <Text style={styles.confirmationDetail}>{displayDateTime}</Text>
            <Text style={styles.confirmationDetail}>
              {confirmedBooking.partySize} {confirmedBooking.partySize === 1 ? 'guest' : 'guests'}
            </Text>
            {confirmedLines.length > 0 && (
              <View style={styles.confirmationOrder}>
                <Text style={styles.confirmationSectionTitle}>Pre-order</Text>
                {confirmedLines.map((line) => {
                  const item = MENU_ITEMS.find((menuItem) => menuItem.id === line.menuItemId);
                  if (!item) return null;
                  return (
                    <View key={line.menuItemId} style={styles.confirmationLine}>
                      <Text style={styles.confirmationDetail}>{item.name} × {line.quantity}</Text>
                      <Text style={styles.confirmationDetail}>{formatPrice(item.priceUZS * line.quantity)}</Text>
                    </View>
                  );
                })}
                <View style={styles.confirmationLine}>
                  <Text style={styles.confirmationSectionTitle}>Total</Text>
                  <Text style={styles.confirmationSectionTitle}>{formatPrice(confirmedTotal)}</Text>
                </View>
                <Text style={styles.kitchenStatus}>Pre-order sent to kitchen</Text>
                <Text style={styles.kitchenStatusCode}>Handoff status: {confirmedBooking.preOrder?.status}</Text>
              </View>
            )}
            {!confirmedBooking.preOrder && (
              <View style={styles.confirmationOrder}>
                <Text style={styles.confirmationSectionTitle}>No pre-order</Text>
                <Text style={styles.confirmationDetail}>Order total: {formatPrice(0)}</Text>
                <Text style={styles.confirmationDetail}>No kitchen handoff is needed.</Text>
              </View>
            )}
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/')}
            style={styles.continueButton}>
            <Text style={styles.continueText}>Back to Home</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to Home"
          onPress={() => router.back()}
          style={styles.backButton}>
          <Text style={styles.backText}>‹  Home</Text>
        </Pressable>

        <Text style={styles.eyebrow}>PLAN YOUR VISIT</Text>
        <Text style={styles.title}>Book a table</Text>
        <Text style={styles.intro}>Choose a day and time, then tell us who to expect.</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your details</Text>
          <Text style={styles.fieldLabel}>Guest name</Text>
          <TextInput
            accessibilityLabel="Guest name"
            autoComplete="name"
            autoCapitalize="words"
            onChangeText={(value) => {
              setName(value);
              clearReadyState();
            }}
            placeholder="Enter your name"
            placeholderTextColor="#87928A"
            returnKeyType="next"
            style={styles.input}
            value={name}
          />
          <Text style={[styles.fieldLabel, styles.phoneLabel]}>Phone number</Text>
          <TextInput
            accessibilityLabel="Phone number"
            autoComplete="tel"
            keyboardType="phone-pad"
            onChangeText={(value) => {
              setPhone(value);
              clearReadyState();
            }}
            placeholder="Enter your phone number"
            placeholderTextColor="#87928A"
            style={styles.input}
            value={phone}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose a date</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.choiceRow}>
            {dates.map((date) => {
              const selected = date.value === selectedDate.value;
              return (
                <Pressable
                  key={date.value}
                  accessibilityRole="button"
                  accessibilityLabel={date.label}
                  accessibilityState={{ selected }}
                  onPress={() => {
                    setSelectedDate(date);
                    clearReadyState();
                  }}
                  style={[styles.dateChoice, selected && styles.choiceSelected]}>
                  <Text style={[styles.dateChoiceText, selected && styles.choiceSelectedText]}>{date.label}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose a time</Text>
          <View style={styles.wrapRow}>
            {BOOKING_TIMES.map((time) => {
              const selected = time === selectedTime;
              return (
                <Pressable
                  key={time}
                  accessibilityRole="button"
                  accessibilityLabel={time}
                  accessibilityState={{ selected }}
                  onPress={() => {
                    setSelectedTime(time);
                    clearReadyState();
                  }}
                  style={[styles.timeChoice, selected && styles.choiceSelected]}>
                  <Text style={[styles.timeChoiceText, selected && styles.choiceSelectedText]}>{time}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Number of guests</Text>
          <View style={styles.wrapRow}>
            {PARTY_SIZES.map((size) => {
              const selected = size === partySize;
              return (
                <Pressable
                  key={size}
                  accessibilityRole="button"
                  accessibilityLabel={`${size} ${size === 1 ? 'guest' : 'guests'}`}
                  accessibilityState={{ selected }}
                  onPress={() => {
                    setPartySize(size);
                    clearReadyState();
                  }}
                  style={[styles.guestChoice, selected && styles.choiceSelected]}>
                  <Text style={[styles.timeChoiceText, selected && styles.choiceSelectedText]}>{size}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          accessibilityLiveRegion="polite"
          style={[styles.availabilityCard, table ? styles.availableCard : styles.unavailableCard]}>
          <Text style={styles.availabilityTitle}>
            {table ? 'Table available' : 'No table available'}
          </Text>
          <Text style={styles.availabilityText}>
            {!bookingsLoaded
              ? 'Checking saved bookings for this time…'
              : bookingLoadError
                ? 'We could not check saved bookings. Please try again.'
                : table
              ? `A table for up to ${table.capacity} guests is available for ${selectedDate.label} at ${selectedTime}.`
              : 'We could not find a suitable table for this date and time.'}
          </Text>
          {isSaturdayFourAtSeven && (
            <Pressable
              accessibilityRole="button"
              onPress={useSuggestedTime}
              style={styles.suggestionButton}>
              <Text style={styles.suggestionText}>Try 20:00 instead</Text>
            </Pressable>
          )}
        </View>

        {!hasGuestDetails && (
          <Text style={styles.helperText}>Enter your name and phone number to continue.</Text>
        )}

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !canContinue }}
          disabled={!canContinue}
          onPress={continueBooking}
          style={({ pressed }) => [styles.continueButton, !canContinue && styles.disabledButton, pressed && canContinue && styles.pressed]}>
          <Text style={styles.continueText}>Continue</Text>
          <Text style={styles.continueArrow}>→</Text>
        </Pressable>

        {readyRequest && (
          <View accessibilityLiveRegion="polite" style={styles.readyCard}>
            <Text style={styles.readyTitle}>Your booking details are ready</Text>
            <Text style={styles.readyText}>
              {readyRequest.customer.name} · {readyRequest.partySize}{' '}
              {readyRequest.partySize === 1 ? 'guest' : 'guests'} · {selectedDate.label} at {selectedTime}
            </Text>
            <Text style={styles.readyNote}>
              Choose an optional pre-order below. Booking confirmation will be part of a later step.
            </Text>
            <View style={styles.orderSection}>
              <Text style={styles.orderTitle}>Optional pre-order</Text>
              <Text style={styles.orderHint}>
                {deadlineStatus === 'open'
                  ? 'Submit at least two hours before your booking. Exactly two hours is allowed.'
                  : 'The two-hour pre-order deadline has passed. You can still continue without an order.'}
              </Text>
              {MENU_ITEMS.map((item) => {
                const line = orderItems.find((orderLine) => orderLine.menuItemId === item.id);
                const quantity = line?.quantity ?? 0;
                return (
                  <View key={item.id} style={styles.orderRow}>
                    <View style={styles.orderItemCopy}>
                      <Text style={styles.orderItemName}>{item.name}</Text>
                      <Text style={styles.orderItemPrice}>{formatPrice(item.priceUZS)} each</Text>
                      {quantity > 0 && (
                        <Text style={styles.orderSubtotal}>
                          {quantity} × {formatPrice(item.priceUZS)} = {formatPrice(quantity * item.priceUZS)}
                        </Text>
                      )}
                    </View>
                    <View style={styles.quantityControls}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Remove one ${item.name}`}
                        onPress={() => changeQuantity(item.id, -1)}
                        style={styles.quantityButton}>
                        <Text style={styles.quantityButtonText}>−</Text>
                      </Pressable>
                      <Text accessibilityLabel={`${quantity} ordered`} style={styles.quantityValue}>{quantity}</Text>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Add one ${item.name}`}
                        onPress={() => changeQuantity(item.id, 1)}
                        style={styles.quantityButton}>
                        <Text style={styles.quantityButtonText}>+</Text>
                      </Pressable>
                    </View>
                  </View>
                );
              })}
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Order total</Text>
                <Text style={styles.totalPrice}>{formatPrice(orderTotal)}</Text>
              </View>
              {orderMessage !== '' && (
                <Text accessibilityLiveRegion="polite" style={styles.orderMessage}>{orderMessage}</Text>
              )}
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: deadlineStatus === 'passed' || orderItems.length === 0 || orderSubmitted || continuedWithoutOrder }}
                disabled={deadlineStatus === 'passed' || orderItems.length === 0 || orderSubmitted || continuedWithoutOrder}
                onPress={submitPreOrder}
                style={[styles.submitOrderButton, (deadlineStatus === 'passed' || orderItems.length === 0 || orderSubmitted || continuedWithoutOrder) && styles.disabledButton]}>
                <Text style={styles.continueText}>{orderSubmitted ? 'Pre-order submitted' : 'Submit pre-order'}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: orderSubmitted || continuedWithoutOrder }}
                disabled={orderSubmitted || continuedWithoutOrder}
                onPress={continueWithoutOrder}
                style={[styles.withoutOrderButton, (orderSubmitted || continuedWithoutOrder) && styles.disabledButton]}>
                <Text style={styles.withoutOrderText}>Continue without a pre-order</Text>
              </Pressable>
              {(orderSubmitted || continuedWithoutOrder) && (
                <>
                  {saveError !== '' && <Text accessibilityLiveRegion="polite" style={styles.orderMessage}>{saveError}</Text>}
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ disabled: isSavingBooking }}
                    disabled={isSavingBooking}
                    onPress={confirmBooking}
                    style={[styles.confirmBookingButton, isSavingBooking && styles.disabledButton]}>
                    <Text style={styles.continueText}>{isSavingBooking ? 'Saving booking…' : 'Confirm booking'}</Text>
                  </Pressable>
                </>
              )}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.cream },
  scrollContent: { paddingHorizontal: 22, paddingTop: 12, paddingBottom: 36, maxWidth: 720, width: '100%', alignSelf: 'center' },
  backButton: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', paddingRight: 16 },
  backText: { color: colors.green, fontSize: 15, fontWeight: '700' },
  eyebrow: { color: '#8A714D', fontSize: 11, fontWeight: '700', letterSpacing: 1.8, marginTop: 12 },
  title: { color: colors.ink, fontSize: 36, fontWeight: '700', marginTop: 5 },
  intro: { color: colors.muted, fontSize: 15, lineHeight: 22, marginTop: 7 },
  section: { marginTop: 23 },
  sectionTitle: { color: colors.ink, fontSize: 18, fontWeight: '700', marginBottom: 11 },
  fieldLabel: { color: colors.ink, fontSize: 14, fontWeight: '600', marginBottom: 7 },
  phoneLabel: { marginTop: 13 },
  input: { minHeight: 52, borderRadius: 13, borderWidth: 1, borderColor: '#D9CEBD', backgroundColor: colors.card, paddingHorizontal: 14, color: colors.ink, fontSize: 16 },
  choiceRow: { gap: 8, paddingRight: 8 },
  wrapRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  dateChoice: { minHeight: 48, justifyContent: 'center', alignItems: 'center', borderRadius: 12, borderWidth: 1, borderColor: '#D9CEBD', backgroundColor: colors.card, paddingHorizontal: 12 },
  dateChoiceText: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  timeChoice: { minWidth: 72, minHeight: 46, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: '#D9CEBD', backgroundColor: colors.card, paddingHorizontal: 10 },
  guestChoice: { width: 52, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 12, borderWidth: 1, borderColor: '#D9CEBD', backgroundColor: colors.card },
  choiceSelected: { borderColor: colors.green, backgroundColor: colors.green },
  choiceSelectedText: { color: colors.cream },
  timeChoiceText: { color: colors.ink, fontSize: 14, fontWeight: '700' },
  availabilityCard: { marginTop: 24, padding: 17, borderRadius: 16, borderWidth: 1 },
  availableCard: { backgroundColor: colors.success, borderColor: '#D2DED2' },
  unavailableCard: { backgroundColor: colors.error, borderColor: '#E8C8BC' },
  availabilityTitle: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  availabilityText: { color: colors.muted, fontSize: 14, lineHeight: 20, marginTop: 5 },
  suggestionButton: { minHeight: 44, alignSelf: 'flex-start', justifyContent: 'center', marginTop: 5, paddingHorizontal: 2 },
  suggestionText: { color: colors.green, fontSize: 14, fontWeight: '700', textDecorationLine: 'underline' },
  helperText: { color: colors.muted, fontSize: 13, marginTop: 13 },
  continueButton: { minHeight: 58, marginTop: 17, paddingHorizontal: 20, borderRadius: 15, backgroundColor: colors.green, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  disabledButton: { opacity: 0.45 },
  pressed: { opacity: 0.8 },
  continueText: { color: colors.cream, fontSize: 16, fontWeight: '700' },
  continueArrow: { color: colors.gold, fontSize: 24 },
  readyCard: { marginTop: 15, backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 15, padding: 17 },
  readyTitle: { color: colors.green, fontSize: 16, fontWeight: '700' },
  readyText: { color: colors.ink, fontSize: 14, lineHeight: 20, marginTop: 6 },
  readyNote: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 6 },
  orderSection: { marginTop: 20 },
  orderTitle: { color: colors.ink, fontSize: 19, fontWeight: '700' },
  orderHint: { color: colors.muted, fontSize: 13, lineHeight: 19, marginTop: 5, marginBottom: 10 },
  orderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderTopWidth: 1, borderTopColor: colors.border, gap: 8 },
  orderItemCopy: { flex: 1 },
  orderItemName: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  orderItemPrice: { color: colors.muted, fontSize: 13, marginTop: 3 },
  orderSubtotal: { color: '#8A6330', fontSize: 13, fontWeight: '600', marginTop: 3 },
  quantityControls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  quantityButton: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#E9F0E9', alignItems: 'center', justifyContent: 'center' },
  quantityButtonText: { color: colors.green, fontSize: 22, fontWeight: '700' },
  quantityValue: { color: colors.ink, fontSize: 15, fontWeight: '700', minWidth: 20, textAlign: 'center' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 13, marginTop: 4 },
  totalLabel: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  totalPrice: { color: colors.green, fontSize: 16, fontWeight: '700' },
  orderMessage: { color: colors.green, fontSize: 13, lineHeight: 19, marginTop: 10 },
  submitOrderButton: { minHeight: 52, marginTop: 14, paddingHorizontal: 16, borderRadius: 14, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  withoutOrderButton: { minHeight: 48, marginTop: 8, alignItems: 'center', justifyContent: 'center' },
  withoutOrderText: { color: colors.green, fontSize: 14, fontWeight: '700', textDecorationLine: 'underline' },
  confirmationCard: { marginTop: 20, padding: 20, backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: 18 },
  confirmationLabel: { color: colors.muted, fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  confirmationNumber: { color: colors.green, fontSize: 24, fontWeight: '700', marginTop: 5 },
  confirmationDivider: { height: 1, backgroundColor: colors.border, marginVertical: 16 },
  confirmationDetail: { color: colors.ink, fontSize: 15, lineHeight: 22, marginTop: 4 },
  confirmationOrder: { marginTop: 18, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.border },
  confirmationSectionTitle: { color: colors.ink, fontSize: 15, fontWeight: '700', marginTop: 7 },
  confirmationLine: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginTop: 7 },
  kitchenStatus: { color: colors.green, fontSize: 14, fontWeight: '700', marginTop: 14 },
  kitchenStatusCode: { color: colors.muted, fontSize: 12, marginTop: 3 },
  confirmBookingButton: { minHeight: 52, marginTop: 14, paddingHorizontal: 16, borderRadius: 14, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
});
