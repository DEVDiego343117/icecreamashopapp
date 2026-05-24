import { EmptyState } from '@src/components/EmptyState';
import { getPedidosByUsuario } from '@src/database/repositories/pedidos';
import type { Pedido } from '@src/database/types';
import { useAuth } from '@src/hooks/useAuth';
import { useRootNavigation } from '@src/hooks/useAppNavigation';
import type { OrdersScreenProps } from '@src/navigation/types';
import { colors, radius, shadows, spacing, typography } from '@src/styles/theme';
import { formatDate, formatPrice } from '@src/utils/format';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const STATUS_COLORS: Record<string, string> = {
  pendiente: colors.warning,
  confirmado: colors.primary,
  entregado: colors.success,
  cancelado: colors.error,
};

export default function OrdersScreen({ navigation }: OrdersScreenProps) {
  const rootNav = useRootNavigation();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [orders, setOrders] = useState<Pedido[]>([]);

  useFocusEffect(
    useCallback(() => {
      if (user) {
        setOrders(getPedidosByUsuario(user.id));
      }
    }, [user]),
  );

  if (orders.length === 0) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <Text style={styles.title}>Mis pedidos</Text>
        <EmptyState
          icon="receipt-outline"
          title="Sin pedidos aún"
          message="Tus pedidos aparecerán aquí después del checkout"
          actionLabel="Ordenar ahora"
          onAction={() => navigation.navigate('Home')}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Mis pedidos</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            onPress={() =>
              rootNav.navigate('OrderDetail', { orderId: item.id })
            }
          >
            <View style={styles.cardTop}>
              <Text style={styles.orderId}>Pedido #{item.id}</Text>
              <View
                style={[
                  styles.status,
                  { backgroundColor: `${STATUS_COLORS[item.estado] ?? colors.primary}22` },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    { color: STATUS_COLORS[item.estado] ?? colors.primary },
                  ]}
                >
                  {item.estado}
                </Text>
              </View>
            </View>
            <Text style={styles.date}>{formatDate(item.fecha)}</Text>
            <View style={styles.cardBottom}>
              <Text style={styles.total}>{formatPrice(item.total)}</Text>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </View>
          </Pressable>
        )}
      />
      <View style={{ height: 100 }} />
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
  list: { paddingHorizontal: spacing.lg },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  pressed: { opacity: 0.95 },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: { ...typography.bodyBold, color: colors.text },
  status: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  statusText: { ...typography.small, fontWeight: '700', textTransform: 'capitalize' },
  date: { ...typography.caption, color: colors.textMuted, marginTop: spacing.sm },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  total: { ...typography.h2, color: colors.primary },
});
