import { Button } from '@src/components/Button';
import { Input } from '@src/components/Input';
import { ScreenHeader } from '@src/components/ScreenHeader';
import { useAuth } from '@src/hooks/useAuth';
import { signUp } from '@src/services/authService';
import { colors, spacing, typography } from '@src/styles/theme';
import type { RegisterScreenProps } from '@src/navigation/types';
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

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
  const { setUser } = useAuth();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setError('');
    setLoading(true);
    const result = await signUp(nombre, correo, contraseña, confirmar);
    setLoading(false);
    if (result.success && result.user) {
      setUser(result.user);
    } else {
      setError(result.error ?? 'Error al registrarse');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScreenHeader title="Crear cuenta" showBack />
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.subtitle}>
          Únete a Green Scoop y disfruta helados sin culpa
        </Text>

        <Input label="Nombre" value={nombre} onChangeText={setNombre} placeholder="Tu nombre" />
        <Input
          label="Correo"
          value={correo}
          onChangeText={setCorreo}
          keyboardType="email-address"
          placeholder="tu@email.com"
        />
        <Input
          label="Contraseña"
          value={contraseña}
          onChangeText={setContraseña}
          isPassword
          placeholder="Mínimo 6 caracteres"
        />
        <Input
          label="Confirmar contraseña"
          value={confirmar}
          onChangeText={setConfirmar}
          isPassword
          placeholder="Repite tu contraseña"
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Button title="Registrarse" onPress={handleRegister} loading={loading} />

        <Pressable style={styles.linkRow} onPress={() => navigation.goBack()}>
          <Text style={styles.linkMuted}>¿Ya tienes cuenta? </Text>
          <Text style={styles.link}>Inicia sesión</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.lg, paddingBottom: spacing.xxl },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  error: {
    ...typography.caption,
    color: colors.error,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  linkRow: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.xl },
  linkMuted: { ...typography.body, color: colors.textMuted },
  link: { ...typography.bodyBold, color: colors.primary },
});
