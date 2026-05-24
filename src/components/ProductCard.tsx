import { resolveProductImage } from '@src/constants/images';
import { formatCalories, formatPrice } from '@src/utils/format';
import type { Producto } from '@src/database/types';
import { colors, radius, shadows, spacing, typography } from '@src/styles/theme';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ProductCardProps {
  product: Producto;
  onPress: () => void;
  variant?: 'grid' | 'horizontal';
}

export function ProductCard({
  product,
  onPress,
  variant = 'grid',
}: ProductCardProps) {
  if (variant === 'horizontal') {
    return (
      <Pressable
        style={({ pressed }) => [styles.horizontal, pressed && styles.pressed]}
        onPress={onPress}
      >
        <Image
          source={resolveProductImage(product.imagen, 'thumb')}
          style={styles.horizontalImage}
          contentFit="cover"
          recyclingKey={`thumb-${product.id}`}
          transition={100}
        />
        <View style={styles.horizontalBody}>
          <Text style={styles.name} numberOfLines={1}>
            {product.nombre}
          </Text>
          <Text style={styles.calories}>{formatCalories(product.calorias)}</Text>
          <Text style={styles.price}>{formatPrice(product.precio)}</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </Pressable>
    );
  }

  return (
    <Pressable
      style={({ pressed }) => [styles.grid, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Image
        source={resolveProductImage(product.imagen, 'thumb')}
        style={styles.gridImage}
        contentFit="cover"
        recyclingKey={`grid-${product.id}`}
        transition={100}
      />
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{product.categoria_nombre}</Text>
      </View>
      <View style={styles.gridBody}>
        <Text style={styles.name} numberOfLines={1}>
          {product.nombre}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.calories}>{formatCalories(product.calorias)}</Text>
          <Text style={styles.price}>{formatPrice(product.precio)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  grid: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    overflow: 'hidden',
    margin: spacing.xs,
    ...shadows.sm,
  },
  gridImage: { width: '100%', height: 120 },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.overlay,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  badgeText: { ...typography.small, color: colors.surface },
  gridBody: { padding: spacing.md },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  horizontal: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    marginRight: spacing.md,
    width: 260,
    ...shadows.sm,
  },
  horizontalImage: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
  },
  horizontalBody: { flex: 1, marginLeft: spacing.md },
  name: { ...typography.bodyBold, color: colors.text },
  calories: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  price: { ...typography.h3, color: colors.primary, marginTop: 4 },
  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
});
