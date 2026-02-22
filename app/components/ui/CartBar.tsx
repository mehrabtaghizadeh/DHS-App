// components/cart/CartBar.tsx
import { View, StyleSheet } from "react-native";
import { Text } from "./Text";
import { Button } from "./Button";


type Props = {
  totalItems: number;
  totalPrice: number;
  onCheckout: () => void;
};

export function CartBar({
  totalItems,
  totalPrice,
  onCheckout,
}: Props) {
  if (totalItems === 0) return null;

  return (
    <View style={styles.container}>
      <View>
        <Text>{totalItems} packs</Text>
        <Text style={styles.price}>${totalPrice.toFixed(2)}</Text>
      </View>

  <Button
    title="Checkout"
    icon="cart"
    iconPosition="right"
    onPress={onCheckout}
    style={styles.checkoutButton}
  />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  price: {
    fontWeight: "700",
    marginTop: 4,
  },
   checkoutButton: {
    paddingHorizontal: 28, 
    minWidth: 140,
  },
});
