import { HERO_IMAGE } from '@src/constants/images';
import { colors, radius, shadows, spacing, typography } from '@src/styles/theme';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

export function HeroBanner() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: HERO_IMAGE }}
        style={styles.image}
        contentFit="cover"
        cachePolicy="memory-disk"
      />
      <View style={styles.overlay}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>100% Natural</Text>
        </View>
        <Text style={styles.title}>Helados que{'\n'}cuidan de ti</Text>
        <Text style={styles.subtitle}>
          Vegano · Keto · Sin azúcar · Proteico
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 180,
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  image: { ...StyleSheet.absoluteFill },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.lg,
    backgroundColor: 'rgba(27, 67, 50, 0.55)',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.full,
    marginBottom: spacing.sm,
  },
  badgeText: {
    ...typography.small,
    color: colors.primaryDark,
    fontWeight: '700',
  },
  title: {
    ...typography.hero,
    color: colors.surface,
    fontSize: 28,
  },
  subtitle: {
    ...typography.caption,
    color: colors.accentSoft,
    marginTop: spacing.xs,
  },
});
