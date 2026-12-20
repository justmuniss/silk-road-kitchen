import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const colors = {
  cream: '#F7F1E5',
  ink: '#183330',
  muted: '#68756D',
  green: '#143A35',
  greenLight: '#24564E',
  gold: '#D9AE68',
  card: '#FFFDF8',
};

const OPENING_HOURS = '10:00 AM – 10:00 PM';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
          <View style={styles.heroTopLine}>
            <View style={styles.brandMark}><Text style={styles.brandMarkText}>SR</Text></View>
            <Text style={styles.location}>TASHKENT · UZBEKISTAN</Text>
            <Text style={styles.smallStar}>✦</Text>
          </View>
          <View style={styles.heroCopy}>
            <Text style={styles.eyebrow}>WELCOME TO</Text>
            <Text style={styles.restaurantName}>{'Silk Road\nKitchen'}</Text>
            <Text style={styles.heroDescription}>Gather around the table for the warmth and flavor of Uzbekistan.</Text>
          </View>
          <View style={styles.heroDecoration}>
            <View style={styles.decorationRing} />
            <View style={styles.decorationDiamond} />
          </View>
          <View style={styles.heroFooter}>
            <View style={styles.goldLine} />
            <Text style={styles.heroFooterText}>HOSPITALITY, ROOTED IN TRADITION</Text>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.hoursCard}>
            <View style={styles.hoursIcon}><Text style={styles.clockText}>◷</Text></View>
            <View style={styles.hoursCopy}>
              <Text style={styles.cardLabel}>OPENING HOURS</Text>
              <Text style={styles.hoursText}>{OPENING_HOURS}</Text>
              <Text style={styles.placeholderNote}>Hours shown are a placeholder</Text>
            </View>
            <Text style={styles.hoursStar}>✦</Text>
          </View>

          <Text style={styles.sectionTitle}>{'Your table\nis waiting.'}</Text>
          <Text style={styles.sectionDescription}>Explore what we serve or start planning your visit.</Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="View menu"
            onPress={() => router.navigate('/menu')}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}>
            <Text style={styles.primaryButtonText}>View menu</Text>
            <Text style={styles.buttonArrow}>→</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Book a table"
            onPress={() => router.push('/booking')}
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}>
            <Text style={styles.secondaryButtonText}>Book a table</Text>
            <Text style={styles.secondaryButtonArrow}>↓</Text>
          </Pressable>


          <View style={styles.bottomOrnament}>
            <View style={styles.ornamentLine} />
            <Text style={styles.ornamentStar}>✦</Text>
            <View style={styles.ornamentLine} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.cream },
  scrollContent: { flexGrow: 1, paddingBottom: 24 },
  hero: { minHeight: 340, backgroundColor: colors.green, paddingHorizontal: 26, paddingTop: 22, paddingBottom: 20, overflow: 'hidden', justifyContent: 'space-between' },
  heroTopLine: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandMark: { width: 38, height: 38, borderRadius: 19, borderWidth: 1, borderColor: colors.gold, alignItems: 'center', justifyContent: 'center' },
  brandMarkText: { color: colors.gold, fontSize: 13, fontWeight: '700', letterSpacing: 1 },
  location: { color: '#D5E0D7', fontSize: 10, fontWeight: '700', letterSpacing: 1.5 },
  smallStar: { color: colors.gold, fontSize: 18, marginLeft: 'auto' },
  heroCopy: { marginTop: 28, maxWidth: 330 },
  eyebrow: { color: colors.gold, fontSize: 11, fontWeight: '700', letterSpacing: 2.3, marginBottom: 10 },
  restaurantName: { color: colors.cream, fontSize: 42, fontWeight: '700', lineHeight: 46, letterSpacing: -1.2 },
  heroDescription: { color: '#D5E0D7', fontSize: 15, lineHeight: 23, marginTop: 13, maxWidth: 300 },
  heroDecoration: { position: 'absolute', right: -72, top: 95, width: 190, height: 190, alignItems: 'center', justifyContent: 'center' },
  decorationRing: { width: 165, height: 165, borderRadius: 82, borderWidth: 1, borderColor: 'rgba(217, 174, 104, 0.24)' },
  decorationDiamond: { position: 'absolute', width: 100, height: 100, borderWidth: 1, borderColor: 'rgba(217, 174, 104, 0.4)', transform: [{ rotate: '45deg' }] },
  heroFooter: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 26 },
  goldLine: { width: 28, height: 1, backgroundColor: colors.gold },
  heroFooterText: { color: '#D5E0D7', fontSize: 9, fontWeight: '700', letterSpacing: 1.5 },
  body: { paddingHorizontal: 22, paddingTop: 22 },
  hoursCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: 18, padding: 17, borderWidth: 1, borderColor: '#E9E0D1', gap: 13 },
  hoursIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: '#E9F0E9', alignItems: 'center', justifyContent: 'center' },
  clockText: { color: colors.green, fontSize: 27 },
  hoursCopy: { flex: 1 },
  cardLabel: { color: colors.muted, fontSize: 10, fontWeight: '700', letterSpacing: 1.4, marginBottom: 4 },
  hoursText: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  placeholderNote: { color: colors.muted, fontSize: 11, marginTop: 4 },
  hoursStar: { color: colors.gold, fontSize: 18 },
  sectionTitle: { color: colors.ink, fontSize: 30, lineHeight: 35, fontWeight: '700', marginTop: 27, letterSpacing: -0.6 },
  sectionDescription: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 7, marginBottom: 18 },
  primaryButton: { minHeight: 58, borderRadius: 16, backgroundColor: colors.green, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  primaryButtonText: { color: colors.cream, fontSize: 16, fontWeight: '700' },
  buttonArrow: { color: colors.gold, fontSize: 24 },
  secondaryButton: { minHeight: 58, borderRadius: 16, borderWidth: 1, borderColor: '#CFC4B1', paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, backgroundColor: 'rgba(255, 253, 248, 0.45)' },
  secondaryButtonText: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  secondaryButtonArrow: { color: colors.greenLight, fontSize: 21 },
  buttonPressed: { opacity: 0.75, transform: [{ scale: 0.99 }] },
  bottomOrnament: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 25 },
  ornamentLine: { width: 42, height: 1, backgroundColor: '#D8CBB7' },
  ornamentStar: { color: '#B58A4B', fontSize: 14 },
});
