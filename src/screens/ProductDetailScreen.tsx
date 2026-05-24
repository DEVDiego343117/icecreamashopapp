import { Button } from '@src/components/Button';
import { QuantitySelector } from '@src/components/QuantitySelector';
import { ScreenHeader } from '@src/components/ScreenHeader';
import { resolveProductImage } from '@src/constants/images';
import { getProductoById } from '@src/database/repositories/productos';
import type { Producto } from '@src/database/types';
import type { ProductDetailScreenProps } from '@src/navigation/types';
import { useCartStore } from '@src/store/cartStore';
import { colors, radius, shadows, spacing, typography } from '@src/styles/theme';
import { formatCalories, formatPrice } from '@src/utils/format';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProductDetailScreen({
  route,
  navigation,
}: ProductDetailScreenProps) {
  const { productId } = route.params;
  const insets = useSafeAreaInsets();
  const addItem = useCartStore((s) => s.addItem);
  const [product, setProduct] = useState<Producto | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setProduct(getProductoById(productId));
  }, [productId]);

  if (!product) {
    return (
      <View style={styles.loading}>
        <ScreenHeader title="Producto" showBack />
        <Text style={styles.loadingText}>Cargando...</Text>
      </View>
    );
  }

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="" showBack />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={resolveProductImage(product.imagen, 'detail')}
          style={styles.image}
          contentFit="cover"
          transition={150}
        />
        <View style={styles.body}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{product.categoria_nombre}</Text>
          </View>
          <Text style={styles.name}>{product.nombre}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.price}>{formatPrice(product.precio)}</Text>
            <Text style={styles.calories}>{formatCalories(product.calorias)}</Text>
          </View>
          <Text style={styles.description}>{product.descripcion}</Text>

          <Text style={styles.qtyLabel}>Cantidad</Text>
          <QuantitySelector value={quantity} onChange={setQuantity} />
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <Button
          title={added ? '¡Agregado al carrito!' : 'Agregar al carrito'}
          onPress={handleAdd}
          variant={added ? 'secondary' : 'primary'}
        />
        <Button
          title="Ver carrito"
          variant="outline"
          onPress={() =>
            navigation.navigate('Main', { screen: 'Cart' })
          }
          style={styles.secondaryBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loading: { flex: 1, backgroundColor: colors.background },
  loadingText: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: 40 },
  image: { width: '100%', height: 280 },
  body: { padding: spacing.lg },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accentSoft,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.full,
    marginBottom: spacing.sm,
  },
  tagText: { ...typography.small, color: colors.primary, fontWeight: '700' },
  name: { ...typography.hero, fontSize: 28, color: colors.text },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  price: { ...typography.h1, color: colors.primary },
  calories: { ...typography.body, color: colors.textMuted },
  description: { ...typography.body, color: colors.textSecondary, lineHeight: 24 },
  qtyLabel: {
    ...typography.bodyBold,
    color: colors.text,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  footer: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    ...shadows.lg,
  },
  secondaryBtn: { marginTop: spacing.sm },
});
