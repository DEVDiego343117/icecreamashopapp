import { Button } from '@src/components/Button';
import { ScreenHeader } from '@src/components/ScreenHeader';
import { createPedido } from '@src/database/repositories/pedidos';
import { useAuth } from '@src/hooks/useAuth';
import type { CheckoutScreenProps } from '@src/navigation/types';
import { useCartStore } from '@src/store/cartStore';
import { colors, radius, shadows, spacing, typography } from '@src/styles/theme';
import { formatPrice } from '@src/utils/format';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CheckoutScreen({ navigation }: CheckoutScreenProps) {
  const { user } = useAuth();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const total = useCartStore((s) => s.getTotal());
  const [loading, setLoading] = useState(false);

  const handleConfirm = () => {
    if (!user) return;
    setLoading(true);
    try {
      const pedidoItems = items.map((i) => ({
        producto_id: i.producto.id,
        cantidad: i.cantidad,
        subtotal: i.producto.precio * i.cantidad,
      }));
      const orderId = createPedido(user.id, pedidoItems, total);
      clearCart();
      navigation.replace('OrderDetail', { orderId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Checkout" showBack />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Ionicons name="location-outline" size={24} color={colors.primary} />
          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>Entrega estimada</Text>
            <Text style={styles.cardSub}>25-35 min · Retiro en tienda</Text>
          </View>
        </View>

        <Text style={styles.section}>Resumen del pedido</Text>
        {items.map((item) => (
          <View key={item.producto.id} style={styles.row}>
            <Text style={styles.rowName}>
              {item.cantidad}x {item.producto.nombre}
            </Text>
            <Text style={styles.rowPrice}>
              {formatPrice(item.producto.precio * item.cantidad)}
            </Text>
          </View>
        ))}

        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatPrice(total)}</Text>
        </View>

        <View style={styles.payment}>
          <Ionicons name="card-outline" size={22} color={colors.primary} />
          <Text style={styles.paymentText}>Pago simulado · Efectivo al recoger</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Confirmar pedido"
          onPress={handleConfirm}
          loading={loading}
          disabled={items.length === 0}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.xl,
    gap: spacing.md,
    ...shadows.sm,
    marginBottom: spacing.xl,
  },
  cardText: { flex: 1 },
  cardTitle: { ...typography.bodyBold, color: colors.text },
  cardSub: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  section: { ...typography.h2, color: colors.text, marginBottom: spacing.md },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  rowName: { ...typography.body, color: colors.textSecondary, flex: 1 },
  rowPrice: { ...typography.bodyBold, color: colors.text },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  totalLabel: { ...typography.h3, color: colors.text },
  totalValue: { ...typography.h1, color: colors.primary, fontSize: 22 },
  payment: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl,
    padding: spacing.md,
    backgroundColor: colors.accentSoft,
    borderRadius: radius.lg,
  },
  paymentText: { ...typography.caption, color: colors.primaryDark },
  footer: { padding: spacing.lg, paddingBottom: spacing.xxl },
});
