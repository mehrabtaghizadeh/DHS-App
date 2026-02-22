// components/product/ProductCard.tsx
import { View, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Text } from "./Text";
import { QuantityControl } from "./QuantityControl";
import Bucket from "@/core/utils/bucket";


type Props = {
  product: {
    id: string;
    productName: string;
    packName: string;
    price: number;
    image: string;
    availability?: string;
    unitPrice?: number;
    totalWeight?: number;
  };
  quantity: number;
  onAdd: () => void;
  onChangeQty: (qty: number) => void;
};

export function ProductCard({
  product,
  quantity,
  onAdd,
  onChangeQty,
}: Props) {
  const isAvailableNow = product.availability === "Now";

  return (
    <View style={styles.card}>
      {/* Image */}
      <Image
        source={Bucket.url(product.image)}
        style={styles.image}
        resizeMode="cover"
      />


      {/* Availability badge */}
      <View
        style={[
          styles.badge,
          { backgroundColor: isAvailableNow ? "#DCFCE7" : "#FEF3C7" },
        ]}
      >
        <Text
          style={[
            styles.badgeText,
            { color: isAvailableNow ? "#166534" : "#92400E" },
          ]}
        >
          {isAvailableNow ? "Available Now" : "Available Later"}
        </Text>
      </View>

      <View style={styles.content}>
        {/* Product name */}
        <Text style={styles.productName} numberOfLines={1}>
          {product.productName}
        </Text>

        {/* Pack name */}
        <Text style={styles.packName} numberOfLines={1}>
          {product.packName}
        </Text>

        {/* Weight / Unit */}
        {product.totalWeight && (
          <Text style={styles.meta}>
            {product.totalWeight} oz
          </Text>
        )}

        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>

          {quantity === 0 ? (
            <TouchableOpacity style={styles.addButton} onPress={onAdd}>
              <Ionicons name="add" size={20} color="#FFF" />
            </TouchableOpacity>
          ) : (
            <QuantityControl value={quantity} onChange={onChangeQty} />
          )}
        </View>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#F1F5F9",
    flex: 1,
    marginHorizontal: 6,
  },
  image: {
    width: "100%",
    height: 110,
    backgroundColor: "#F8FAFC",
  },
  badge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "600",
  },
  content: {
    padding: 12,
  },
  productName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  packName: {
    fontSize: 12,
    color: "#64748B",
    marginBottom: 4,
  },
  meta: {
    fontSize: 11,
    color: "#94A3B8",
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#92400E",
  },
  addButton: {
    backgroundColor: "#F59E0B",
    width: 34,
    height: 34,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
});
