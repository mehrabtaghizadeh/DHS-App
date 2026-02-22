import React from "react";
import { StyleSheet, View } from "react-native";
import { useForm } from "react-hook-form";
import { Text } from "../components/ui/Text";
import { FormInput } from "../components/ui/FormInput";
import { Button } from "../components/ui/Button";
import { LoginModal } from "../components/LoginModal";
import { useRestaurantStore } from "@/core/store/useRestaurantStore";

export type StepOneData = {
  email: string;
  password: string;
  customerName: string;
  note: string;
};

interface Props {
  onNext: (data: StepOneData) => void;
}

export default function FormStep({ onNext }: Props) {
  const [loginOpen, setLoginOpen] = React.useState(false);
  const setCustomer = useRestaurantStore((s) => s.setCustomer);

  const { control, handleSubmit, getValues } = useForm<StepOneData>({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      customerName: "",
      note: "",
    },
  });

  const continueNext = (data: StepOneData) => {
    setCustomer({ name: data.customerName, note: data.note });
    onNext(data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>
        To submit order without login in, fill out the form below
      </Text>

      <FormInput
        name="customerName"
        control={control}
        icon="person-outline"
        placeholder="Customer Name"
      />

      <FormInput
        name="email"
        control={control}
        icon="mail-outline"
        placeholder="Email"
        keyboardType="email-address"
      />

      <FormInput
        name="password"
        control={control}
        icon="lock-closed-outline"
        placeholder="Password"
        secureTextEntry
      />

      <FormInput
        name="note"
        control={control}
        icon="document-text-outline"
        placeholder="Note"
        multiline
      />

      {/* Buttons */}
      <View style={[styles.buttonRow, { pointerEvents: "auto" }]}>
        <Button
          title="Continue"
          icon="arrow-forward-outline"
          style={{ flex: 1 }}
          onPress={handleSubmit(continueNext)}
        />

        <Button
          title="Login"
          variant="outline"
          icon="person-circle-outline"
          style={{ flex: 1 }}
          onPress={() => setLoginOpen(true)}
        />
      </View>

      {/* Login Modal */}
      <LoginModal
        visible={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={() => {
          const data = getValues();
          setCustomer({ name: data.customerName, note: data.note });
          onNext(data);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    color: "#6B7280",
    marginBottom: 24,
  },
  buttonRow: {
    marginTop: 40,
    marginBottom: 40,
    flexDirection: "row",
    gap: 12,
  },
});