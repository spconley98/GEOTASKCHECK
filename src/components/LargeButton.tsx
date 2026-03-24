import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export const LargeButton = ({ title, onPress, disabled }: Props) => (
  <Pressable
    disabled={disabled}
    style={({ pressed }) => [
      styles.button,
      pressed && styles.pressed,
      disabled && styles.disabled
    ]}
    onPress={onPress}
  >
    <Text style={styles.label}>{title}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#1E6B3A',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginVertical: 6
  },
  pressed: { opacity: 0.8 },
  disabled: { backgroundColor: '#9FB9A8' },
  label: { color: 'white', fontSize: 18, fontWeight: '700', textAlign: 'center' }
});
