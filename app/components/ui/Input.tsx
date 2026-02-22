import {
  View,
  TextInput,
  StyleSheet,
  Text,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type InputProps = {
  label?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  error?: string;
} & TextInput["props"];

export function Input({
  label,
  icon,
  error,
  ...props
}: InputProps) {
  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={[styles.inputWrapper, error && styles.errorBorder]}>
        {icon && (
          <Ionicons
            name={icon}
            size={18}
            color="#9CA3AF"
            style={{ marginRight: 8 }}
          />
        )}
        <TextInput
          {...props}
          style={styles.input}
          placeholderTextColor="#9CA3AF"
        />
      </View>

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  label: {
    marginBottom: 6,
    color: "#374151",
    fontWeight: "500",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  input: {
    flex: 1,
    color: "#111827",
  },
  errorBorder: {
    borderColor: "#EF4444",
  },
  error: {
    marginTop: 4,
    color: "#EF4444",
    fontSize: 12,
  },
});
