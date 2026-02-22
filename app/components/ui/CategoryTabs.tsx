import { View, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Text } from "./Text";

type Category = {
  id: string;
  label: string;
  emoji?: string;
};

type Props = {
  categories: Category[];
  active: string;
  onChange: (id: string) => void;
};

export function CategoryTabs({
  categories,
  active,
  onChange,
}: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((cat) => {
        const isActive = cat.id === active;
        return (
          <TouchableOpacity
            key={cat.id}
            onPress={() => onChange(cat.id)}
            style={[
              styles.tab,
              isActive && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.text,
                isActive && styles.activeText,
              ]}
            >
              {cat.emoji} {cat.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
    paddingVertical: 12,
  },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
  },
  activeTab: {
    backgroundColor: "#F59E0B",
  },
  text: {
    fontSize: 13,
  },
  activeText: {
    color: "#FFF",
    fontWeight: "600",
  },
});
