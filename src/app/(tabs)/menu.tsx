import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatPrice, MENU_CATEGORIES, MENU_ITEMS, type MenuItem } from '../../data/menu';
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

export default function MenuScreen() {
  const router = useRouter();

  function openDish(dish: MenuItem) {
    router.push({ pathname: '/dish/[id]', params: { id: dish.id } });
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>SILK ROAD KITCHEN</Text>
          <Text style={styles.title}>Our Menu</Text>
          <Text style={styles.intro}>Uzbek favorites, prepared with care and made for sharing.</Text>
        </View>

        {MENU_CATEGORIES.map((category) => {
          const dishes = MENU_ITEMS.filter((dish) => dish.category === category);
          if (dishes.length === 0) return null;

          return (
            <View key={category} style={styles.categorySection}>
              <View style={styles.categoryHeading}>
                <View style={styles.headingLine} />
                <Text style={styles.categoryTitle}>{category}</Text>
              </View>
              {dishes.map((dish) => (
                <Pressable
                  key={dish.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${dish.name}, ${formatPrice(dish.priceUZS)}. View details`}
                  onPress={() => openDish(dish)}
                  style={({ pressed }) => [styles.dishCard, pressed && styles.cardPressed]}>
                  <Image source={MENU_IMAGES[dish.id]} resizeMode="cover" style={styles.dishPhoto} />
                  <View style={styles.dishCopy}>
                    <Text style={styles.dishName}>{dish.name}</Text>
                    <Text style={styles.description}>{dish.description}</Text>
                    <Text style={styles.price}>{formatPrice(dish.priceUZS)}</Text>
                  </View>
                  <View style={styles.dishArrow}>
                    <Text style={styles.arrowText}>›</Text>
                  </View>
                </Pressable>
              ))}
            </View>
          );
        })}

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
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 22,
  },
  eyebrow: {
    color: '#8A714D',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.8,
  },
  title: {
    color: colors.ink,
    fontSize: 38,
    fontWeight: '700',
    marginTop: 7,
  },
  intro: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 8,
    maxWidth: 380,
  },
  categorySection: {
    marginTop: 8,
    marginBottom: 17,
  },
  categoryHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  headingLine: {
    width: 24,
    height: 1,
    backgroundColor: '#B58A4B',
  },
  categoryTitle: {
    color: colors.green,
    fontSize: 18,
    fontWeight: '700',
  },
  dishCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    marginBottom: 9,
    minHeight: 112,
  },
  dishPhoto: {
    width: 92,
    height: 92,
    borderRadius: 12,
    backgroundColor: colors.border,
    marginRight: 12,
  },
  dishCopy: {
    flex: 1,
    paddingRight: 10,
  },
  dishName: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },
  price: {
    color: '#8A6330',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 8,
  },
  dishArrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E9F0E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    color: colors.green,
    fontSize: 24,
    lineHeight: 27,
    marginTop: -2,
  },
  cardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.99 }],
  },
  footer: {
    color: '#8A714D',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
    marginTop: 6,
    marginBottom: 12,
  },
});
