// components/product/QuantityControl.tsx
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Text } from "./Text";

type Props = {
  value: number;
  onChange: (value: number) => void;
};

export function QuantityControl({ value, onChange }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => onChange(value - 1)}>
        <Text style={styles.btn}>−</Text>
      </TouchableOpacity>

      <Text style={styles.value}>{value}</Text>

      <TouchableOpacity onPress={() => onChange(value + 1)}>
        <Text style={styles.btn}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 12,
  },
  btn: {
    fontSize: 22,
    fontWeight: "600",
  },
  value: {
    minWidth: 20,
    textAlign: "center",
  },
});
