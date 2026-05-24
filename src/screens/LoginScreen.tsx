import { Button } from '@src/components/Button';
import { Input } from '@src/components/Input';
import { useAuth } from '@src/hooks/useAuth';
import { signIn } from '@src/services/authService';
import { colors, radius, shadows, spacing, typography } from '@src/styles/theme';
import type { LoginScreenProps } from '@src/navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const { setUser } = useAuth();
  const insets = useSafeAreaInsets();
  const [correo, setCorreo] = useState('demo@greenscoop.com');
  const [contraseña, setContraseña] = useState('demo1234');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    setLoading(true);
    const result = await signIn(correo, contraseña);
    setLoading(false);
    if (result.success && result.user) {
      setUser(result.user);
    } else {
      setError(result.error ?? 'Error al iniciar sesión');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + spacing.xl },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoRow}>
          <View style={styles.logo}>
            <Ionicons name="leaf" size={32} color={colors.primary} />
          </View>
          <Text style={styles.brand}>Green Scoop</Text>
        </View>

        <Text style={styles.title}>Bienvenido de vuelta</Text>
        <Text style={styles.subtitle}>
          Inicia sesión para pedir helados saludables
        </Text>

        <View style={styles.form}>
          <Input
            label="Correo"
            value={correo}
            onChangeText={setCorreo}
            keyboardType="email-address"
            autoComplete="email"
            placeholder="tu@email.com"
          />
          <Input
            label="Contraseña"
            value={contraseña}
            onChangeText={setContraseña}
            isPassword
            placeholder="••••••••"
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Button title="Iniciar sesión" onPress={handleLogin} loading={loading} />
        </View>

        <Pressable
          style={styles.linkRow}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.linkMuted}>¿No tienes cuenta? </Text>
          <Text style={styles.link}>Regístrate</Text>
        </Pressable>

        <Text style={styles.demoHint}>
          Demo: demo@greenscoop.com / demo1234
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl },
  logoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xl },
  logo: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    ...shadows.sm,
  },
  brand: { ...typography.h1, color: colors.primaryDark },
  title: { ...typography.hero, fontSize: 28, color: colors.text },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  form: { marginTop: spacing.md },
  error: {
    ...typography.caption,
    color: colors.error,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  linkRow: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.xl },
  linkMuted: { ...typography.body, color: colors.textMuted },
  link: { ...typography.bodyBold, color: colors.primary },
  demoHint: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
