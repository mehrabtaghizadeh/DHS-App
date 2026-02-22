import { StyleSheet, Text, View, Pressable } from "react-native";
import React, { useState, useEffect } from "react";
import { Button } from "../components/ui/Button";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "@/core/context/CartContext";
import { useRestaurantStore } from "@/core/store/useRestaurantStore";
import { useAsync } from "@/core/hooks/useAsync";
import { api } from "@/core/utils/api";

interface Chef {
  id: string;
  name: string;
}

interface Props {
  onBack: () => void;
  onNext: () => void;
}

export default function ChefStep({ onNext, onBack }: Props) {
  const [chefs, setChefs] = useState<Chef[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { items, clearCart, totalPrice } = useCart();
  const { restaurant, deliveryDate, setDeliveryDate } = useRestaurantStore();
  const { run, loading, error } = useAsync();

  useEffect(() => {
    const fetchChefs = async () => {
      try {
        const res = await api.post("ordering/restaurant/chefs", {
          restaurantId: restaurant?.id,
        });
        setChefs(res.data.chefs || []);
      } catch (err) {
        console.error("Error fetching chefs:", err);
      }
    };

    if (restaurant?.id) {
      fetchChefs();
    }
  }, [restaurant?.id]);

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const newOrder = () => {
    run(async () => {
      const selectedChef = chefs.find((c) => c.id === selectedId);

      const orderData = {
        customerFullName: selectedChef?.name,
        customerEmail: restaurant?.email,
        phone: restaurant?.phone || "",
        packs: Object.values(items).map((item) => ({
          name: item.unit,
          qty: item.qty,
          productName: item.name,
          price: item.price,
        })),
        restaurantName: restaurant?.name,
        deliveryDate: deliveryDate || new Date().toISOString().split("T")[0],
        amount: totalPrice,
        note: `Order by ${selectedChef?.name}`,
      };

      await api.post("/models/order/orderPublic", orderData);

      clearCart();
      setDeliveryDate(null);
      onNext();
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Chef</Text>

      <View style={styles.listContainer}>
        {chefs.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => handleSelect(item.id)}
            style={[
              styles.card,
              selectedId === item.id && styles.selectedCard,
            ]}
          >
            <View style={styles.chefRow}>
              <Ionicons
                name="restaurant"
                size={18}
                color={selectedId === item.id ? "#F59E0B" : "#64748B"}
                style={{ marginRight: 8 }}
              />
              <Text style={styles.chefName}>{item.name}</Text>
            </View>
          </Pressable>
        ))}

        {error && (
          <Text style={{ color: "red", marginTop: 10, textAlign: "center" }}>
            {error}
          </Text>
        )}
      </View>

      {/* 👇 Buttons */}
      <View style={styles.buttonRow}>
        <Button
          title="Back"
          icon="arrow-back"
          variant="outline"
          onPress={onBack}
          style={{ flex: 1, marginRight: 8 }}
        />

        <Button
          title={loading ? "Creating..." : "Next"}
          icon="arrow-forward"
          iconPosition="right"
          onPress={newOrder}
          disabled={!selectedId || loading}
          style={{ flex: 1, marginLeft: 8 }}
        />
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  listContainer: {
    flex: 1,
  },
  card: {
    padding: 15,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedCard: {
    borderColor: "#F59E0B",
    backgroundColor: "#FFF7ED",
  },
  chefRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  chefName: {
    fontSize: 16,
    fontWeight: "600",
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 20,
  },
});
