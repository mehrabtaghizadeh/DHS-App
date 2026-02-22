import { View, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Text } from "./Text";
import { QuantityControl } from "./QuantityControl";

type Props = {
  item: {
    id: string;
    name: string;
    price: number;
    image?: any;
    unit?: string;
    qty: number;
  };
  onChangeQty: (qty: number) => void;
  onRemove: () => void;
};

export function CartItem({ item, onChangeQty, onRemove }: Props) {
  const imageSource = typeof item.image === "string" 
    ? { uri: item.image } 
    : item.image;

  return (
    <View style={styles.container}>
      <Image source={imageSource} style={styles.image} />
      
      <View style={styles.details}>
        <View style={styles.header}>
          <Text style={styles.name}>{item.name}</Text>
          <TouchableOpacity onPress={onRemove}>
            <Ionicons name="trash-outline" size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.unit}>{item.unit}</Text>
        
        <View style={styles.footer}>
          <Text style={styles.price}>${(item.price * item.qty).toFixed(2)}</Text>
          <QuantityControl value={item.qty} onChange={onChangeQty} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#FFF",
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
  },
  details: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  name: {
    fontWeight: "600",
    fontSize: 16,
    color: "#1F2937",
    flex: 1,
    marginRight: 8,
  },
  unit: {
    color: "#6B7280",
    fontSize: 12,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  price: {
    fontWeight: "700",
    fontSize: 16,
    color: "#059669",
  },
});
