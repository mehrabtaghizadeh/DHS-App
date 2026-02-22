import { useState, useEffect } from "react";
import { View, StyleSheet, Platform } from "react-native";
import FormStep from "./screens/FormStep";
import StepProducts from "./screens/ProductsStep";
import CartStep from "./screens/CartStep";
import DeliveryDateStep from "./screens/DeliveryDateStep";
import ChefStep from "./screens/ChefStep";
import SuccessStep from "./screens/SuccessStep";
import { useRestaurantStore } from "@/core/store/useRestaurantStore";
import { CartProvider } from "@/core/context/CartContext";


export default function Index() {
  const restaurantStore = useRestaurantStore();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);

  useEffect(() => {
    if (restaurantStore.restaurant) {
      setStep(2);
    }
  }, []);

  return (
    <CartProvider>
    <View style={styles.container}>
      {step === 1 && (
        <FormStep
          onNext={() => {
            setStep(2);
          }}
        />
      )}

      {step === 2 && (
        <StepProducts
          restaurantId={restaurantStore.restaurant?.id ?? null}
          onNext={() => setStep(3)}
          onLogout={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <CartStep
          onBack={() => setStep(2)}
          onNext={() => setStep(4)}
        />
      )}

      {step === 4 && (
        <DeliveryDateStep
          onBack={() => setStep(3)}
          onNext={() => setStep(5)}
        />
      )}

      {step === 5 && (
        <ChefStep
          onBack={() => setStep(4)}
          onNext={() => setStep(6)}
        />
      )}

      {step === 6 && (
        <SuccessStep
          onFinish={() => setStep(restaurantStore.restaurant ? 2 : 1)}
        />
      )}
    </View>
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    ...(Platform.OS === "web" ? { cursor: "pointer" as const } : {})
  },
});
