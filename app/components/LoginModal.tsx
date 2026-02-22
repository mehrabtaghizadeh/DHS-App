import React from "react";
import { Modal, View,  StyleSheet } from "react-native";
import { useForm } from "react-hook-form";
import { Text } from "../components/ui/Text";
import { FormInput } from "../components/ui/FormInput";
import { Button } from "./ui/Button";
import { useAsync } from "@/core/hooks/useAsync";
import { useRestaurantStore } from "@/core/store/useRestaurantStore";
import { api } from "@/core/utils/api";

type LoginData = {
  email: string;
  password: string;
};

interface Props {
  visible: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function LoginModal({
  visible,
  onClose,
  onSuccess,
}: Props) {
  const { control, handleSubmit } = useForm<LoginData>({
    defaultValues: { email: "", password: "" },
  });

  const { run, loading, error } = useAsync();
  const setRestaurant = useRestaurantStore((s) => s.setRestaurant);

  const onSubmit = (data: LoginData) => {
    run(async () => {
      const res = await api.post("/ordering/login/restaurant", {
        data,
      });

      setRestaurant(res.data.restaurant);
      onSuccess();
      onClose();
    });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.backdrop}>
        <View style={styles.modal}>
          <Text style={styles.title}>Restaurant Login</Text>

          <FormInput
            name="email"
            control={control}
            placeholder="Restaurant Email"
            keyboardType="email-address"
            icon="mail"
          />

          <FormInput
            name="password"
            control={control}
            placeholder="Password"
            secureTextEntry
            icon="lock-closed"
          />

          {error && <Text style={styles.error}>{error}</Text>}

          <Button
            onPress={handleSubmit(onSubmit)}
            title={loading ? "Checking..." : "Continue"}
          />

          <Button
           title="Continue without login"
           onPress={onClose}/>         
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
  },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 16 },
  error: { color: "red", marginTop: 8 },
  skip: {
    marginTop: 14,
    textAlign: "center",
    color: "#6B7280",
  },
});