import { Button } from '@src/components/Button';
import { useAuth } from '@src/hooks/useAuth';
import type { ProfileScreenProps } from '@src/navigation/types';
import { colors, radius, shadows, spacing, typography } from '@src/styles/theme';
import { Ionicons } from '@expo/vector-icons';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfileScreen(_props: ProfileScreenProps) {
  const insets = useSafeAreaInsets();
  const { user, signOut } = useAuth();

  const handleLogout = () => {
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Salir', style: 'destructive', onPress: signOut },
    ]);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.lg }]}>
      <Text style={styles.title}>Mi perfil</Text>

      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.nombre?.charAt(0).toUpperCase() ?? 'G'}
          </Text>
        </View>
        <Text style={styles.name}>{user?.nombre}</Text>
        <Text style={styles.email}>{user?.correo}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{user?.tipo_usuario}</Text>
        </View>
      </View>

      <View style={styles.menu}>
        <MenuItem icon="heart-outline" label="Favoritos" />
        <MenuItem icon="notifications-outline" label="Notificaciones" />
        <MenuItem icon="help-circle-outline" label="Ayuda" />
        <MenuItem icon="shield-checkmark-outline" label="Privacidad" />
      </View>

      <Button
        title="Cerrar sesión"
        variant="outline"
        onPress={handleLogout}
        style={styles.logout}
      />

      <Text style={styles.version}>Green Scoop v1.0.0</Text>
      <View style={{ height: 100 }} />
    </View>
  );
}

function MenuItem({
  icon,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}) {
  return (
    <View style={styles.menuItem}>
      <Ionicons name={icon} size={22} color={colors.primary} />
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
  },
  title: { ...typography.h1, color: colors.text, marginBottom: spacing.xl },
  avatarSection: { alignItems: 'center', marginBottom: spacing.xl },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.md,
  },
  avatarText: { fontSize: 36, fontWeight: '700', color: colors.surface },
  name: { ...typography.h2, color: colors.text, marginTop: spacing.md },
  email: { ...typography.body, color: colors.textMuted, marginTop: 4 },
  badge: {
    marginTop: spacing.sm,
    backgroundColor: colors.accentSoft,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  badgeText: {
    ...typography.small,
    color: colors.primary,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  menu: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    ...shadows.sm,
    marginBottom: spacing.xl,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  menuLabel: { ...typography.body, color: colors.text, flex: 1 },
  logout: { marginTop: spacing.md },
  version: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
