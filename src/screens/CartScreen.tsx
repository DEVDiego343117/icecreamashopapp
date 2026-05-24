import { Button } from '@src/components/Button';
import { EmptyState } from '@src/components/EmptyState';
import { QuantitySelector } from '@src/components/QuantitySelector';
import { resolveProductImage } from '@src/constants/images';
import { colors, radius, shadows, spacing, typography } from '@src/styles/theme';
import { useRootNavigation } from '@src/hooks/useAppNavigation';
import type { CartScreenProps } from '@src/navigation/types';
import { useCartStore } from '@src/store/cartStore';
import { formatCalories, formatPrice } from '@src/utils/format';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CartScreen({ navigation }: CartScreenProps) {
  const rootNav = useRootNavigation();
  const insets = useSafeAreaInsets();
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const total = useCartStore((s) => s.getTotal());

  if (items.length === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Text style={styles.title}>Tu carrito</Text>
        <EmptyState
          icon="bag-handle-outline"
          title="Carrito vacío"
          message="Agrega helados saludables desde el inicio"
          actionLabel="Explorar menú"
          onAction={() => navigation.navigate('Home')}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Tu carrito</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.producto.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={resolveProductImage(item.producto.imagen)}
              style={styles.image}
              contentFit="cover"
            />
            <View style={styles.cardBody}>
              <Text style={styles.name} numberOfLines={1}>
                {item.producto.nombre}
              </Text>
              <Text style={styles.calories}>
                {formatCalories(item.producto.calorias)}
              </Text>
              <Text style={styles.linePrice}>
                {formatPrice(item.producto.precio * item.cantidad)}
              </Text>
              <QuantitySelector
                value={item.cantidad}
                onChange={(q) => updateQuantity(item.producto.id, q)}
              />
            </View>
            <Pressable
              onPress={() => removeItem(item.producto.id)}
              style={styles.remove}
            >
              <Ionicons name="trash-outline" size={20} color={colors.error} />
            </Pressable>
          </View>
        )}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + 100 }]}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatPrice(total)}</Text>
        </View>
        <Button
          title="Ir al checkout"
          onPress={() => rootNav.navigate('Checkout')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  title: {
    ...typography.h1,
    color: colors.text,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  image: { width: 80, height: 80, borderRadius: radius.md },
  cardBody: { flex: 1, marginLeft: spacing.md },
  name: { ...typography.bodyBold, color: colors.text },
  calories: { ...typography.caption, color: colors.textMuted },
  linePrice: { ...typography.h3, color: colors.primary, marginVertical: spacing.sm },
  remove: { padding: spacing.sm },
  footer: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    ...shadows.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  totalLabel: { ...typography.h3, color: colors.text },
  totalValue: { ...typography.h1, color: colors.primary, fontSize: 22 },
});
