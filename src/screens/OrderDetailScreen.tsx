import { Button } from '@src/components/Button';
import { ScreenHeader } from '@src/components/ScreenHeader';
import { resolveProductImage } from '@src/constants/images';
import { getPedidoConDetalle } from '@src/database/repositories/pedidos';
import type { PedidoConDetalle } from '@src/database/types';
import type { OrderDetailScreenProps } from '@src/navigation/types';
import { colors, radius, shadows, spacing, typography } from '@src/styles/theme';
import { formatDate, formatPrice } from '@src/utils/format';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function OrderDetailScreen({
  route,
  navigation,
}: OrderDetailScreenProps) {
  const { orderId } = route.params;
  const [order, setOrder] = useState<PedidoConDetalle | null>(null);

  useEffect(() => {
    setOrder(getPedidoConDetalle(orderId));
  }, [orderId]);

  if (!order) {
    return (
      <View style={styles.container}>
        <ScreenHeader title="Pedido" showBack />
        <Text style={styles.loading}>Cargando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScreenHeader title={`Pedido #${order.id}`} showBack />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerCard}>
          <Text style={styles.status}>{order.estado}</Text>
          <Text style={styles.date}>{formatDate(order.fecha)}</Text>
          <Text style={styles.total}>{formatPrice(order.total)}</Text>
        </View>

        <Text style={styles.section}>Productos</Text>
        {order.detalles.map((d) => (
          <View key={d.id} style={styles.item}>
            {d.producto_imagen ? (
              <Image
                source={resolveProductImage(d.producto_imagen)}
                style={styles.image}
                contentFit="cover"
              />
            ) : null}
            <View style={styles.itemBody}>
              <Text style={styles.itemName}>{d.producto_nombre}</Text>
              <Text style={styles.itemQty}>Cantidad: {d.cantidad}</Text>
            </View>
            <Text style={styles.itemPrice}>{formatPrice(d.subtotal)}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Volver al inicio"
          variant="secondary"
          onPress={() =>
            navigation.reset({
              index: 0,
              routes: [{ name: 'Main', params: { screen: 'Home' } }],
            })
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loading: { ...typography.body, textAlign: 'center', marginTop: 40, color: colors.textMuted },
  content: { padding: spacing.lg },
  headerCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.md,
    marginBottom: spacing.xl,
  },
  status: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  date: { ...typography.body, color: colors.textMuted, marginTop: spacing.sm },
  total: { ...typography.hero, fontSize: 28, color: colors.text, marginTop: spacing.md },
  section: { ...typography.h2, color: colors.text, marginBottom: spacing.md },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  image: { width: 56, height: 56, borderRadius: radius.md },
  itemBody: { flex: 1, marginLeft: spacing.md },
  itemName: { ...typography.bodyBold, color: colors.text },
  itemQty: { ...typography.caption, color: colors.textMuted },
  itemPrice: { ...typography.bodyBold, color: colors.primary },
  footer: { padding: spacing.lg, paddingBottom: spacing.xxl },
});
