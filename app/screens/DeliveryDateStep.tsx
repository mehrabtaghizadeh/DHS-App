import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Calendar } from "react-native-calendars";
import { Button } from "../components/ui/Button";
import { useRestaurantStore } from "@/core/store/useRestaurantStore";

interface Props {
  onBack: () => void;
  onNext: () => void;
}

export default function DeliveryDateStep({ onBack, onNext }: Props) {
  const { deliveryDate, setDeliveryDate } = useRestaurantStore();
  const [selectedDate, setSelectedDate] = useState<string | null>(deliveryDate);

  const handleNext = () => {
    if (!selectedDate) return;
    setDeliveryDate(selectedDate);
    onNext();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Delivery Date 📅</Text>

      <Calendar
        minDate={new Date().toISOString().split("T")[0]}
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markedDates={
          selectedDate
            ? {
                [selectedDate]: {
                  selected: true,
                  selectedColor: "#F59E0B",
                },
              }
            : {}
        }
        theme={{
          todayTextColor: "#F59E0B",
          arrowColor: "#F59E0B",
          selectedDayBackgroundColor: "#F59E0B",
          selectedDayTextColor: "#fff",
          textDayFontWeight: "500",
          textMonthFontWeight: "700",
        }}
      />

      <View style={styles.buttonRow}>
        <Button
          title="Back"
          icon="arrow-back"
          variant="outline"
          onPress={onBack}
          style={{ flex: 1, marginRight: 8 }}
        />

        <Button
          title="Next"
          icon="arrow-forward"
          iconPosition="right"
          onPress={handleNext}
          disabled={!selectedDate}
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
  buttonRow: {
    flexDirection: "row",
    marginTop: 20,
  },
});
