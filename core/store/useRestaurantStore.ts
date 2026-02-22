import { create } from "zustand";
import { persist, PersistOptions } from "zustand/middleware";

interface RestaurantState {
  restaurant: any | null;
  customer: {
    name: string;
    note: string;
  } | null;
  deliveryDate: string | null;
  setRestaurant: (restaurant: any) => void;
  setCustomer: (customer: { name: string; note: string } | null) => void;
  setDeliveryDate: (date: string | null) => void;
  logout: () => void;
}

const storage: PersistOptions<RestaurantState, unknown>['storage'] = {
  getItem: (name) => {
    if (typeof localStorage === "undefined") return null;
    const item = localStorage.getItem(name);
    return item ? JSON.parse(item) : null;
  },
  setItem: (name, value) => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(name, JSON.stringify(value));
    }
  },
  removeItem: (name) => {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(name);
    }
  },
};

export const useRestaurantStore = create<RestaurantState>()(
  persist(
    (set) => ({
      restaurant: null,
      customer: null,
      deliveryDate: null,
      setRestaurant: (restaurant) => set({ restaurant }),
      setCustomer: (customer) => set({ customer }),
      setDeliveryDate: (deliveryDate) => set({ deliveryDate }),
      logout: () => set({ restaurant: null, customer: null, deliveryDate: null }),
    }),
    {
      name: "restaurant-storage", 
      storage, 
    }
  )
);
