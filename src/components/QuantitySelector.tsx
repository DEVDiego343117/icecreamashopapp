import { colors, radius, spacing, typography } from '@src/styles/theme';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
}: QuantitySelectorProps) {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.btn}
        onPress={() => onChange(Math.max(min, value - 1))}
      >
        <Ionicons name="remove" size={18} color={colors.primary} />
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable style={styles.btn} onPress={() => onChange(value + 1)}>
        <Ionicons name="add" size={18} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentSoft,
    borderRadius: radius.full,
    padding: 4,
  },
  btn: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    ...typography.bodyBold,
    color: colors.text,
    minWidth: 28,
    textAlign: 'center',
    marginHorizontal: spacing.sm,
  },
});
