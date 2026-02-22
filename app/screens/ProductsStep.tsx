import { FlatList, View, StyleSheet, TouchableOpacity, Modal, Pressable, Text } from "react-native";
import { useEffect, useState } from "react";
import { Input } from "../components/ui/Input";
import { CategoryTabs } from "../components/ui/CategoryTabs";
import { ProductCard } from "../components/ui/Card";
import { CartBar } from "../components/ui/CartBar";
import { Ionicons } from "@expo/vector-icons";
import { useRestaurantStore } from "@/core/store/useRestaurantStore";
import { useAsync } from "@/core/hooks/useAsync";
import { useCart } from "@/core/context/CartContext";
import { api } from "@/core/utils/api";

export default function StepProducts({
  onNext,
  onLogout,
  restaurantId,
}: {
  onNext: () => void;
  onLogout: () => void;
  restaurantId?: string;
}) {
  const { logout, restaurant } = useRestaurantStore();
  const [category, setCategory] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [packs, setPacks] = useState<any[]>([]);
  const [categories, setCategories] = useState<{ id: string; label: string; emoji?: string }[]>([
    { id: "all", label: "All Packs" },
  ]);
  const { items, addItem, updateQty, totalItems, totalPrice } = useCart();
  const { run, loading, error } = useAsync();

  // useEffect(() => {
  //   run(async () => {
  //     const [packsRes, categoriesRes] = await Promise.all([
  //       api.post("ordering/restaurant/packs", {
  //         data: {
  //           restaurantId,
  //         },
  //       }),
  //       api.post("ordering/restaurant/categories", {
  //         data: {
  //           restaurantId,
  //         },
  //       }),
  //     ]);

  //     setPacks(packsRes.data.packs);

  //     if (categoriesRes.data.categories) {
  //       const mappedCategories = categoriesRes.data.categories.map((cat: any) => ({
  //         id: cat.id,
  //         label: cat.name,
  //         emoji: cat.emoji || "",
  //       }));
  //       setCategories([{ id: "all", label: "All Packs" }, ...mappedCategories]);
  //     }
  //   });
  // }, [restaurantId]);

  // const filteredPacks = packs.filter((p) => {
  //   if (category === "all") return true;
  //   return p.product?.tags?.includes(category);
  // });

  useEffect(() => {
    if (!restaurantId) return; // ❌ guard

    run(async () => {
      const [packsRes, categoriesRes] = await Promise.all([
        api.post("ordering/restaurant/packs", { data: { restaurantId } }),
        api.post("ordering/restaurant/categories", { data: { restaurantId } }),
      ]);

      setPacks(packsRes.data.packs);

      if (categoriesRes.data.categories) {
        const mappedCategories = categoriesRes.data.categories.map((cat: any) => ({
          id: cat.id,
          label: cat.name,
          emoji: cat.emoji || "",
        }));
        setCategories([{ id: "all", label: "All Packs" }, ...mappedCategories]);
      }
    });
  }, [restaurantId]);

  const filteredPacks = packs.filter((p) => {
    if (category === "all") return true;
    return p.product?.tags?.includes(category);
  });

  if (!restaurantId) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
        <Text style={{ fontSize: 16, marginBottom: 12 }}>No restaurant selected</Text>
        <Pressable
          style={{
            backgroundColor: "#F59E0B",
            paddingVertical: 12,
            paddingHorizontal: 24,
            borderRadius: 12,
          }}
          onPress={onNext}
        >
          <Text style={{ color: "#FFF", fontWeight: "600" }}>Continue →</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Input
            placeholder="Search Ingredient"
            icon="search"
            style={{ flex: 1 }}
          />

          <TouchableOpacity
            onPress={() => setMenuOpen(true)}
            style={styles.restaurantButton}
          >
            <Ionicons name="restaurant-outline" size={16} color="#111827" />
            <Text
              style={styles.restaurantText}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {restaurant?.name}
            </Text>
            <Ionicons name="chevron-down" size={14} color="#6B7280" />
          </TouchableOpacity>


          <Modal
            visible={menuOpen}
            transparent
            animationType="fade"
            onRequestClose={() => setMenuOpen(false)}
          >
            <Pressable
              style={styles.overlay}
              onPress={() => setMenuOpen(false)}
            >
              <View style={styles.modalDropdown}>
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => {
                    setMenuOpen(false);
                    logout();
                    onLogout();
                  }}
                >
                  <Ionicons name="log-out-outline" size={16} color="#EF4444" />
                  <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
              </View>
            </Pressable>
          </Modal>


        </View>


        <CategoryTabs
          categories={categories}
          active={category}
          onChange={setCategory}
        />
      </View>

      <FlatList
        data={filteredPacks}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard
            product={{
              id: item.id,
              productName: item.product?.name,
              packName: item.name,
              price: item.amount,
              availability: item.availability,
              image: item.product?.image, // Assuming the API provides an image
            }}
            quantity={items[item.id]?.qty || 0}
            onAdd={() => addItem({
              id: item.id,
              productName: item.product?.name,
              packName: item.name,
              price: item.amount,
              image: item.product?.image,
            })}
            onChangeQty={(qty: number) => updateQty(item.id, qty)}
          />
        )}
      />


      <CartBar
        totalItems={totalItems}
        totalPrice={totalPrice}
        onCheckout={onNext}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 8,
    backgroundColor: "#F9FAFB",
  },
  header: {
    paddingHorizontal: 16,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 8,
  },
  restaurantButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    maxWidth: 140,
  },

  restaurantText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
    flex: 1,
  },
  dropdown: {
    position: "absolute",
    top: 38,
    right: 0,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingVertical: 4,
    width: 120,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    zIndex: 1000,
  },
  overlay: {
    flex: 1,
    backgroundColor: "transparent",
  },

  modalDropdown: {
    position: "absolute",
    top: 80,
    right: 16,
    backgroundColor: "#FFF",
    borderRadius: 10,
    width: 120,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 10,
  },

  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },


  logoutText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#EF4444",
  },

  logoutButton: {
    padding: 8,
    backgroundColor: "#FEE2E2",
    borderRadius: 12,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 100,
    paddingTop: 8,
  },
  columnWrapper: {
    justifyContent: "space-between",
  },
});
