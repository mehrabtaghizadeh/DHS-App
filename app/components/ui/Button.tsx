import {
  Pressable,
  Text,
  ActivityIndicator,
  StyleSheet,
  View,
  ViewStyle,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type ButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "outline" | "ghost";
  style?: ViewStyle;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: "left" | "right";
};

export function Button({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = "primary",
  style,
  icon,
  iconPosition = "left",
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const textColor =
    variant === "primary"
      ? "#FFF"
      : variant === "outline"
      ? "#F59E0B"
      : "#111"; 

  const iconColor = textColor;

  return (
    <Pressable
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        Platform.OS === "web"
          ? ({
              cursor: isDisabled ? "not-allowed" : "pointer",
              pointerEvents: "auto",
            } as any)
          : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <View style={styles.content}>
          {icon && iconPosition === "left" && (
            <Ionicons
              name={icon}
              size={18}
              color={iconColor}
              style={styles.iconLeft}
            />
          )}

          <Text style={[styles.text, { color: textColor }]}>{title}</Text>

          {icon && iconPosition === "right" && (
            <Ionicons
              name={icon}
              size={18}
              color={iconColor}
              style={styles.iconRight}
            />
          )}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
  },
  primary: {
    backgroundColor: "#F59E0B",
  },
  outline: {
    borderWidth: 1,
    borderColor: "#F59E0B",
    backgroundColor: "transparent",
  },
  ghost: {
    backgroundColor: "transparent",
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    opacity: 0.85,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});