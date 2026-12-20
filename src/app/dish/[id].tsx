import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatPrice, MENU_ITEMS } from '../../data/menu';
import { MENU_IMAGES } from '../../data/menuImages';

const colors = {
  cream: '#F7F1E5',
  ink: '#183330',
  muted: '#68756D',
  green: '#143A35',
  gold: '#D9AE68',
  card: '#FFFDF8',
  border: '#E9E0D1',
};

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dish = MENU_ITEMS.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
        {dish ? (
          <>
            <Text style={styles.category}>{dish.category.toUpperCase()}</Text>
            <Text style={styles.title}>{dish.name}</Text>
            <Image source={MENU_IMAGES[dish.id]} resizeMode="cover" style={styles.dishPhoto} />
            <View style={styles.ornament}>
              <View style={styles.ornamentLine} />
              <Text style={styles.ornamentStar}>✦</Text>
              <View style={styles.ornamentLine} />
            </View>
            <View style={styles.card}>
              <Text style={styles.description}>{dish.description}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>PRICE</Text>
                <Text style={styles.price}>{formatPrice(dish.priceUZS)}</Text>
              </View>
            </View>
          </>
        ) : (
          <View style={styles.card}>
            <Text style={styles.title}>Dish not found</Text>
            <Text style={styles.description}>Choose a dish from our menu to see its details.</Text>
          </View>
        )}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to Menu"
          onPress={() => router.replace('/menu')}
          style={({ pressed }) => [styles.backButton, pressed && styles.buttonPressed]}>
          <Text style={styles.backArrow}>‹</Text>
          <Text style={styles.backButtonText}>Back to Menu</Text>
        </Pressable>
        <Text style={styles.footer}>GOOD FOOD, SHARED SLOWLY</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 26,
    paddingVertical: 28,
  },
  eyebrow: {
    color: '#8A714D',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.8,
  },
  category: {
    color: colors.green,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.6,
    marginTop: 28,
  },
  title: {
    color: colors.ink,
    fontSize: 38,
    fontWeight: '700',
    marginTop: 7,
    marginBottom: 17,
  },
  ornament: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 18,
  },
  dishPhoto: {
    width: '100%',
    height: 230,
    borderRadius: 20,
    backgroundColor: colors.border,
    marginBottom: 18,
  },
  ornamentLine: {
    width: 48,
    height: 1,
    backgroundColor: '#D8CBB7',
  },
  ornamentStar: {
    color: '#B58A4B',
    fontSize: 14,
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 22,
  },
  description: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 25,
  },
  priceRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: 20,
    paddingTop: 17,
  },
  priceLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  price: {
    color: '#8A6330',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 5,
  },
  backButton: {
    minHeight: 56,
    borderRadius: 16,
    backgroundColor: colors.green,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 18,
  },
  backArrow: {
    color: colors.gold,
    fontSize: 24,
    lineHeight: 28,
    marginTop: -2,
  },
  backButtonText: {
    color: colors.cream,
    fontSize: 16,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.99 }],
  },
  footer: {
    color: '#8A714D',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
    textAlign: 'center',
    marginTop: 25,
  },
});
